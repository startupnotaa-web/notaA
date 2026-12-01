'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { carregarAnimacoesEscola } from './EscolaConectada';
import styles from './hero-escola.module.css';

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
      if (reduced.matches) return;
      carregarAnimacoesEscola()
        .then((gsap) => {
          if (disposed || current !== revision || reduced.matches) return;
          context = gsap.context(() => {
            gsap.from(section.querySelectorAll('[data-school-line]'), {
              yPercent: 110,
              duration: 1,
              stagger: 0.13,
              ease: 'power4.out',
              clearProps: 'transform',
            });
            gsap.from(section.querySelector('[data-school-graphic]')!, {
              y: 25,
              opacity: 0,
              duration: 1.1,
              delay: 0.25,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
            gsap.from(section.querySelectorAll('[data-school-ink]'), {
              strokeDashoffset: 1,
              duration: 1.2,
              delay: 0.6,
              stagger: 0.15,
              ease: 'power2.inOut',
            });
          }, section);
        })
        .catch(() => {});
    };
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      context?.revert();
      reduced.removeEventListener('change', start);
    };
  }, []);

  return (
    <section ref={root} className={styles.hero} aria-labelledby="escola-titulo">
      <div className={styles.kicker}>
        <span /> NOTA A PARA ESCOLAS <span className={styles.edition}>CADERNO BRANCO / 03</span>
      </div>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <h1 id="escola-titulo" className={styles.title}>
            <span className={styles.mask}>
              <span data-school-line>O essencial</span>
            </span>
            <span className={styles.mask}>
              <span data-school-line>
                é <em>educar.</em>
              </span>
            </span>
          </h1>
          <p className={styles.lead}>A organização também faz parte.</p>
          <p className={styles.description}>
            Turmas, avaliações e informações acadêmicas conectadas. Para quem cuida da escola, da
            secretaria à sala de aula.
          </p>
          <div className={styles.actions}>
            <a href="#rotina" className={styles.primary}>
              Conhecer o ambiente <ArrowUpRight size={19} />
            </a>
            <a href="#regra" className={styles.secondary}>
              Ver como funciona <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div className={styles.art} data-school-graphic>
          <svg viewBox="0 0 480 470" fill="none" aria-hidden="true" className={styles.illustration}>
            <path
              className={styles.route}
              d="M74 53C18 56 6 111 35 149S95 177 68 231-4 137 63 103 164 125 176 172s-17 113 44 135 148-63 188-19 9 122-55 124-145-33-161 9"
            />
            <g className={styles.clock}>
              <path d="M140 39a86 86 0 1 1-86 86h86V39Z" fill="var(--home-navy)" />
              <path d="M126 37v74H52a74 74 0 0 1 74-74Z" fill="var(--home-lavender)" />
              <circle cx="140" cy="125" r="63" stroke="var(--surface)" strokeWidth="1.5" />
              <g className={styles.clockHand}>
                <path
                  d="M140 76v49l34 21"
                  stroke="var(--surface)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="140" cy="125" r="5" fill="var(--surface)" />
              </g>
              <path
                d="M140 66v7m0 105v7M81 125h7m105 0h7"
                stroke="var(--surface)"
                strokeWidth="2"
              />
            </g>
            <g className={styles.connection}>
              <rect x="238" y="15" width="197" height="162" rx="78" fill="var(--primary)" />
              <circle cx="293" cy="72" r="19" fill="var(--surface)" />
              <circle cx="380" cy="119" r="19" fill="var(--surface)" />
              <path
                data-school-ink
                pathLength="1"
                strokeDasharray="1"
                d="M311 72h34a35 35 0 0 1 35 35m-19 12h-33a35 35 0 0 1-35-35"
                stroke="var(--surface)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="m372 101 8 9 8-9m-87-11-8-9-8 9"
                stroke="var(--surface)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g className={styles.book}>
              <path
                d="M132 216h89c19 0 30 12 30 27v115c-9-11-19-17-35-17h-84V216Z"
                fill="var(--surface)"
                stroke="var(--home-navy)"
                strokeWidth="3"
              />
              <path
                d="M370 216h-89c-19 0-30 12-30 27v115c9-11 19-17 35-17h84V216Z"
                fill="var(--surface)"
                stroke="var(--home-navy)"
                strokeWidth="3"
              />
              <path
                data-school-ink
                pathLength="1"
                strokeDasharray="1"
                d="M152 246h63m-63 21h63m-63 21h46m87-42h62m-62 21h62m-62 21h45"
                stroke="var(--home-navy)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M139 357h75c20 0 30 10 37 16 7-6 17-16 37-16h75"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            <g className={styles.spark}>
              <path
                d="M397 200v73m-36-36h73m-62-26 51 51m-51 0 51-51"
                stroke="var(--home-navy)"
                strokeWidth="4"
              />
            </g>
            <rect x="92" y="384" width="276" height="51" rx="25.5" fill="var(--home-lavender)" />
            <path
              data-school-ink
              pathLength="1"
              strokeDasharray="1"
              d="M123 410h211m-15-13 15 13-15 13"
              stroke="var(--home-navy)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className={styles.artCaption}>
            <span>GENTE. ROTINA. EDUCAÇÃO.</span>
            <span>UMA ESCOLA CONECTADA.</span>
          </div>
        </div>
      </div>
      <nav className={styles.index} aria-label="Conheça o ambiente Escola">
        <a href="#rotina">
          <span>01</span>
          <strong>Organizar a rotina</strong>
          <ArrowUpRight size={19} />
        </a>
        <a href="#regra">
          <span>02</span>
          <strong>Conferir as regras</strong>
          <ArrowUpRight size={19} />
        </a>
        <a href="#conexoes">
          <span>03</span>
          <strong>Conectar as pessoas</strong>
          <ArrowUpRight size={19} />
        </a>
      </nav>
    </section>
  );
}
