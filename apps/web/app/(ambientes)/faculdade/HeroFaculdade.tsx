import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-faculdade.module.css';

export function HeroFaculdade() {
  return (
    <section className={styles.hero} aria-labelledby="faculdade-titulo">
      <div className={styles.top}>
        <span>NOTA A / ENSINO SUPERIOR</span>
        <a href="#projeto">
          <span className={styles.statusDot} />
          EM DESENVOLVIMENTO <ArrowUpRight size={15} />
        </a>
      </div>
      <div className={styles.headline}>
        <h1 id="faculdade-titulo">
          <span className={styles.mask}>
            <span data-fac-title>Sua formação.</span>
          </span>
          <span className={styles.mask}>
            <span data-fac-title>
              <em>Novos horizontes.</em>
            </span>
          </span>
        </h1>
        <div className={styles.editorial} data-fac-reveal>
          <span className={styles.marginNote}>O PRÓXIMO CAPÍTULO</span>
          <p>
            A graduação é um caminho.
            <br />
            Continuar aprendendo abre outros.
          </p>
        </div>
      </div>
      <div className={styles.landscape} data-fac-graphic>
        <svg viewBox="0 0 1200 245" fill="none" role="img" aria-labelledby="faculdade-horizonte">
          <title id="faculdade-horizonte">
            Um caminho contínuo atravessa três passagens, representando novas possibilidades na
            formação
          </title>
          <path
            d="M-35 214C181 214 101 83 278 83S394 214 554 214 674 41 831 41 1023 169 1237 97"
            stroke="var(--enem-pink)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            data-fac-ink
            pathLength="1"
            strokeDasharray="1"
            d="M-35 214C181 214 101 83 278 83S394 214 554 214 674 41 831 41 1023 169 1237 97"
            stroke="var(--home-navy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M153 228V91a67 67 0 0 1 134 0v137" stroke="var(--home-navy)" strokeWidth="3" />
          <path
            d="M172 228V95a48 48 0 0 1 96 0v133"
            stroke="var(--home-navy)"
            strokeWidth="1"
            opacity=".3"
          />
          <path d="M520 245v-88a67 67 0 0 1 134 0v88" fill="var(--home-navy)" />
          <path d="M544 245v-85a43 43 0 0 1 86 0v85" fill="var(--surface)" />
          <path d="M893 228V91a67 67 0 0 1 134 0v137" stroke="var(--home-navy)" strokeWidth="3" />
          <path
            d="m942 116 37-37m-31 0h31v31"
            stroke="var(--home-navy)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className={styles.point} cx="350" cy="105" r="9" fill="var(--home-navy)" />
          <circle
            cx="760"
            cy="63"
            r="9"
            fill="var(--surface)"
            stroke="var(--home-navy)"
            strokeWidth="2"
          />
        </svg>
        <div className={styles.landscapeLabels} aria-hidden="true">
          <span>APRENDER</span>
          <span>EXPERIMENTAR</span>
          <span>CONTINUAR</span>
        </div>
      </div>
      <div className={styles.intro}>
        <p>
          Um ambiente em construção para o ensino superior. Preparação para o ENADE e acompanhamento
          da aprendizagem ao longo do curso fazem parte da proposta.
        </p>
        <div className={styles.actions}>
          <a href="#possibilidades" className={styles.primary}>
            Explorar o próximo capítulo <ArrowUpRight size={19} />
          </a>
          <a href="#projeto" className={styles.secondary}>
            Conhecer a etapa atual <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <span className={styles.note}>
        Sem data de lançamento. As possibilidades apresentadas ainda estão em planejamento.
      </span>
    </section>
  );
}
