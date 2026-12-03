import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { LivroFaculdade } from './LivroFaculdade';
import styles from './hero-faculdade.module.css';

export function HeroFaculdade() {
  return (
    <section className={styles.hero} aria-labelledby="faculdade-titulo">
      <svg
        className={styles.background}
        data-fac-hero-flow
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1060-150C649 20 833 233 1190 204S1503 583 1152 664 923 987 1500 1000" />
        <path d="M1464 71C1139 61 1048 350 1295 370s290 326 68 475c-64 43-146 102-186 181" />
      </svg>
      <svg
        className={styles.bridge}
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          data-fac-bridge
          pathLength="1"
          strokeDasharray="1"
          d="M1404 605c-186 11-77 124-249 101s-246 40-214 111c20 44 78 54 28 83"
        />
      </svg>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span /> NOTA A / FACULDADE
          </p>
          <h1 id="faculdade-titulo">
            <span className={styles.mask}>
              <span data-fac-title>Aprender</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>abre</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>
                <p>caminhos.</p>
              </span>
            </span>
          </h1>
          <p className={styles.description}>
            Da graduação para a vida. Estamos construindo uma proposta para conectar a preparação
            para o ENADE ao aprendizado ao longo do curso.
          </p>
          <div className={styles.actions} data-fac-intro>
            <a href="#proposta" className={styles.button}>
              Conhecer a proposta <ArrowUpRight size={19} />
            </a>
            <a href="#ideia" className={styles.secondary}>
              Ler a ideia por trás do projeto <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <LivroFaculdade />
      </div>
      <div className={styles.heroBottom}>
        <span>O próximo passo</span>
        <a href="#ideia" aria-label="Ir para a ideia por trás do projeto">
          <ArrowDown size={18} aria-hidden="true" />
        </a>
        <span>Também pode ser uma pergunta.</span>
      </div>
    </section>
  );
}
