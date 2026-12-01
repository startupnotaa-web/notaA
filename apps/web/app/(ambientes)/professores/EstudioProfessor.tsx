'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import styles from './professor.module.css';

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
type Trigger = { refresh: () => void; update: () => void };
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

export function EstudioProfessor({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wide = matchMedia('(min-width: 901px)');
    const fine = matchMedia('(pointer: fine)');
    let disposed = false;
    let epoch = 0;
    let context: Context | undefined;
    let refreshFrame = 0;
    let smooth: SmoothScroll | undefined;
    let tick: ((time: number) => void) | undefined;
    let gsapEngine: Engine | undefined;
    const gestureCleanups: Array<() => void> = [];
    const motionControls = new Map<Element, MotionControl>();
    const oldScrollBehavior = document.documentElement.style.scrollBehavior;
    const stop = () => {
      context?.revert();
      context = undefined;
      delete root.dataset.profEffects;
      gestureCleanups.splice(0).forEach((fn) => fn());
      motionControls.forEach((animation) => animation.cancel());
      motionControls.clear();
      if (tick) gsapEngine?.ticker.remove(tick);
      tick = undefined;
      smooth?.destroy();
      smooth = undefined;
      document.documentElement.style.scrollBehavior = oldScrollBehavior;
    };
    const start = () => {
      const ticket = ++epoch;
      stop();
      if (reduced.matches) return;
      load()
        .then((gsap) => {
          if (disposed || ticket !== epoch || reduced.matches) return;
          gsapEngine = gsap;
          root.dataset.profEffects = 'true';
          context = gsap.context(() => {
            gsap.from(root.querySelectorAll('[data-prof-title]'), {
              yPercent: 112,
              rotate: 2,
              duration: 1.25,
              stagger: 0.13,
              ease: 'power3.out',
              clearProps: 'all',
            });
            root.querySelectorAll('[data-prof-reveal]').forEach((el) =>
              gsap.from(el, {
                y: 30,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
                clearProps: 'all',
                scrollTrigger: { trigger: el, start: 'top 94%', once: true },
              }),
            );
            root.querySelectorAll('[data-prof-reading]').forEach((el) =>
              gsap.fromTo(
                el.querySelectorAll('span'),
                { opacity: 0.22 },
                {
                  opacity: 1,
                  stagger: 0.12,
                  ease: 'none',
                  scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.5 },
                },
              ),
            );
            root.querySelectorAll<SVGPathElement>('[data-prof-draw]').forEach((path) => {
              const length = path.getTotalLength();
              gsap.fromTo(
                path,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: { trigger: path, start: 'top 94%', end: 'top 48%', scrub: 0.7 },
                },
              );
            });
            const heroPanel = root.querySelector('[data-prof-hero-panel]');
            if (heroPanel) {
              gsap.from(heroPanel, {
                y: 28,
                opacity: 0,
                duration: 1.05,
                delay: 0.65,
                ease: 'power3.out',
                clearProps: 'all',
              });
              gsap.from(heroPanel.querySelectorAll('[data-prof-sheet-line]'), {
                x: -7,
                opacity: 0,
                duration: 0.6,
                delay: 1.3,
                stagger: 0.12,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              });
              gsap.from(heroPanel.querySelectorAll('[data-prof-hero-arrow]'), {
                strokeDashoffset: 1,
                duration: 0.8,
                delay: 1.65,
                ease: 'power2.inOut',
              });
              root.querySelectorAll('[data-prof-hero-ink]').forEach((path) =>
                gsap.fromTo(
                  path,
                  { strokeDashoffset: 1 },
                  {
                    strokeDashoffset: 0,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: heroPanel,
                      start: 'top 78%',
                      end: 'center 42%',
                      scrub: 0.8,
                    },
                  },
                ),
              );
            }
            const ticker = root.querySelector('[data-prof-marquee]');
            if (ticker)
              gsap.to(ticker, {
                xPercent: -24,
                ease: 'none',
                scrollTrigger: {
                  trigger: ticker,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1,
                },
              });
            if (wide.matches) {
              const layers = Array.from(root.querySelectorAll('[data-prof-layer]'));
              layers.slice(0, -1).forEach((el, index) =>
                gsap.to(el, {
                  scale: 0.94,
                  rotate: -0.6,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: layers[index + 1],
                    start: 'top 95%',
                    end: 'top 18%',
                    scrub: 0.5,
                  },
                }),
              );
              root.querySelectorAll('[data-prof-parallax]').forEach((el) =>
                gsap.fromTo(
                  el,
                  { y: 25 },
                  {
                    y: -25,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: el,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: 1,
                    },
                  },
                ),
              );
              const dashboard = root.querySelector('[data-prof-dashboard]');
              if (dashboard)
                gsap.fromTo(
                  dashboard,
                  { y: 55, rotateX: 6, scale: 0.97, transformOrigin: '50% 0' },
                  {
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: dashboard,
                      start: 'top 95%',
                      end: 'top 35%',
                      scrub: 0.7,
                    },
                  },
                );
            }
          }, root);
          browser().ScrollTrigger?.refresh();
          if (fine.matches)
            vendor('lenis')
              .then(() => {
                if (disposed || ticket !== epoch || reduced.matches) return;
                const Lenis = browser().Lenis;
                if (!Lenis) return;
                smooth = new Lenis({ lerp: 0.14, autoRaf: false, anchors: true, syncTouch: false });
                document.documentElement.style.scrollBehavior = 'auto';
                const update = () => browser().ScrollTrigger?.update();
                smooth.on('scroll', update);
                const instance = smooth;
                tick = (time) => instance.raf(time * 1000);
                gsap.ticker.add(tick);
              })
              .catch(() => {});
          loadMotion()
            .then((motion) => {
              if (disposed || ticket !== epoch || reduced.matches || !fine.matches) return;
              gestureCleanups.push(
                motion.hover(Array.from(root.querySelectorAll('[data-prof-hover]')), (el) => {
                  const arrow = el.querySelector('svg');
                  if (!arrow) return () => {};
                  motionControls.get(arrow)?.cancel();
                  const enter = motion.animate(
                    arrow,
                    { x: 3, y: -3, rotate: -8 },
                    { type: 'spring', stiffness: 320, damping: 22 },
                  );
                  motionControls.set(arrow, enter);
                  return () => {
                    enter.cancel();
                    motionControls.delete(arrow);
                    const leave = motion.animate(
                      arrow,
                      { x: 0, y: 0, rotate: 0 },
                      { type: 'spring', stiffness: 320, damping: 22 },
                    );
                    motionControls.set(arrow, leave);
                  };
                }),
              );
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
    wide.addEventListener('change', start);
    fine.addEventListener('change', start);
    return () => {
      disposed = true;
      ++epoch;
      stop();
      resize.disconnect();
      cancelAnimationFrame(refreshFrame);
      reduced.removeEventListener('change', start);
      wide.removeEventListener('change', start);
      fine.removeEventListener('change', start);
    };
  }, []);
  return (
    <div ref={ref} className={styles.page}>
      {children}
    </div>
  );
}

