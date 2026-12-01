'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  UsersRound,
  Focus,
  ListFilter,
  ChevronDown,
  Check,
  BookOpen,
} from 'lucide-react';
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

const CLASSES = [
  {
    nome: 'Turma Aurora',
    curso: 'Grupo de estudos · ENEM',
    alunos: [
      {
        nome: 'Ana',
        iniciais: 'AN',
        questoes: 18,
        revisar: false,
        foco: 'Interpretação de texto',
        areas: [78, 64, 56, 72],
      },
      {
        nome: 'Bruno',
        iniciais: 'BR',
        questoes: 12,
        revisar: true,
        foco: 'Razão e proporção',
        areas: [64, 58, 52, 38],
      },
      {
        nome: 'Clara',
        iniciais: 'CL',
        questoes: 24,
        revisar: false,
        foco: 'Leitura de gráficos',
        areas: [82, 76, 68, 74],
      },
      {
        nome: 'Davi',
        iniciais: 'DA',
        questoes: 9,
        revisar: true,
        foco: 'Transformações de energia',
        areas: [58, 62, 35, 49],
      },
    ],
  },
  {
    nome: 'Turma Horizonte',
    curso: 'Revisão e prática · ENEM',
    alunos: [
      {
        nome: 'Eva',
        iniciais: 'EV',
        questoes: 16,
        revisar: false,
        foco: 'Análise de argumentos',
        areas: [74, 72, 62, 65],
      },
      {
        nome: 'Felipe',
        iniciais: 'FE',
        questoes: 10,
        revisar: true,
        foco: 'Porcentagem',
        areas: [68, 60, 55, 36],
      },
      {
        nome: 'Giovana',
        iniciais: 'GI',
        questoes: 21,
        revisar: false,
        foco: 'Ecologia',
        areas: [79, 75, 72, 68],
      },
    ],
  },
];
const AREAS = ['Linguagens', 'Humanas', 'Natureza', 'Matemática'];

