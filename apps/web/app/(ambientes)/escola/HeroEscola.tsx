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
            gsap.from(section.querySelectorAll('[data-school-ink]'), {
              strokeDashoffset: 1,
              duration: 1.3,
              delay: 0.8,
              stagger: 0.12,
              ease: 'power2.inOut',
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
          <svg
            className={styles.illustration}
            viewBox="0 0 600 570"
            role="img"
            aria-labelledby="escola-arte-titulo"
          >
            <title id="escola-arte-titulo">
              Ilustração de uma pasta escolar reunindo turmas, notas e frequência.
            </title>
            <path
              className={styles.route}
              data-school-ink
              pathLength="1"
              strokeDasharray="1"
              d="M43 260C-24 156 44 55 167 83s72 171-17 164 3-160 146-149 233 76 212 159"
            />
            <g transform="rotate(-9 198 177)">
              <rect x="76" y="87" width="222" height="186" rx="16" fill="var(--home-lavender)" />
              <text x="99" y="120" className={styles.smallLabel}>
                UMA COMUNIDADE CONECTADA
              </text>
              <g fill="var(--home-navy)">
                <circle cx="142" cy="169" r="16" />
                <circle cx="229" cy="169" r="16" />
                <path d="M115 217c0-35 54-35 54 0Zm87 0c0-35 54-35 54 0Z" />
              </g>
              <path
                data-school-ink
                pathLength="1"
                strokeDasharray="1"
                d="M168 170h34m-11-8 11 8-11 8"
                stroke="var(--home-navy)"
                strokeWidth="2"
                fill="none"
              />
              <text x="99" y="251" className={styles.smallLabel}>
                ALUNOS + PROFESSORES
              </text>
            </g>
            <g transform="rotate(-5 310 363)">
              <path
                d="M112 238Q112 223 128 223H218L240 245H492Q508 245 508 261V489Q508 505 492 505H128Q112 505 112 489Z"
                fill="var(--home-navy)"
              />
              <path
                d="M135 249H474V480H135Z"
                fill="var(--home-lavender-end)"
                transform="rotate(3 306 364)"
              />
              <rect x="139" y="257" width="338" height="229" rx="8" fill="var(--home-white)" />
              <path d="M162 257v229" stroke="var(--line)" />
              {[284, 317, 350, 383, 416, 449].map((y) => (
                <circle key={y} cx="151" cy={y} r="3" fill="var(--home-lavender-end)" />
              ))}
              <text x="182" y="293" className={styles.smallLabel}>
                O DIA A DIA DA ESCOLA
              </text>
              <text x="180" y="335" className={styles.folderTitle}>
                Tudo no
              </text>
              <text x="180" y="368" className={styles.folderTitle}>
                seu lugar.
              </text>
              <path
                data-school-ink
                pathLength="1"
                strokeDasharray="1"
                d="M180 378c59 8 126 2 192-5"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              {['Turmas e vínculos', 'Notas e frequência', 'Regras e boletins'].map((text, i) => (
                <g key={text}>
                  <circle cx="189" cy={407 + i * 27} r="8" fill="var(--home-lavender)" />
                  <path
                    className={styles.check}
                    style={{ animationDelay: `${1.6 + i * 0.25}s` }}
                    pathLength="1"
                    d={`m185 ${407 + i * 27} 3 3 5-6`}
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <text x="207" y={411 + i * 27} className={styles.listText}>
                    {text}
                  </text>
                </g>
              ))}
            </g>
            <g transform="translate(19 -44) rotate(8 480 216)">
              <rect
                x="398"
                y="143"
                width="159"
                height="157"
                rx="13"
                fill="var(--home-white)"
                stroke="var(--home-navy)"
                strokeWidth="1.5"
              />
              <path d="M398 156q0-13 13-13h133q13 0 13 13v28H398Z" fill="var(--home-navy)" />
              <text x="416" y="169" fill="var(--home-white)" className={styles.smallLabel}>
                CADA ETAPA CONTA
              </text>
              <path
                d="M416 206h121m-121 25h121m-121 25h121m-121 25h121m-73-80v84m38-84v84"
                stroke="var(--line)"
              />
              <path
                data-school-ink
                pathLength="1"
                strokeDasharray="1"
                d="m426 232 6 6 12-15m23 34 6 6 12-15m24 9 6 6 12-15"
                stroke="var(--primary)"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <path
              data-school-ink
              pathLength="1"
              strokeDasharray="1"
              d="M63 435C5 448 30 517 99 490m-13-8 13 8-9 12"
              fill="none"
              stroke="var(--home-navy)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text x="47" y="549" className={styles.artNote}>
              Da secretaria à sala de aula.
            </text>
          </svg>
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
