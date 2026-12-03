import { describe, expect, it } from 'vitest';
import type { GenerateQuizResponse } from '@notaa/contracts';
import { verificarQualidadeQuestao } from './qualidade-questao';

const contexto = {
  dificuldadeDesejada: 'Média' as const,
  enunciadosRecentes: [] as string[],
};

const questao: GenerateQuizResponse = {
  enunciado:
    'Em uma campanha de leitura, a escola compara dois textos sobre o acesso à literatura. Qual alternativa resume a estratégia usada?',
  alternativas: ['Ampliar o acesso às obras', 'Reduzir o horário de leitura', 'Excluir os textos da campanha', 'Cobrar pela participação', 'Substituir livros por provas'],
  correta: 0,
  explicacao: 'A alternativa correta indica a ampliação do acesso às obras citada no enunciado.',
  dicaPerfil: 'Observe qual ação facilita a participação dos estudantes.',
  dificuldade: 'Média',
};

describe('verificarQualidadeQuestao', () => {
  it('aceita uma questão estruturalmente consistente', () => {
    expect(verificarQualidadeQuestao(questao, contexto)).toEqual([]);
  });

  it('rejeita alternativas duplicadas e divergência de dificuldade', () => {
    const invalida = {
      ...questao,
      alternativas: ['Mesma ideia', 'Mesma ideia', 'C', 'D', 'E'],
      dificuldade: 'Fácil' as const,
    };
    expect(verificarQualidadeQuestao(invalida, contexto)).toEqual(
      expect.arrayContaining(['alternativas_repetidas', 'dificuldade_divergente']),
    );
  });

  it('identifica alternativas duplicadas mesmo quando uma veio com marcador de letra', () => {
    const invalida = { ...questao, alternativas: ['A) Ampliar o acesso às obras', 'Ampliar o acesso às obras', 'C', 'D', 'E'] };
    expect(verificarQualidadeQuestao(invalida, contexto)).toContain('alternativas_repetidas');
  });

  it('rejeita enunciado repetido mesmo com diferenças de caixa e acentos', () => {
    const anterior = 'EM UMA CAMPANHA DE LEITURA, A ESCOLA compara dois textos sobre o acesso à literatura. Qual alternativa resume a estratégia usada?';
    expect(verificarQualidadeQuestao(questao, { ...contexto, enunciadosRecentes: [anterior] })).toContain(
      'questao_repetida',
    );
  });
});
