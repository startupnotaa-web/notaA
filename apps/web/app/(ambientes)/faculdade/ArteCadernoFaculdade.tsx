import { IDEIAS } from './livro-conteudo';
import styles from './hero-faculdade.module.css';

const CONTORNO = {
  esquerda: 'M0 0C82-20 176-10 231 31V246C165 208 84 200 0 219Z',
  direita: 'M0 31C55-10 149-20 231 0V219C147 200 66 208 0 246Z',
};

function Rabisco({ abertura }: { abertura: number }) {
  return (
    <g transform="translate(155 181)" className={styles.doodle}>
      {abertura === 0 && (
        <>
          <path d="M-5 3 38-8 46 17 0 26ZM4 19 13 7 23 14 29 10 37 14" />
          <circle cx="28" cy="3" r="2" />
          <path d="M43-12l3-5m3 10 5-3" />
        </>
      )}
      {abertura === 1 && (
        <>
          <path d="m4 16 15-15 21 13M4 16l36-2" />
          <circle cx="4" cy="16" r="5" />
          <circle cx="19" cy="1" r="6" />
          <circle cx="40" cy="14" r="7" />
        </>
      )}
      {abertura === 2 && (
        <>
          <path d="M0 0 38-5l3 24-38 5ZM8 8l12-2M9 15l10-2m6-2 4 4 15-19" />
          <path d="m43 4 4 1m-3-13 2-3" />
        </>
      )}
    </g>
  );
}

type PaginaProps = {
  abertura: number;
  lado: keyof typeof CONTORNO;
  papelId: string;
};

export function ArtePagina({ abertura, lado, papelId }: PaginaProps) {
  const ideia = IDEIAS[abertura]!;
  const contorno = CONTORNO[lado];
  return (
    <>
      <path d={contorno} className={styles.paper} />
      <path d={contorno} fill={`url(#${papelId}-grao)`} />
      <path d={contorno} fill={`url(#${papelId}-${lado})`} />
      {lado === 'esquerda' ? (
        <>
          <path d="M11 210c75-16 148-10 205 22" className={styles.paperEdge} />
          <text x="27" y="39" className={styles.pageLabel}>
            <tspan>CADERNO DE</tspan>
            <tspan x="27" dy="15">
              POSSIBILIDADES
            </tspan>
          </text>
          <text x="23" y="127" className={styles.question}>
            E se…?
          </text>
          <path d="M25 145c48 10 102 5 149-5" className={styles.ink} strokeWidth="2.4" />
          <text x="27" y="182" className={styles.pageLabel}>
            {abertura + 1} de {IDEIAS.length}
          </text>
        </>
      ) : (
        <>
          <path d="M15 232c57-32 130-38 205-22" className={styles.paperEdge} />
          <text x="27" y="72" className={styles.answerText}>
            {ideia.linhas.map((linha, index) => (
              <tspan
                key={linha}
                x="27"
                dy={index === 0 ? 0 : 35}
                textLength={abertura === 2 && index === 0 ? 176 : undefined}
                lengthAdjust="spacingAndGlyphs"
              >
                {linha}
              </tspan>
            ))}
          </text>
          <Rabisco abertura={abertura} />
        </>
      )}
      <path d={contorno} fill={`url(#${papelId}-dobra)`} className={styles.foldShade} />
    </>
  );
}

export function AcabamentoCaderno({ papelId }: { papelId: string }) {
  return (
    <defs>
      <pattern id={`${papelId}-grao`} width="11" height="13" patternUnits="userSpaceOnUse">
        <path d="M1 1h1m4 7h1m2 4h1m-8-2h1m5-7h1" className={styles.paperGrain} />
      </pattern>
      <linearGradient id={`${papelId}-dobra`}>
        <stop offset="0" stopColor="var(--home-navy)" stopOpacity=".18" />
        <stop offset=".06" stopColor="var(--home-navy)" stopOpacity=".07" />
        <stop offset=".24" stopColor="var(--home-navy)" stopOpacity="0" />
        <stop offset=".76" stopColor="var(--home-navy)" stopOpacity="0" />
        <stop offset=".94" stopColor="var(--home-navy)" stopOpacity=".07" />
        <stop offset="1" stopColor="var(--home-navy)" stopOpacity=".18" />
      </linearGradient>
      {(['esquerda', 'direita'] as const).map((lado) => (
        <linearGradient
          key={lado}
          id={`${papelId}-${lado}`}
          x1={lado === 'esquerda' ? '100%' : '0%'}
          x2={lado === 'esquerda' ? '0%' : '100%'}
          y2="0%"
        >
          <stop offset="0" stopColor="var(--home-navy)" stopOpacity=".19" />
          <stop offset=".04" stopColor="var(--home-navy)" stopOpacity=".08" />
          <stop offset=".16" stopColor="var(--home-navy)" stopOpacity="0" />
        </linearGradient>
      ))}
    </defs>
  );
}