export function PainelDemonstrativo() {
  const detailRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [connection, setConnection] = useState<{
    d: string;
    width: number;
    height: number;
    x: number;
    y: number;
  } | null>(null);
  const [turmaIndex, setTurmaIndex] = useState(0);
  const [filtrar, setFiltrar] = useState(false);
  const [nome, setNome] = useState('Bruno');
  const turma = CLASSES[turmaIndex]!;
  const alunos = turma.alunos.filter((aluno) => !filtrar || aluno.revisar);
  const aluno = turma.alunos.find((item) => item.nome === nome) ?? alunos[0] ?? turma.alunos[0]!;
  const revisoes = turma.alunos.filter((item) => item.revisar).length;
  useEffect(() => {
    const body = bodyRef.current;
    const detail = detailRef.current;
    if (!body || !detail) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const row = body.querySelector('[data-student-row][aria-pressed="true"]');
        if (!row) {
          setConnection(null);
          return;
        }
        const bounds = body.getBoundingClientRect();
        const from = row.getBoundingClientRect();
        const to = detail.getBoundingClientRect();
        const x1 = from.right - bounds.left + 1;
        const y1 = from.top + from.height / 2 - bounds.top;
        const stacked = to.top >= from.bottom;
        const x2 = stacked ? to.right - bounds.left - 13 : to.left - bounds.left + 10;
        const y2 = stacked ? to.top - bounds.top + 14 : to.top - bounds.top + 27;
        const d = stacked
          ? `M${x1} ${y1}C${x2} ${y1} ${x2} ${y2 - 25} ${x2} ${y2}`
          : `M${x1} ${y1}C${x1 + 18} ${y1} ${x2 - 18} ${y2} ${x2} ${y2}`;
        setConnection({ d, width: bounds.width, height: bounds.height, x: x2, y: y2 });
      });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(body);
    resize.observe(detail);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [aluno.nome, turma.nome, filtrar]);
  useEffect(() => {
    const root = detailRef.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    let alive = true;
    let animation: MotionControl | undefined;
    const stop = () => animation?.cancel();
    reduced.addEventListener('change', stop);
    loadMotion()
      .then((motion) => {
        if (!alive || reduced.matches) return;
        animation = motion.animate(
          Array.from(root.querySelectorAll('h3, ul')),
          { opacity: [0.5, 1], y: [8, 0] },
          { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
      stop();
      reduced.removeEventListener('change', stop);
    };
  }, [aluno.nome, turma.nome]);
  const mudarFiltro = (active: boolean) => {
    setFiltrar(active);
    if (active && !aluno.revisar) setNome(turma.alunos.find((item) => item.revisar)!.nome);
  };
  const selecionar = (name: string) => {
    setNome(name);
    if (matchMedia('(max-width: 700px)').matches) {
      requestAnimationFrame(() =>
        document.getElementById('professor-detalhe')?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        }),
      );
    }
  };
  return (
    <div className={styles.dashboard}>
      <div className={styles.dashboardTop}>
        <span className={styles.dashboardMark}>
          <Focus size={20} />
          Seu espaço de acompanhamento
        </span>
        <span className={styles.demoBadge}>DEMONSTRAÇÃO INTERATIVA</span>
      </div>
      <div className={styles.dashboardBody} ref={bodyRef}>
        {connection && (
          <svg
            className={styles.selectionConnection}
            viewBox={`0 0 ${connection.width} ${connection.height}`}
            aria-hidden="true"
          >
            <path key={`${turma.nome}-${aluno.nome}-${filtrar}`} d={connection.d} pathLength="1" />
            <circle cx={connection.x} cy={connection.y} r="3" />
          </svg>
        )}
        <aside className={styles.dashboardRail} aria-label="Conteúdo da demonstração">
          <span>
            <UsersRound size={19} />
            Turmas
          </span>
          <div className={styles.railLine} />
          <small>
            VISÃO GERAL
            <br />
            OLHAR INDIVIDUAL
            <br />
            PONTOS DE REVISÃO
          </small>
          <span className={styles.railBottom}>
            NOTA A<br />
            <b>Professor.</b>
          </span>
        </aside>
        <div className={styles.classView}>
          <div className={styles.classHeading}>
            <div>
              <label htmlFor="professor-turma">EXPLORAR UMA TURMA DE EXEMPLO</label>
              <div className={styles.classSelect}>
                <select
                  id="professor-turma"
                  value={turmaIndex}
                  onChange={(event) => {
                    const index = Number(event.target.value);
                    setTurmaIndex(index);
                    setNome(CLASSES[index]!.alunos[0]!.nome);
                    setFiltrar(false);
                  }}
                >
                  {CLASSES.map((item, i) => (
                    <option key={item.nome} value={i}>
                      {item.nome}
                    </option>
                  ))}
                </select>
                <ChevronDown size={17} aria-hidden="true" />
              </div>
              <p>{turma.curso}</p>
            </div>
            <span className={styles.exampleStamp}>
              DADOS
              <br />
              FICTÍCIOS
            </span>
          </div>
          <dl className={styles.metrics}>
            <div>
              <dt>Alunos neste exemplo</dt>
              <dd>{turma.alunos.length.toString().padStart(2, '0')}</dd>
            </div>
            <div>
              <dt>Questões registradas</dt>
              <dd>{turma.alunos.reduce((sum, item) => sum + item.questoes, 0)}</dd>
            </div>
            <div>
              <dt>Com temas para revisar</dt>
              <dd>{revisoes.toString().padStart(2, '0')}</dd>
            </div>
          </dl>
          <div className={styles.listHeading}>
            <h3>Olhando de perto.</h3>
            <div aria-label="Filtrar alunos">
              <button aria-pressed={!filtrar} onClick={() => mudarFiltro(false)}>
                Todos
              </button>
              <button aria-pressed={filtrar} onClick={() => mudarFiltro(true)}>
                <ListFilter size={13} />
                Revisar
              </button>
            </div>
          </div>
          <div className={styles.studentList}>
            <div className={styles.tableHeading}>
              <span>ALUNO</span>
              <span>QUESTÕES</span>
              <span>ACOMPANHAMENTO</span>
            </div>
            {alunos.map((item) => (
              <button
                key={item.nome}
                data-student-row
                aria-pressed={aluno.nome === item.nome}
                aria-controls="professor-detalhe"
                onClick={() => selecionar(item.nome)}
                className={styles.studentRow}
              >
                <span>
                  <i>{item.iniciais}</i>
                  <strong>{item.nome}</strong>
                </span>
                <span>{item.questoes}</span>
                <span>
                  <span className={styles.status} data-review={item.revisar}>
                    {item.revisar ? 'Retomar um tema' : 'Em acompanhamento'}
                  </span>
                  <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
          <p className={styles.listHint}>
            <ArrowUpRight size={13} />
            Selecione uma pessoa para explorar seu acompanhamento.
          </p>
        </div>
        <section
          ref={detailRef}
          id="professor-detalhe"
          className={styles.studentDetail}
          aria-labelledby="professor-aluno-nome"
          aria-live="polite"
        >
          <div className={styles.detailEyebrow}>
            <span>OLHAR INDIVIDUAL</span>
            <Focus size={16} />
          </div>
          <span className={styles.avatar}>{aluno.iniciais}</span>
          <h3 id="professor-aluno-nome">{aluno.nome}</h3>
          <p>Perfil ilustrativo · {turma.nome}</p>
          <div className={styles.detailLabel}>ACERTOS POR ÁREA / EXEMPLO</div>
          <ul>
            {AREAS.map((area, index) => (
              <li key={area}>
                <div>
                  <span>{area}</span>
                  <b>{aluno.areas[index]}%</b>
                </div>
                <meter
                  min="0"
                  max="100"
                  value={aluno.areas[index]}
                  aria-label={`${area}: ${aluno.areas[index]}% de acertos neste exemplo`}
                />
              </li>
            ))}
          </ul>
          <div className={styles.focusNote}>
            <BookOpen size={17} />
            <span>
              Um tema para retomar<strong>{aluno.foco}</strong>
            </span>
          </div>
          <p className={styles.detailNote}>
            <Check size={13} />
            Você observa os dados. A decisão pedagógica continua sua.
          </p>
        </section>
      </div>
    </div>
  );
}