type EtapaResolucao = 'percentual' | 'operacao' | 'resultado';

const ETAPAS_RESOLUCAO: { id: EtapaResolucao; numero: string; conta: string; rotulo: string }[] = [
  { id: 'percentual', numero: '01', conta: '30% = 30', rotulo: 'Como entendeu a porcentagem' },
  { id: 'operacao', numero: '02', conta: '80 − 30 = 50', rotulo: 'Como escolheu a operação' },
  { id: 'resultado', numero: '03', conta: 'Resposta: 50', rotulo: 'Como avaliou o resultado' },
];

const LEITURAS_RESOLUCAO: Record<EtapaResolucao, { titulo: string; texto: string; pergunta: string }> = {
  percentual: {
    titulo: 'O que significa 30%?',
    texto:
      'Ele pode estar tratando 30% como 30 unidades, sem relacionar o percentual ao total de 80.',
    pergunta: '“Como você representaria 30% de cada 100?”',
  },
  operacao: {
    titulo: 'Por que escolheu subtrair?',
    texto:
      'A conta sugere que ele interpretou “30%” como retirar 30 unidades. Escutar a explicação ajuda a entender como leu a pergunta.',
    pergunta: '“O que a questão quer descobrir: quanto sobra ou quanto representa 30%?”',
  },
  resultado: {
    titulo: 'O resultado parece possível?',
    texto:
      '30% é menos que a metade. Então, de 80, o resultado deve ser menor que 40. Uma estimativa rápida ajuda a revisar o 50.',
    pergunta: '“Sem refazer a conta, como você pode conferir se 50 faz sentido?”',
  },
};

