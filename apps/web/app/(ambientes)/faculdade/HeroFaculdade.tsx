import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-faculdade.module.css';
export function HeroFaculdade() {
  return (
    <section className={styles.hero} aria-labelledby="faculdade-titulo">
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span />
            NOTA A / ENSINO SUPERIOR
          </p>
          <h1 id="faculdade-titulo">
            <span className={styles.mask}>
              <span data-fac-title>Existe um</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>
                mundo <em>além</em>
              </span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>da prova.</span>
            </span>
          </h1>
          <p className={styles.description}>
            A graduação não cabe em um único resultado. Estamos construindo um ambiente para
            conectar a preparação para o ENADE ao aprendizado ao longo do curso.
          </p>
          <div className={styles.actions}>
            <a href="#proposta" className={styles.button}>
              Conhecer a proposta <ArrowUpRight size={19} />
            </a>
            <a href="#ideia" className={styles.secondary}>
              Continuar explorando <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div className={styles.visual} data-fac-graphic>
          <div className={styles.poster} aria-hidden="true">
            <div className={styles.posterTop}>
              <span>O APRENDIZADO</span>
              <span>CONTINUA ↗</span>
            </div>
            <div className={styles.typeRows}>
              <span className={styles.row} data-fac-type-row>
                PERGUNTAR.
              </span>
              <span className={`${styles.row} ${styles.outline}`} data-fac-type-row>
                DESCOBRIR.
              </span>
              <span className={`${styles.row} ${styles.inverse}`} data-fac-type-row>
                CONTINUAR.
              </span>
            </div>
            <svg className={styles.stroke} viewBox="0 0 450 120" fill="none">
              <path
                data-fac-ink
                pathLength="1"
                strokeDasharray="1"
                d="M8 89C75 20 133 17 146 56s-69 61-68 17S210 9 273 38s41 65 93 43 50-51 68-63m-25 3 25-3-2 24"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className={styles.posterBottom}>
              <span>UMA PERGUNTA ABRE OUTRA.</span>
              <span>É ASSIM QUE A GENTE SEGUE.</span>
            </div>
          </div>
          <span className={styles.caption}>Aprender é seguir em movimento.</span>
        </div>
      </div>
      <div className={styles.bottom}>
        <a href="#projeto">
          <span />
          EM DESENVOLVIMENTO <ArrowUpRight size={15} />
        </a>
        <p>Sem data de lançamento. Proposta sujeita a mudanças.</p>
      </div>
    </section>
  );
}
