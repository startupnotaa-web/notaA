'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './faculdade.module.css';

import {
  animacoesDoNavegador,
  carregarGsap,
  carregarLenis,
  carregarMotion,
  type Context,
  type Engine,
  type MotionControl,
  type SmoothScroll,
} from '../../../lib/publico/animacoes';

export function FaculdadeEditorial({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(pointer: fine)');
    let disposed = false;
    let epoch = 0;
    let context: Context | undefined;
    let refreshFrame = 0;
    let smooth: SmoothScroll | undefined;
    let tick: ((time: number) => void) | undefined;
    let gsapEngine: Engine | undefined;
    const oldBehavior = document.documentElement.style.scrollBehavior;
    const stop = () => {
      context?.revert();
      context = undefined;
      if (tick) gsapEngine?.ticker.remove(tick);
      tick = undefined;
      smooth?.destroy();
      smooth = undefined;
      document.documentElement.style.scrollBehavior = oldBehavior;
    };
    const start = () => {
      const ticket = ++epoch;
      stop();
      if (reduced.matches) return;
      carregarGsap()
        .then((gsap) => {
          if (disposed || ticket !== epoch || reduced.matches) return;
          gsapEngine = gsap;
          context = gsap.context(() => {
            root.querySelectorAll('[data-fac-reading]').forEach((el) =>
              gsap.fromTo(
                el.querySelectorAll('span'),
                { opacity: 0.25 },
                {
                  opacity: 1,
                  stagger: 0.12,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
                },
              ),
            );
            const heroFlow = root.querySelector('[data-fac-hero-flow]');
            if (heroFlow)
              gsap.to(heroFlow, {
                y: -35,
                ease: 'none',
                scrollTrigger: {
                  trigger: heroFlow.parentElement,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: 1,
                },
              });
            const bridge = root.querySelector('[data-fac-bridge]');
            const hero = heroFlow?.parentElement;
            if (bridge && hero)
              gsap.fromTo(
                bridge,
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: hero,
                    start: 'top top',
                    end: 'bottom 60%',
                    scrub: 0.55,
                  },
                },
              );
            root.querySelectorAll('[data-fac-path]').forEach((path) =>
              gsap.fromTo(
                path,
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: { trigger: path, start: 'top 90%', end: 'top 45%', scrub: 0.8 },
                },
              ),
            );
            root.querySelectorAll('[data-fac-reveal]').forEach((el) =>
              gsap.from(el, {
                y: 20,
                opacity: 0,
                duration: 0.65,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: { trigger: el, start: 'top 95%', once: true },
              }),
            );
          }, root);
          animacoesDoNavegador().ScrollTrigger?.refresh();
          if (fine.matches)
            carregarLenis()
              .then((Lenis) => {
                if (disposed || ticket !== epoch || reduced.matches) return;
                smooth = new Lenis({ lerp: 0.2, autoRaf: false, anchors: false, syncTouch: false });
                document.documentElement.style.scrollBehavior = 'auto';
                smooth.on('scroll', () => animacoesDoNavegador().ScrollTrigger?.update());
                const instance = smooth;
                tick = (time) => instance.raf(time * 1000);
                gsap.ticker.add(tick);
              })
              .catch(() => {});
        })
        .catch(() => {});
    };
    const resize = new ResizeObserver(() => {
      if (refreshFrame) return;
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        if (!disposed) animacoesDoNavegador().ScrollTrigger?.refresh();
      });
    });
    resize.observe(root);
    start();
    reduced.addEventListener('change', start);
    fine.addEventListener('change', start);
    return () => {
      disposed = true;
      ++epoch;
      stop();
      resize.disconnect();
      cancelAnimationFrame(refreshFrame);
      reduced.removeEventListener('change', start);
      fine.removeEventListener('change', start);
    };
  }, []);
  return (
    <div ref={ref} className={styles.page} data-theme="light">
      {children}
    </div>
  );
}
const AUDIENCES = [
  {
    name: 'Estudante',
    label: 'PROPOSTA PARA QUEM ESTUDA',
    title: 'Seu curso. Seu aprendizado.',
    text: 'Um espaço para organizar a preparação, reconhecer dificuldades e acompanhar o que vai sendo aprendido durante a graduação.',
    items: [
      'Práticas e simulados voltados ao ENADE.',
      'Diagnóstico por área de conhecimento.',
      'Acompanhamento da evolução ao longo do curso.',
    ],
  },
  {
    name: 'Coordenação',
    label: 'PROPOSTA PARA QUEM ACOMPANHA',
    title: 'Mais contexto sobre a formação.',
    text: 'Uma visão por curso e por turma para apoiar a leitura dos resultados e as conversas da equipe sobre a aprendizagem.',
    items: [
      'Indicadores por turma e por área.',
      'Relatórios para apoiar o acompanhamento.',
      'Informações para orientar o planejamento pedagógico.',
    ],
  },
];
export function PropostaFaculdade() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const audience = AUDIENCES[active]!;
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const root = contentRef.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    let alive = true;
    let animation: MotionControl | undefined;
    const stop = () => animation?.cancel();
    reduced.addEventListener('change', stop);
    carregarMotion()
      .then((motion) => {
        if (alive && !reduced.matches)
          animation = motion.animate(
            root,
            { opacity: [0.6, 1], y: [5, 0] },
            { duration: 0.23, ease: [0.22, 1, 0.36, 1] },
          );
      })
      .catch(() => {});
    return () => {
      alive = false;
      stop();
      reduced.removeEventListener('change', stop);
    };
  }, [active]);
  return (
    <>
      <div className={styles.proposalPanel}>
        <div className={styles.tabs} role="tablist" aria-label="Para quem é a proposta">
          {AUDIENCES.map((item, i) => (
            <button
              key={item.name}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`faculdade-publico-${i}`}
              aria-selected={active === i}
              aria-controls="faculdade-proposta-conteudo"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                let next = i;
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') next = 1 - i;
                else if (e.key === 'Home') next = 0;
                else if (e.key === 'End') next = 1;
                else return;
                e.preventDefault();
                setActive(next);
                tabRefs.current[next]?.focus();
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div
          className={styles.tabContent}
          ref={contentRef}
          id="faculdade-proposta-conteudo"
          role="tabpanel"
          aria-labelledby={`faculdade-publico-${active}`}
          tabIndex={0}
        >
          <div className={styles.tabText}>
            <span>{audience.label}</span>
            <h3>{audience.title}</h3>
            <p>{audience.text}</p>
          </div>
          <ul className={styles.plannedList}>
            {audience.items.map((item) => (
              <li key={item}>
                <svg
                  viewBox="0 0 20 20"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="m4 10 4 4 8-8" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={styles.proposalNote}>
        Tudo nesta seção é planejado. A troca de abas apresenta a proposta; não acessa um painel nem
        exibe dados reais.
      </p>
    </>
  );
}