export function PainelDemonstrativo() {
  const [etapa, setEtapa] = useState<EtapaResolucao | null>(null);
  const leitura = etapa ? LEITURAS_RESOLUCAO[etapa] : null;

  return (
    <div className={styles.caseExperience}>
      <div className={styles.caseTopline}>
        <span>DESAFIO DE LEITURA <b>01 / 01</b></span>
        <span>RESOLUÇÃO FICTÍCIA</span>
      </div>
      <div className={styles.caseGrid}>
        <section className={styles.caseQuestion} aria-labelledby="case-question-title">
          <span className={styles.caseEyebrow}>MATEMÁTICA · PORCENTAGEM</span>
          <h3 id="case-question-title">Quanto é 30% de 80?</h3>
          <div className={styles.caseEquation} aria-hidden="true">
            <span>30<small>%</small></span>
            <b>de</b>
            <span>80</span>
            <i>?</i>
          </div>
          <div className={styles.caseQuote}>
            <span>RESPOSTA DE UMA ALUNA</span>
            <blockquote>“30% é 30. Então fiz 80 menos 30 e deu 50.”</blockquote>
          </div>
          <p className={styles.caseQuestionNote}>
            A resposta está errada. <strong>Em que passo você começaria a conversa?</strong>
          </p>
        </section>
        <section className={styles.caseInvestigation} aria-labelledby="case-investigation-title">
          <div className={styles.caseInvestigationHeading}>
            <span>TOQUE EM UM TRECHO</span>
            <span>{etapa ? 'LEITURA 01 / 01' : 'ESCOLHA UM PASSO'}</span>
          </div>
          <h4 id="case-investigation-title">Onde você investigaria primeiro?</h4>
          <div className={styles.caseSteps} role="group" aria-label="Trechos da resolução da aluna">
            {ETAPAS_RESOLUCAO.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={etapa === item.id}
                onClick={() => setEtapa(item.id)}
              >
                <span className={styles.caseStepNumber}>{item.numero}</span>
                <span className={styles.caseStepBody}>
                  <small>{item.rotulo}</small>
                  <strong>{item.conta}</strong>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          {leitura ? (
            <div className={styles.caseReading} aria-live="polite">
              <span className={styles.caseReadingLabel}>UM CAMINHO PARA A CONVERSA</span>
              <h5>{leitura.titulo}</h5>
              <p>{leitura.texto}</p>
              <div className={styles.caseQuestionToAsk}>
                <span>VOCÊ PODERIA PERGUNTAR</span>
                <p>{leitura.pergunta}</p>
              </div>
              <p className={styles.caseFollowup}>
                No acompanhamento, observe se a dificuldade se repete em outras atividades do tema.
              </p>
            </div>
          ) : (
            <p className={styles.caseHint}>Escolha uma etapa para descobrir o que ela pode revelar.</p>
          )}
        </section>
      </div>
      <div className={styles.caseFooter}>
        <BookOpen size={16} aria-hidden="true" />
        <span>Os dados dão pistas. A decisão pedagógica continua sendo sua.</span>
      </div>
    </div>
  );
}