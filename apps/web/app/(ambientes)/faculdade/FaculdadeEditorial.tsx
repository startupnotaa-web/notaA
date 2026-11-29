'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react';
import styles from './faculdade.module.css';

type Context = { revert: () => void };
type Engine = {
  registerPlugin: (...plugins: object[]) => void;
  context: (fn: () => void, root: Element) => Context;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  to: (target: object, vars: Record<string, unknown>) => unknown;
  killTweensOf: (target: object) => void;
  set: (target: object, vars: Record<string, unknown>) => void;
};
type DragHandle = {
  kill: () => void;
  applyBounds: (bounds: { minX: number; maxX: number }) => void;
  update: () => void;
};
type WindowAnimation = Window & {
  gsap?: Engine;
  ScrollTrigger?: { refresh: () => void };
  Draggable?: { create: (el: Element, vars: Record<string, unknown>) => DragHandle[] };
};
const promises = new Map<string, Promise<void>>();
function script(name: string) {
  if (promises.has(name)) return promises.get(name)!;
  const p = new Promise<void>((resolve, reject) => {
    const el = document.createElement('script');
    el.src = `/vendor/${name}.min.js`;
    el.onload = () => resolve();
    el.onerror = () => {
      el.remove();
      promises.delete(name);
      reject(new Error('Animation unavailable'));
    };
    document.head.appendChild(el);
  });
  promises.set(name, p);
  return p;
}
async function engine(drag = false) {
  const w = window as WindowAnimation;
  if (!w.gsap) await script('gsap');
  if (!w.ScrollTrigger) await script('ScrollTrigger');
  if (drag && !w.Draggable) await script('Draggable');
  if (!w.gsap || !w.ScrollTrigger) throw new Error('Animation unavailable');
  w.gsap.registerPlugin(w.ScrollTrigger);
  if (w.Draggable) w.gsap.registerPlugin(w.Draggable);
  return w.gsap;
}
export function FaculdadeEditorial({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let disposed = false;
    let context: Context | undefined;
    let frame = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      context?.revert();
      if (reduced.matches) return;
      engine()
        .then((gsap) => {
          if (disposed || reduced.matches) return;
          context?.revert();
          context = gsap.context(() => {
            gsap.from(root.querySelectorAll('[data-fac-line]'), {
              yPercent: 110,
              rotate: 3,
              duration: 1.25,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'all',
            });
            root.querySelectorAll('[data-fac-reveal]').forEach((el) =>
              gsap.from(el, {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                clearProps: 'all',
                scrollTrigger: { trigger: el, start: 'top 94%', once: true },
              }),
            );
            const kinetic = root.querySelector('[data-fac-velocity]');
            if (kinetic)
              gsap.to(kinetic, {
                xPercent: -19,
                ease: 'none',
                scrollTrigger: {
                  trigger: kinetic,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.2,
                  onUpdate: (state: { getVelocity: () => number }) =>
                    gsap.to(kinetic, {
                      skewX: Math.max(-5, Math.min(5, state.getVelocity() / 700)),
                      duration: 0.4,
                      overwrite: 'auto',
                    }),
                },
              });
          }, root);
          (window as WindowAnimation).ScrollTrigger?.refresh();
        })
        .catch(() => {});
    };
    const resize = new ResizeObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!disposed) (window as WindowAnimation).ScrollTrigger?.refresh();
      });
    });
    resize.observe(root);
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      context?.revert();
      resize.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', start);
    };
  }, []);
  return (
    <div ref={ref} className={styles.page}>
      {children}
    </div>
  );
}
const CHAPTERS = [
  {
    n: '01',
    title: 'Estudar com direção.',
    tag: 'PREPARAÇÃO PARA O ENADE',
    text: 'Simulados e práticas com conteúdo pensado para o ensino superior. Uma possibilidade para aproximar a preparação da realidade de cada curso.',
    word: 'PRATICAR',
    note: 'Simulados e práticas estão no escopo planejado.',
  },
  {
    n: '02',
    title: 'Enxergar o percurso.',
    tag: 'ACOMPANHAMENTO DO ESTUDANTE',
    text: 'Um retrato do que merece atenção, para orientar a revisão e acompanhar a aprendizagem para além de uma nota isolada.',
    word: 'ENTENDER',
    note: 'Diagnóstico por área é uma proposta em estudo.',
  },
  {
    n: '03',
    title: 'Ampliar o olhar.',
    tag: 'CONTEXTO PARA A COORDENAÇÃO',
    text: 'Informações por curso e por turma para apoiar conversas sobre a aprendizagem. Com contexto para quem acompanha a formação.',
    word: 'CONECTAR',
    note: 'Relatórios para coordenação ainda não estão disponíveis.',
  },
  {
    n: '04',
    title: 'Continuar o caminho.',
    tag: 'FORMAÇÃO AO LONGO DO CURSO',
    text: 'Acompanhar a evolução durante a graduação, em vez de concentrar toda a preparação no momento que antecede o exame.',
    word: 'AVANÇAR',
    note: 'O acompanhamento por semestre é uma intenção do projeto.',
  },
];
function Diagram({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 500 210" aria-hidden="true" className={styles.diagram}>
      {index === 0 && (
        <>
          <path d="M25 160L150 50L270 160L390 50L475 125" />
          <circle cx="150" cy="50" r="20" />
          <circle cx="270" cy="160" r="20" />
          <circle cx="390" cy="50" r="20" />
          <text x="25" y="200">
            TENTATIVA → PRÁTICA → REVISÃO
          </text>
        </>
      )}
      {index === 1 && (
        <>
          <circle cx="250" cy="105" r="84" />
          <circle cx="250" cy="105" r="58" />
          <circle cx="250" cy="105" r="30" />
          <path d="M250 8V202M145 105H355" />
          <circle cx="285" cy="64" r="9" />
          <path d="M302 56L400 25" />
          <text x="365" y="47">
            UM NOVO OLHAR
          </text>
        </>
      )}
      {index === 2 && (
        <>
          <path d="M50 50H450M50 105H450M50 160H450M105 20V190M250 20V190M395 20V190" />
          {[50, 105, 160].map((y, i) => (
            <g key={y}>
              <circle cx={105 + i * 145} cy={y} r="21" />
              <circle cx={395 - i * 145} cy={y} r="7" />
            </g>
          ))}
        </>
      )}
      {index === 3 && (
        <>
          <path d="M20 170C90 170 70 80 145 80S220 150 285 105S345 25 470 25M440 12L475 25L450 53" />
          <circle cx="145" cy="80" r="13" />
          <circle cx="285" cy="105" r="13" />
          <text x="20" y="205">
            O APRENDIZADO NÃO TERMINA AQUI.
          </text>
        </>
      )}
    </svg>
  );
}
function nearestPage(value: number, step: number, maximum: number) {
  return [0, 1, 2, 3].reduce(
    (nearest, index) =>
      Math.abs(value - Math.min(maximum, step * index)) <
      Math.abs(value - Math.min(maximum, step * nearest))
        ? index
        : nearest,
    0,
  );
}
export function ArquivoFaculdade() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const controller = useRef<{ go: (index: number) => void } | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const go = (index: number) => {
    const next = Math.max(0, Math.min(3, index));
    activeRef.current = next;
    setActive(next);
    if (controller.current) controller.current.go(next);
    else {
      const el = viewport.current;
      const item = track.current?.children[next] as HTMLElement | undefined;
      if (el && item)
        el.scrollTo({
          left: Math.min(
            el.scrollWidth - el.clientWidth,
            item.offsetLeft - ((track.current?.children[0] as HTMLElement)?.offsetLeft ?? 0),
          ),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
    }
  };
  useEffect(() => {
    const view = viewport.current;
    const row = track.current;
    if (!view || !row) return;
    let disposed = false;
    let drag: DragHandle | undefined;
    let resize: ResizeObserver | undefined;
    let gsap: Engine | undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      controller.current = null;
      drag?.kill();
      drag = undefined;
      resize?.disconnect();
      gsap?.killTweensOf(row);
      gsap?.set(row, { clearProps: 'transform' });
      delete view.dataset.enhanced;
      const first = row.children[0] as HTMLElement | undefined;
      const current = row.children[activeRef.current] as HTMLElement | undefined;
      if (first && current)
        view.scrollLeft = Math.min(
          view.scrollWidth - view.clientWidth,
          current.offsetLeft - first.offsetLeft,
        );
    };
    const start = () => {
      stop();
      if (reduced.matches) return;
      engine(true)
        .then((g) => {
          if (disposed || reduced.matches) return;
          gsap = g;
          const plugin = (window as WindowAnimation).Draggable;
          if (!plugin) return;
          const step = () =>
            (row.children[1] as HTMLElement).offsetLeft -
            (row.children[0] as HTMLElement).offsetLeft;
          const max = () => Math.max(0, row.scrollWidth - view.clientWidth);
          view.scrollLeft = 0;
          view.dataset.enhanced = 'true';
          const move = (index: number) =>
            g.to(row, {
              x: -Math.min(max(), step() * index),
              duration: 0.8,
              ease: 'power3.out',
              overwrite: true,
              onUpdate: () => drag?.update(),
            });
          drag = plugin.create(row, {
            type: 'x',
            bounds: { minX: -max(), maxX: 0 },
            edgeResistance: 0.85,
            allowNativeTouchScrolling: true,
            dragClickables: false,
            onPress: () => g.killTweensOf(row),
            onDragEnd: function (this: { x: number }) {
              const index = nearestPage(-this.x, step(), max());
              activeRef.current = index;
              setActive(index);
              move(index);
            },
          })[0];
          controller.current = { go: move };
          resize = new ResizeObserver(() => {
            g.killTweensOf(row);
            drag?.applyBounds({ minX: -max(), maxX: 0 });
            g.set(row, { x: -Math.min(max(), step() * activeRef.current) });
            drag?.update();
          });
          resize.observe(view);
          move(activeRef.current);
        })
        .catch(() => {});
    };
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      stop();
      reduced.removeEventListener('change', start);
    };
  }, []);
  return (
    <>
      <div
        ref={viewport}
        className={styles.archiveViewport}
        tabIndex={0}
        role="region"
        aria-label="Ideias para o módulo Faculdade. Use as setas para navegar."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(activeRef.current + 1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(activeRef.current - 1);
          } else if (e.key === 'Home') {
            e.preventDefault();
            go(0);
          } else if (e.key === 'End') {
            e.preventDefault();
            go(3);
          }
        }}
        onScroll={() => {
          if (viewport.current?.dataset.enhanced) return;
          const el = viewport.current;
          const first = track.current?.children[0] as HTMLElement | undefined;
          const second = track.current?.children[1] as HTMLElement | undefined;
          if (!el || !first || !second) return;
          const index = nearestPage(
            el.scrollLeft,
            second.offsetLeft - first.offsetLeft,
            el.scrollWidth - el.clientWidth,
          );
          activeRef.current = index;
          setActive(index);
        }}
      >
        <div ref={track} className={styles.archiveTrack}>
          {CHAPTERS.map((item, i) => (
            <article
              key={item.n}
              className={styles.paper}
              aria-label={`Ideia ${item.n}: ${item.title}`}
            >
              <div className={styles.paperTop}>
                <span>NOTA A / FACULDADE</span>
                <span>PROPOSTA {item.n}</span>
              </div>
              <div className={styles.paperTitle}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
              </div>
              <Diagram index={i} />
              <div className={styles.paperBody}>
                <span>{item.tag}</span>
                <p>{item.text}</p>
              </div>
              <div className={styles.paperEnd}>
                <strong>{item.word}</strong>
                <span>↗</span>
              </div>
              <p className={styles.paperNote}>{item.note}</p>
            </article>
          ))}
        </div>
      </div>
      <div className={styles.archiveControls}>
        <span className={styles.dragHint}>
          <MoveHorizontal size={19} /> Arraste para folhear
        </span>
        <span className={styles.pageCounter} aria-live="polite">
          0{active + 1} <span>/ 04</span>
        </span>
        <div>
          <button
            disabled={active === 0}
            onClick={() => go(activeRef.current - 1)}
            aria-label="Ideia anterior"
          >
            <ArrowLeft size={21} />
          </button>
          <button
            disabled={active === 3}
            onClick={() => go(activeRef.current + 1)}
            aria-label="Próxima ideia"
          >
            <ArrowRight size={21} />
          </button>
        </div>
      </div>
      <p className={styles.archiveDisclaimer}>
        Um arquivo de possibilidades, não uma lista de recursos disponíveis. O escopo ainda pode
        mudar.
      </p>
    </>
  );
}
