import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-faculdade.module.css';
export function HeroFaculdade() {
  return (
    <section className={styles.hero} aria-labelledby="faculdade-titulo">
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span />
            NOTA A PARA O ENSINO SUPERIOR
          </p>
          <h1 id="faculdade-titulo">
            <span className={styles.mask}>
              <span data-fac-title>O próximo</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>passo é</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>
                <em>continuar.</em>
              </span>
            </span>
          </h1>
          <p className={styles.description}>
            Estamos construindo um novo espaço para a graduação. Preparação para o ENADE e
            aprendizagem ao longo do curso fazem parte da proposta.
          </p>
          <div className={styles.actions}>
            <a href="#proposta" className={styles.button}>
              Conhecer a proposta <ArrowUpRight size={20} />
            </a>
            <a href="#ideia" className={styles.secondary}>
              Explore primeiro <ArrowDown size={16} />
            </a>
          </div>
          <span className={styles.status}>Em desenvolvimento · Sem data de lançamento</span>
        </div>
        <div className={styles.visual} data-fac-graphic>
          <svg viewBox="0 0 550 610" role="img" aria-labelledby="faculdade-capa">
            <title id="faculdade-capa">
              Ilustração de um capelo e um diploma conectados por um traço contínuo, simbolizando a
              continuidade da formação
            </title>
            <path d="M80 550V247a195 195 0 0 1 390 0v303Z" fill="var(--home-navy)" />
            <path
              d="M109 550V247a166 166 0 0 1 332 0v303"
              fill="none"
              stroke="var(--surface)"
              strokeWidth="1"
              opacity=".2"
            />
            <path d="M117 199 275 114l158 85-158 85Z" fill="var(--enem-pink)" />
            <path d="M174 246v59c63 34 139 34 202 0v-59l-101 54Z" fill="var(--enem-pink)" />
            <path
              data-fac-ink
              pathLength="1"
              strokeDasharray="1"
              d="m275 199 130 51v91"
              stroke="var(--surface)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path d="m399 337-9 33h30l-9-33Z" fill="var(--surface)" />
            <path d="M159 390h222v109H159Z" fill="var(--surface)" />
            <path d="M181 390v109m178-109v109" stroke="var(--home-lavender)" strokeWidth="1" />
            <path
              data-fac-ink
              pathLength="1"
              strokeDasharray="1"
              d="M204 418h110m-110 17h81"
              fill="none"
              stroke="var(--home-navy)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="329" cy="466" r="17" fill="var(--enem-pink)" />
            <path d="m319 479-5 34 15-9 15 9-5-34" fill="var(--enem-pink)" />
            <path
              data-fac-ink
              pathLength="1"
              strokeDasharray="1"
              d="M30 394C-22 339 29 266 75 316s-29 126-27 184 34 81 87 79H429c82 0 113-52 78-98"
              stroke="var(--enem-pink)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="m493 488 14-10 9 14"
              stroke="var(--enem-pink)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className={styles.caption}>
            A GRADUAÇÃO ABRE CAMINHOS.
            <br />
            APRENDER LEVA VOCÊ ADIANTE.
          </span>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>UMA PROPOSTA PRÓPRIA PARA A GRADUAÇÃO.</span>
        <a href="#projeto">
          Em que fase estamos <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
