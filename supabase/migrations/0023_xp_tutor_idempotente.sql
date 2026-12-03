CREATE UNIQUE INDEX IF NOT EXISTS uq_xp_ledger_tutor_referencia
  ON public.xp_ledger (estudante_id, referencia_id)
  WHERE origem = 'tutor' AND referencia_id IS NOT NULL;
