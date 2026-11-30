import type { GenerateQuizResponse } from '@notaa/contracts';

export type ProblemaQualidadeQuestao =
  | 'enunciado_curto'
  | 'explicacao_curta'
  | 'dica_curta'
  | 'alternativa_vazia'
  | 'alternativas_repetidas'
  | 'gabarito_invalido'
  | 'dificuldade_divergente'
  | 'questao_repetida'
  | 'texto_modelo';

export interface ContextoValidacaoQuestao {
  dificuldadeDesejada?: GenerateQuizResponse['dificuldade'];
  enunciadosRecentes: string[];
}

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function similaridadeDePalavras(a: string, b: string): number {
  const palavrasA = new Set(a.split(' ').filter((p) => p.length > 2));
  const palavrasB = new Set(b.split(' ').filter((p) => p.length > 2));
  if (!palavrasA.size || !palavrasB.size) return 0;
  const intersecao = [...palavrasA].filter((p) => palavrasB.has(p)).length;
  return intersecao / (palavrasA.size + palavrasB.size - intersecao);
}

/**
 * Verificações determinísticas para erros estruturais e repetições óbvias.
 * Não substitui revisão pedagógica nem calibração psicométrica.
 */
export function verificarQualidadeQuestao(
  questao: GenerateQuizResponse,
  contexto: ContextoValidacaoQuestao,
): ProblemaQualidadeQuestao[] {
  const problemas = new Set<ProblemaQualidadeQuestao>();
  const enunciado = normalizar(questao.enunciado);
  const alternativas = questao.alternativas.map((alternativa) =>
    normalizar(alternativa.replace(/^\s*[A-E][).:-]\s*/i, '')),
  );

  if (enunciado.length < 30) problemas.add('enunciado_curto');
  if (questao.explicacao.trim().length < 20) problemas.add('explicacao_curta');
  if (questao.dicaPerfil.trim().length < 10) problemas.add('dica_curta');
  if (alternativas.some((alternativa) => !alternativa)) problemas.add('alternativa_vazia');
  if (new Set(alternativas).size !== alternativas.length) problemas.add('alternativas_repetidas');
  if (!Number.isInteger(questao.correta) || questao.correta < 0 || questao.correta >= questao.alternativas.length) {
    problemas.add('gabarito_invalido');
  }
  if (contexto.dificuldadeDesejada && questao.dificuldade !== contexto.dificuldadeDesejada) {
    problemas.add('dificuldade_divergente');
  }
  if (/\b(?:TODO|TBD|placeholder)\b|(?:insira aqui|texto aqui|lorem ipsum)/i.test(questao.enunciado)) {
    problemas.add('texto_modelo');
  }

  const repetida = contexto.enunciadosRecentes.some((recente) => {
    const normalizada = normalizar(recente);
    return (
      normalizada === enunciado ||
      (enunciado.length >= 80 && normalizada.length >= 80 && similaridadeDePalavras(enunciado, normalizada) >= 0.9)
    );
  });
  if (repetida) problemas.add('questao_repetida');

  return [...problemas];
}
