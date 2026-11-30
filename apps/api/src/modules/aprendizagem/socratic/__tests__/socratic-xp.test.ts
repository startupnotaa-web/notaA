import { describe, expect, it, vi } from 'vitest';
import { RiskDetectorService } from '../../../plataforma/ai/seguranca/risk-detector.service';
import { SocraticService } from '../socratic.service';

describe('recompensa do tutor socrático', () => {
  it('lança 20 XP no ledger a cada quatro respostas úteis do tutor', async () => {
    const mensagens: { id: string; papel: string; conteudo: string; criadoEm: string }[] = [];
    let proximoId = 0;
    const repo = {
      buscarConversa: async () => ({ id: '22222222-0000-4000-8000-000000000001', estudanteId: '11111111-0000-4000-8000-000000000001', temaAtivo: null, resumoContexto: null }),
      listarMensagens: async () => mensagens,
      adicionarMensagem: async (input: { papel: string; conteudo: string }) => {
        const id = `mensagem-${++proximoId}`;
        mensagens.push({ id, papel: input.papel, conteudo: input.conteudo, criadoEm: new Date().toISOString() });
        return { mensagemId: id };
      },
    };
    const gamificacao = { grantXp: vi.fn(async () => ({ xpTotal: 20, nivel: 1, nivelAnterior: 1, subiuDeNivel: false })) };
    const risco = new RiskDetectorService(null as never);
    const llm = {
      complete: async () => ({
        data: { tipo: 'guidance' as const, mensagem: 'Que evidência do texto ajuda você a responder?', estado: 'pergunta', passo: 1 },
        uso: { tokensIn: 1, tokensOut: 1, custoEstimado: 0, latenciaMs: 1 },
      }),
    };
    const service = new SocraticService(
      repo as never,
      null as never,
      llm as never,
      risco,
      { montarBloco: async () => 'Perfil de teste' } as never,
      gamificacao as never,
    );

    const xpPorResposta: number[] = [];
    for (let i = 0; i < 8; i++) {
      const resultado = await service.enviarMensagem(
        '22222222-0000-4000-8000-000000000001',
        '11111111-0000-4000-8000-000000000001',
        `Pode me ajudar com o conceito ${i}?`,
      );
      xpPorResposta.push(resultado.xpGanho);
    }

    expect(xpPorResposta).toEqual([0, 0, 0, 20, 0, 0, 0, 20]);
    expect(gamificacao.grantXp).toHaveBeenCalledTimes(2);
    expect(gamificacao.grantXp).toHaveBeenNthCalledWith(
      1,
      '11111111-0000-4000-8000-000000000001',
      'tutor',
      20,
      expect.any(String),
    );
  });
});
