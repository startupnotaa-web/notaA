import { Inject, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { createHash } from 'node:crypto';
import {
  SocraticResponseSchema,
  type LLMProviderPort,
  type MensagemHistorico,
  type SocraticResponse,
  type SocraticSessionMessageResponse,
} from '@notaa/contracts';
import { LLM_PROVIDER } from '../../plataforma/tokens';
import { StudentProfileService } from '../../plataforma/ai/student-profile.service';
import { fallbackGuiado } from '../../plataforma/ai/seguranca/guardrails';
import { RiskDetectorService } from '../../plataforma/ai/seguranca/risk-detector.service';
import type { SocraticRepositoryPort } from './socratic.repository.port';
import { SOCRATIC_REPOSITORY } from '../tokens';
import { DB_CLIENT } from '../../../db/db.tokens';
import { Database, assinatura, plano, eq, desc } from '@notaa/db';
import { PROMPT_SOCRATICO, montarPromptSocratico } from '@notaa/prompts';
import { GamificacaoService } from '../../engajamento/gamificacao/gamificacao.service';

/**
 * Turnos de conversa enviados ao modelo. Mais que isso dilui o perfil no meio
 * do histórico e encarece a chamada; a conversa inteira continua persistida.
 */
const HISTORICO_TURNOS = 12;
const INTERACOES_POR_RECOMPENSA = 4;

function referenciaRecompensaTutor(conversaId: string, marco: number): string {
  const bytes = createHash('sha1').update(`notaa:tutor:${conversaId}:${marco}`).digest().subarray(0, 16);
  bytes[6] = (bytes[6]! & 0x0f) | 0x50;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = bytes.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

@Injectable()
export class SocraticService {
  private readonly logger = new Logger('SocraticService');

  constructor(
    @Inject(SOCRATIC_REPOSITORY) private readonly repo: SocraticRepositoryPort,
    @Inject(DB_CLIENT) private readonly db: Database,
    @Inject(LLM_PROVIDER) private readonly llm: LLMProviderPort,
    private readonly risk: RiskDetectorService,
    private readonly studentProfile: StudentProfileService,
    private readonly gamificacao: GamificacaoService,
  ) {}

  /**
   * Tutor socrático DIRETO (POST /socratic/chat): stateless, texto livre.
   * Usa o MESMO prompt versionado do fluxo persistido (PROMPT_SOCRATICO) com o
   * bloco do aluno — só o formato de saída muda (texto em vez de JSON).
   *
   * Mantém a triagem de risco da ENTRADA (I6, doc 01 §1.5): segurança não é
   * opcional num canal aluno↔IA. Sem conversa persistida aqui, a ocorrência
   * referencia o próprio estudante (referencia_id é uuid notNull).
   */
  async chatDireto(
    estudanteId: string,
    mensagem: string,
  ): Promise<{ resposta: string; origem: 'gemini' | 'care_protocol' }> {
    const triagem = this.risk.triagem(mensagem);
    if (triagem.risco) {
      const cuidado = await this.risk.acionarCuidado({
        estudanteId,
        origem: 'socratica',
        referenciaId: estudanteId,
        sinais: triagem.sinais,
        severidade: triagem.severidade,
      });
      return { resposta: cuidado.mensagem, origem: 'care_protocol' };
    }

    const blocoAluno = await this.studentProfile.montarBloco(estudanteId, 'socratica');
    const sistema = montarPromptSocratico({ blocoAluno, modo: 'texto' });
    let resposta: string;
    try {
      const result = await this.llm.completeTexto({
        sistema,
        prompt: mensagem,
        origem: 'socratica',
        usuarioId: estudanteId,
        promptVersao: PROMPT_SOCRATICO.versao,
        modelo: process.env.LLM_MODEL_SOCRATICA,
      });
      resposta = result.texto;
    } catch (err) {
      this.logger.error(
        JSON.stringify({
          evento: 'socratica.ia.falha',
          fluxo: 'chat_direto',
          tipoErro: err instanceof Error ? err.name : 'desconhecido',
        }),
      );
      throw new InternalServerErrorException({
        error: {
          code: 'AI_ERROR',
          message: 'Erro interno na inteligência artificial ao gerar a resposta do tutor. Tente novamente em instantes.',
        },
      });
    }

    // Guardrail I3 pós-LLM (mesma regra inegociável de enviarMensagem, doc 06
    // §2.3): se o texto entrega a resposta final, rebaixa para o fallback guiado.
    if (this.risk.contemRespostaDireta(resposta)) {
      this.logger.warn(
        'Guardrail I3 (chatDireto): resposta direta detectada — rebaixando para fallback guiado.',
      );
      const fallback = fallbackGuiado();
      return {
        resposta: [fallback.mensagem, ...fallback.dicasEstaticas.map((d) => `• ${d}`)].join('\n'),
        origem: 'gemini',
      };
    }

    return { resposta, origem: 'gemini' };
  }

  /**
   * Abre uma nova sessão de conversa socrática (doc 05 §7).
   * Pode ser vinculada a uma sessão de quiz (para contexto de questão) ou
   * ser livre (temaAtivo fornecido pelo estudante).
   */
  async abrirSessao(
    estudanteId: string,
    input: { temaAtivo?: string; sessaoId?: string },
  ): Promise<{ conversaId: string }> {
    await this.checkAndEnforceFreemiumLimits(estudanteId);

    const { conversaId } = await this.repo.criarConversa({
      estudanteId,
      temaAtivo: input.temaAtivo,
      sessaoId: input.sessaoId,
    });

    // Mensagem de sistema inicial (invisível ao estudante, usada como contexto).
    await this.repo.adicionarMensagem({
      conversaId,
      papel: 'sistema',
      conteudo: `Sessão aberta. Tema: ${input.temaAtivo ?? 'livre'}.`,
    });

    return { conversaId };
  }

  /**
   * Envia mensagem do estudante e gera resposta do tutor via LLM.
   * O bloco do aluno é injetado automaticamente no prompt de sistema — o
   * estudante não precisa (e nem pode) fornecer seu próprio contexto cognitivo.
   */
  async enviarMensagem(
    conversaId: string,
    estudanteId: string,
    mensagem: string,
  ): Promise<SocraticSessionMessageResponse> {
    const conversa = await this.getConversaDoEstudante(conversaId, estudanteId);

    // 1. Histórico ANTES de persistir a mensagem atual: ela vai como `prompt`,
    //    não como turno repetido.
    const historico = await this.historicoParaModelo(conversaId);

    // 2. Persiste a mensagem do estudante (mantém o registro mesmo no desvio de risco).
    await this.repo.adicionarMensagem({
      conversaId,
      papel: 'estudante',
      conteudo: mensagem,
    });

    // 3. Triagem de risco ANTES do LLM (I6, doc 01 §1.5) — decisão determinística
    //    desta camada, não do provedor. Se acusar, desvia para o protocolo de
    //    cuidado humano e NÃO continua a tutoria normal.
    const triagem = this.risk.triagem(mensagem);
    if (triagem.risco) {
      const resposta = await this.risk.acionarCuidado({
        estudanteId,
        origem: 'socratica',
        referenciaId: conversaId,
        sinais: triagem.sinais,
        severidade: triagem.severidade,
      });
      await this.repo.adicionarMensagem({
        conversaId,
        papel: 'tutor',
        conteudo: resposta.mensagem,
        estadoMaquina: 'care_protocol',
      });
      return { resposta, xpGanho: 0 };
    }

    // 4. Prompt do canal + bloco do aluno; histórico como turnos de chat (I5).
    const blocoAluno = await this.studentProfile.montarBloco(estudanteId, 'socratica');
    const sistema = montarPromptSocratico({ blocoAluno, modo: 'json' });

    let respostaLLM: SocraticResponse;
    try {
      const result = await this.llm.complete({
        sistema,
        prompt: mensagem,
        contexto: { temaDaSessao: conversa.temaAtivo ?? 'livre', numeroDaTroca: historico.length / 2 + 1 },
        historico,
        schema: SocraticResponseSchema,
        origem: 'socratica',
        usuarioId: estudanteId,
        promptVersao: PROMPT_SOCRATICO.versao,
        modelo: process.env.LLM_MODEL_SOCRATICA,
      });
      respostaLLM = result.data;
    } catch (err) {
      this.logger.error(
        JSON.stringify({
          evento: 'socratica.ia.falha',
          fluxo: 'sessao',
          tipoErro: err instanceof Error ? err.name : 'desconhecido',
        }),
      );
      throw new InternalServerErrorException({
        error: {
          code: 'AI_ERROR',
          message: 'Erro interno na inteligência artificial ao gerar a resposta do tutor. Tente novamente em instantes.',
        },
      });
    }

    // 5. Guardrails pós-LLM (defesa em profundidade).
    let resposta: SocraticResponse = respostaLLM;
    if (resposta.tipo === 'care_protocol') {
      // O LLM levantou cuidado por conta própria — registra/escala, não só devolve.
      await this.risk.registrarOcorrencia({
        estudanteId,
        origem: 'socratica',
        referenciaId: conversaId,
        sinal: 'care_protocol_llm',
        severidade: resposta.escalonamento === 'responsavel_escola' ? 'alta' : 'media',
        escalonamento: resposta.escalonamento,
        fonte: 'resposta_llm',
      });
    } else if (resposta.tipo === 'guidance' && this.risk.contemRespostaDireta(resposta.mensagem)) {
      // I3: a guidance tentou entregar a resposta final — rebaixa para fallback guiado.
      this.logger.warn(
        'Guardrail I3: resposta direta detectada na guidance — rebaixando para degraded_static.',
      );
      resposta = fallbackGuiado();
    }

    // 6. Persiste a resposta do tutor.
    await this.repo.adicionarMensagem({
      conversaId,
      papel: 'tutor',
      conteudo: resposta.mensagem,
      estadoMaquina: resposta.tipo === 'guidance' ? resposta.estado : resposta.tipo,
    });

    let xpGanho = 0;
    if (resposta.tipo !== 'care_protocol') {
      try {
        const quantidadeRespostas = (await this.repo.listarMensagens(conversaId)).filter(
          (mensagem) => mensagem.papel === 'tutor',
        ).length;
        if (quantidadeRespostas > 0 && quantidadeRespostas % INTERACOES_POR_RECOMPENSA === 0) {
          const marco = quantidadeRespostas / INTERACOES_POR_RECOMPENSA;
          await this.gamificacao.grantXp(
            estudanteId,
            'tutor',
            20,
            referenciaRecompensaTutor(conversaId, marco),
          );
          xpGanho = 20;
        }
      } catch (error) {
        // A resposta do tutor já foi salva; falha de recompensa não deve provocar uma nova chamada de IA.
        this.logger.warn(
          `[GAMIFICACAO_TUTOR] não foi possível lançar a recompensa; erro=${
            error instanceof Error ? error.name : 'desconhecido'
          }`,
        );
      }
    }

    return { resposta, xpGanho };
  }

  /**
   * Últimos turnos da conversa como histórico de chat para o modelo: sem as
   * mensagens de sistema, mais antigo → mais novo, limitado a HISTORICO_TURNOS.
   */
  private async historicoParaModelo(conversaId: string): Promise<MensagemHistorico[]> {
    const todas = await this.repo.listarMensagens(conversaId);
    return todas
      .filter((m) => m.papel === 'estudante' || m.papel === 'tutor')
      .slice(-HISTORICO_TURNOS)
      .map((m) => ({ papel: m.papel === 'estudante' ? 'usuario' : 'modelo', conteudo: m.conteudo }));
  }

  /**
   * Retorna o histórico de mensagens da conversa (sem mensagens de sistema).
   */
  async listarMensagens(conversaId: string, estudanteId: string) {
    await this.getConversaDoEstudante(conversaId, estudanteId);
    const todas = await this.repo.listarMensagens(conversaId);
    return todas.filter((m) => m.papel !== 'sistema');
  }

  /**
   * Retorna o histórico de conversas socráticas (limitado a 3 para free).
   */
  async listarHistorico(estudanteId: string) {
    return this.repo.listarConversas(estudanteId);
  }

  private async checkAndEnforceFreemiumLimits(estudanteId: string) {
    const [assinaturaRecord] = await this.db
      .select({ tipo: plano.tipo })
      .from(assinatura)
      .innerJoin(plano, eq(plano.id, assinatura.planoId))
      .where(eq(assinatura.usuarioId, estudanteId))
      .orderBy(desc(assinatura.vigenciaInicio))
      .limit(1);

    const isPremium = assinaturaRecord && (assinaturaRecord.tipo === 'plus' || assinaturaRecord.tipo === 'instituicao');
    if (!isPremium) {
      // Deleta as mais antigas para que o usuário possa inserir uma nova sem passar de 3
      await this.repo.manterLimiteSocratico(estudanteId, 3);
    }
  }

  /** 404 (não 403) para não confirmar existência de conversa de outro usuário (doc 10). */
  private async getConversaDoEstudante(conversaId: string, estudanteId: string) {
    const conversa = await this.repo.buscarConversa(conversaId);
    if (!conversa || conversa.estudanteId !== estudanteId) {
      throw new NotFoundException();
    }
    return conversa;
  }
}
