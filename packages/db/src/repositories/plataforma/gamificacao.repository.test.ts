import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';
import { xpLedger } from '../../schema';
import { criarBancoDeTeste, type BancoDeTeste } from '../../testing/banco-de-teste';
import { GamificacaoRepositoryDb } from './gamificacao.repository';

const estudanteId = randomUUID();
const referenciaId = randomUUID();
let banco: BancoDeTeste;

describe('GamificacaoRepositoryDb', () => {
  beforeAll(async () => {
    banco = await criarBancoDeTeste();
    await banco.pg.query(
      `INSERT INTO usuario (id, auth_uid, tipo_perfil, email, nome, status)
       VALUES ($1, $1, 'estudante', $2, 'Aluno', 'ativo')`,
      [estudanteId, `${estudanteId}@teste.local`],
    );
  }, 60_000);

  afterAll(async () => {
    await banco?.pg.close();
  });

  it('não duplica a recompensa de tutor para o mesmo marco', async () => {
    const repo = new GamificacaoRepositoryDb(banco.db);
    const recompensa = { estudanteId, origem: 'tutor' as const, valor: 20, referenciaId };

    await repo.grantXp(recompensa);
    await repo.grantXp(recompensa);

    const linhas = await banco.db.select().from(xpLedger).where(eq(xpLedger.estudanteId, estudanteId));
    expect(linhas).toHaveLength(1);
    expect(linhas[0]?.origem).toBe('tutor');
  });
});
