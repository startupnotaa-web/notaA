'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './faculdade.module.css';

type Context = { revert: () => void };
type Engine = {
  registerPlugin: (plugin: object) => void;
  context: (fn: () => void, root: Element) => Context;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  fromTo: (target: object, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
  to: (target: object, vars: Record<string, unknown>) => unknown;
  ticker: {
    add: (fn: (time: number) => void) => void;
    remove: (fn: (time: number) => void) => void;
  };
};
type MotionControl = { cancel: () => void };
type MotionEngine = {
  animate: (
    target: Element | Element[],
    values: Record<string, unknown>,
    options: Record<string, unknown>,
  ) => MotionControl;
  hover: (target: Element[], callback: (el: Element) => () => void) => () => void;
};
type Trigger = {
  create: (vars: Record<string, unknown>) => { kill: () => void };
  refresh: () => void;
  update: () => void;
};
type SmoothScroll = {
  destroy: () => void;
  raf: (time: number) => void;
  on: (event: string, callback: () => void) => void;
  off: (event: string, callback: () => void) => void;
};
type BrowserAnimation = {
  gsap?: Engine;
  ScrollTrigger?: Trigger;
  Motion?: MotionEngine;
  Lenis?: new (options: Record<string, unknown>) => SmoothScroll;
};
const browser = () => window as unknown as BrowserAnimation;
const scripts = new Map<string, Promise<void>>();
function vendor(name: string) {
  const available = () =>
    name === 'lenis'
      ? !!browser().Lenis
      : name === 'motion'
        ? !!browser().Motion
        : name === 'gsap'
          ? !!browser().gsap
          : !!browser().ScrollTrigger;
  if (available()) return Promise.resolve();
  if (scripts.has(name)) return scripts.get(name)!;
  const promise = new Promise<void>((resolve, reject) => {
    const found = document.querySelector<HTMLScriptElement>(`script[src="/vendor/${name}.min.js"]`);
    const el = found ?? document.createElement('script');
    el.addEventListener(
      'load',
      () => {
        if (available()) resolve();
        else {
          scripts.delete(name);
          reject(new Error('Animation unavailable'));
        }
      },
      { once: true },
    );
    el.addEventListener(
      'error',
      () => {
        scripts.delete(name);
        el.remove();
        reject(new Error('Animation unavailable'));
      },
      { once: true },
    );
    if (!found) {
      el.src = `/vendor/${name}.min.js`;
      el.async = true;
      document.head.appendChild(el);
    }
  });
  scripts.set(name, promise);
  return promise;
}
async function load() {
  await vendor('gsap');
  await vendor('ScrollTrigger');
  const gsap = browser().gsap!;
  gsap.registerPlugin(browser().ScrollTrigger!);
  return gsap;
}
async function loadMotion() {
  await vendor('motion');
  return browser().Motion!;
}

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
      load()
        .then((gsap) => {
          if (disposed || ticket !== epoch || reduced.matches) return;
          gsapEngine = gsap;
          context = gsap.context(() => {
            gsap.from(root.querySelectorAll('[data-fac-title]'), {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'all',
            });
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
            const graphic = root.querySelector('[data-fac-graphic]');
            if (graphic)
              gsap.from(graphic, {
                y: 25,
                opacity: 0,
                duration: 1.1,
                delay: 0.2,
                ease: 'power3.out',
                clearProps: 'all',
              });
            gsap.from(root.querySelectorAll('[data-fac-intro]'), {
              y: 16,
              opacity: 0,
              duration: 0.8,
              delay: 0.4,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
            gsap.from(root.querySelectorAll('[data-fac-piece]'), {
              y: 20,
              opacity: 0,
              duration: 1,
              delay: 0.35,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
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
            root.querySelectorAll('[data-fac-ink]').forEach((path) =>
              gsap.from(path, {
                strokeDashoffset: 1,
                duration: 1.2,
                delay: 0.5,
                ease: 'power2.inOut',
              }),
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
          browser().ScrollTrigger?.refresh();
          if (fine.matches)
            vendor('lenis')
              .then(() => {
                if (disposed || ticket !== epoch || reduced.matches) return;
                const Lenis = browser().Lenis;
                if (!Lenis) return;
                smooth = new Lenis({ lerp: 0.2, autoRaf: false, anchors: false, syncTouch: false });
                document.documentElement.style.scrollBehavior = 'auto';
                smooth.on('scroll', () => browser().ScrollTrigger?.update());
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
        if (!disposed) browser().ScrollTrigger?.refresh();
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
    loadMotion()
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
