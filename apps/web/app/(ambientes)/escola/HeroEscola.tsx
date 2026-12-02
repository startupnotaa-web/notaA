'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { carregarAnimacoesEscola } from './EscolaConectada';
import styles from './hero-escola.module.css';
import { CenaEscola } from './CenaEscola';

export function HeroEscola() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let revision = 0;
    let context: { revert: () => void } | undefined;
    const start = () => {
      const current = ++revision;
      context?.revert();
      context = undefined;
      if (reduced.matches) return;
      carregarAnimacoesEscola()
        .then((gsap) => {
          if (disposed || current !== revision || reduced.matches) return;
          context = gsap.context(() => {
            gsap.from(section.querySelectorAll('[data-school-line]'), {
              yPercent: 108,
              duration: 1.1,
              stagger: 0.12,
              ease: 'power4.out',
              clearProps: 'transform',
            });
            gsap.from(section.querySelector('[data-school-graphic]')!, {
              y: 25,
              opacity: 0,
              duration: 1.15,
              delay: 0.2,
              ease: 'power3.out',
              clearProps: 'all',
              scrollTrigger: {
                trigger: section.querySelector('[data-school-graphic]')!,
                start: 'top 90%',
                once: true,
              },
            });
            gsap.from(section.querySelectorAll('[data-school-intro]'), {
              y: 15,
              opacity: 0,
              duration: 0.8,
              delay: 0.5,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'all',
            });
            gsap.to(section.querySelector('[data-school-flow]')!, {
              y: -30,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 1 },
            });
          }, section);
        })
        .catch(() => {});
    };
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      revision++;
      context?.revert();
      reduced.removeEventListener('change', start);
    };
  }, []);
  return (
    <section ref={root} className={styles.hero} aria-labelledby="escola-titulo">
      <svg
        className={styles.background}
        data-school-flow
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-115 114C178-37 400 123 248 307S130 527 397 455 679 689 342 952" />
        <path d="M-75 504C116 334 287 462 178 634S226 855 434 815" />
      </svg>
      <div className={styles.composition}>
        <div className={styles.art} data-school-graphic>
          <span className={styles.handwritten}>
            Cada detalhe no seu lugar.
            <br />
            Cada pessoa, mais perto.
          </span>
          <CenaEscola />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span /> NOTA A / ESCOLA
          </p>
          <h1 id="escola-titulo">
            <span className={styles.mask}>
              <span data-school-line>Uma escola.</span>
            </span>
            <span className={styles.mask}>
              <span data-school-line>Muitas</span>
            </span>
            <span className={styles.mask}>
              <span data-school-line>
                <em>histórias.</em>
              </span>
            </span>
          </h1>
          <p className={styles.lead} data-school-intro>
            A organização conecta todas elas.
          </p>
          <p className={styles.description} data-school-intro>
            Turmas, avaliações e boletins no mesmo ambiente. Para quem cuida de uma escola inteira,
            cada informação encontra seu lugar.
          </p>
          <div className={styles.actions} data-school-intro>
            <a href="#rotina" className={styles.primary}>
              Conhecer o ambiente <ArrowUpRight size={19} />
            </a>
            <a href="#regra" className={styles.secondary}>
              Explorar primeiro <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
