import type { EstiloDoFormulario } from './FormularioLead';

/**
 * Classes usadas pela home e pelas páginas legais, com utilitários e tokens do sistema.
 */

/** Foco visível em 3px, com a cor de foco do ambiente (ou a do sistema, na home). */
export const FOCO =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--amb-focus,var(--focus))]';

/** Alvo de 52px (≥ 44), sem sublinhado, com resposta rápida ao ponteiro. Quem usa acrescenta forma e cor. */
const BOTAO = `inline-flex min-h-[52px] items-center justify-center px-7 font-text text-body font-bold no-underline transition-[transform,box-shadow,background-color,color] duration-fast ease-out motion-reduce:transition-none ${FOCO}`;

export const BOTAO_HOME = {
  primario: `${BOTAO} rounded-pill bg-primary text-primary-on shadow-raise hover:-translate-y-0.5 hover:bg-primary-hover`,
  secundario: `${BOTAO} rounded-pill border-[1.5px] border-line-strong bg-surface text-ink hover:-translate-y-0.5 hover:shadow-raise`,
  compacto: 'min-h-[46px] px-[22px]',
};

const ERRO = 'font-text text-body-sm font-bold text-danger';

export const FORM_HOME: EstiloDoFormulario = {
  formulario:
    'relative flex flex-1 basis-[380px] flex-col gap-4 rounded-lg bg-surface p-7 text-ink',
  rotulo: 'font-text text-label font-bold text-ink',
  controle: `min-h-[52px] w-full rounded-md border-[1.5px] border-line-strong bg-surface px-4 font-text text-[17px] leading-6 text-ink ${FOCO} aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger`,
  erro: ERRO,
  botao: `${BOTAO_HOME.primario} disabled:opacity-60`,
  consentimento: 'flex min-h-[44px] items-start gap-3 font-text text-body-sm text-ink',
  link: `rounded-sm font-bold text-primary underline underline-offset-4 ${FOCO}`,
  sucesso: 'text-ink',
};
