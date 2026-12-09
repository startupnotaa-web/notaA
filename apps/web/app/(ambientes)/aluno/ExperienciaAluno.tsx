'use client';

import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import { ArrowUpRight, Check, RotateCcw, PencilLine, Route, ScanLine } from 'lucide-react';
import styles from './aluno.module.css';

interface Context {
  revert: () => void;
}
interface Engine {
  registerPlugin: (plugin: object) => void;
  context: (fn: () => void, scope: Element) => Context;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  fromTo: (target: object, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
}
type AnimationWindow = Window & { gsap?: Engine; ScrollTrigger?: { refresh: () => void } };
let ready: Promise<Engine> | undefined;
function engine() {
  if (ready) return ready;
  const w = window as AnimationWindow;
  const load = (name: string) =>
    new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="/vendor/${name}.min.js"]`,
      );
      const script = existing ?? document.createElement('script');
      script.addEventListener('load', () => resolve(), { once: true });
      script.addEventListener('error', () => reject(new Error('Animação indisponível')), {
        once: true,
      });
      if (!existing) {
        script.src = `/vendor/${name}.min.js`;
        document.head.appendChild(script);
      }
    });
  ready = (async () => {
    if (!w.gsap) await load('gsap');
    if (!w.ScrollTrigger) await load('ScrollTrigger');
    if (!w.gsap || !w.ScrollTrigger) throw new Error('Animação indisponível');
    w.gsap.registerPlugin(w.ScrollTrigger);
    return w.gsap;
  })().catch((error: unknown) => {
    ready = undefined;
    throw error;
  });
  return ready;
}

export function ExperienciaAluno({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let disposed = false;
    let context: Context | undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const setup = () => {
      context?.revert();
      if (reduced.matches) return;
      engine()
        .then((gsap) => {
          if (disposed || reduced.matches) return;
          context?.revert();
          context = gsap.context(() => {
            const title = root.querySelector('[data-hero-title]');
            if (title)
              gsap.from(title, {
                y: 60,
                opacity: 0,
                duration: 1.15,
                ease: 'power3.out',
                clearProps: 'all',
              });
            root.querySelectorAll('[data-reveal]').forEach((element) => {
              gsap.from(element, {
                y: 32,
                opacity: 0,
                duration: 0.85,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: { trigger: element, start: 'top 93%', once: true },
              });
            });
            root.querySelectorAll<SVGPathElement>('[data-draw], [data-draw-once]').forEach((path) => {
              const drawOnce = path.hasAttribute('data-draw-once');
              const length = drawOnce ? 1 : path.getTotalLength();
              gsap.fromTo(
                path,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                  strokeDashoffset: 0,
                  ease: drawOnce ? 'power2.out' : 'none',
                  duration: drawOnce ? 1.1 : undefined,
                  scrollTrigger: drawOnce
                    ? { trigger: path.ownerSVGElement, start: 'top 84%', once: true }
                    : { trigger: path, start: 'top 88%', end: 'top 35%', scrub: 1 },
                },
              );
            });
          }, root);
          (window as AnimationWindow).ScrollTrigger?.refresh();
        })
        .catch(() => {
          /* Content remains visible without animation scripts. */
        });
    };
    let refreshFrame = 0;
    const resize = new ResizeObserver(() => {
      if (refreshFrame) return;
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        if (!disposed) (window as AnimationWindow).ScrollTrigger?.refresh();
      });
    });
    resize.observe(root);
    setup();
    reduced.addEventListener('change', setup);
    return () => {
      disposed = true;
      resize.disconnect();
      cancelAnimationFrame(refreshFrame);
      context?.revert();
      reduced.removeEventListener('change', setup);
    };
  }, []);
  return (
    <div ref={ref} className={styles.page}>
      {children}
    </div>
  );
}

const TABS = [
  { nome: 'Questões', Icone: ScanLine },
  { nome: 'Redação', Icone: PencilLine },
  { nome: 'Trilhas', Icone: Route },
];
export function LaboratorioAluno() {
  const [tab, setTab] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [steps, setSteps] = useState<boolean[]>([false, false, false]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const answersRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const abrirQuestao = () => {
      if (window.location.hash === '#aluno-tab-0') setTab(0);
    };
    abrirQuestao();
    window.addEventListener('hashchange', abrirQuestao);
    return () => window.removeEventListener('hashchange', abrirQuestao);
  }, []);
  const answerKeyboard = (event: KeyboardEvent, index: number) => {
    if (checked || event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = ['ArrowRight', 'ArrowDown'].includes(event.key)
      ? 1
      : ['ArrowLeft', 'ArrowUp'].includes(event.key)
        ? -1
        : 0;
    if (!direction) return;
    event.preventDefault();
    const next = (index + direction + 3) % 3;
    setSelected(next);
    answersRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };
  const keyboard = (event: KeyboardEvent, index: number) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowLeft') next = (index + TABS.length - 1) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;
    else return;
    event.preventDefault();
    setTab(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };
  return (
    <div className={styles.lab}>
      <div className={styles.labSidebar}>
        <div ref={tabsRef} role="tablist" aria-label="Experimente as ferramentas">
          {TABS.map(({ nome, Icone }, index) => (
            <button
              key={nome}
              role="tab"
              id={`aluno-tab-${index}`}
              aria-controls="aluno-panel"
              aria-selected={tab === index}
              tabIndex={tab === index ? 0 : -1}
              onFocus={() => setTab(index)}
              onKeyDown={(event) => keyboard(event, index)}
              onClick={() => setTab(index)}
            >
              <Icone size={22} />
              <span>{nome}</span>
              <ArrowUpRight size={18} />
            </button>
          ))}
        </div>
        <p>UM PEDACINHO DA EXPERIÊNCIA</p>
        <span>
          Explore sem cadastro.
          <br />
          Seus cliques aqui não são salvos.
        </span>
        <span className={styles.labSquiggle} aria-hidden="true">
          ✳
        </span>
      </div>
      <div className={styles.labContent}>
        <div className={styles.labMeta}>
          <span>EXPERIMENTE O NOTA A</span>
          <span className={styles.exampleBadge}>Demonstração interativa</span>
        </div>
        <div
          role="tabpanel"
          id="aluno-panel"
          aria-labelledby={`aluno-tab-${tab}`}
          tabIndex={0}
          key={tab}
          className={styles.labPanel}
        >
          {tab === 0 && (
            <>
              <p className={styles.subject}>MATEMÁTICA / PROPORCIONALIDADE</p>
              <h3>
                Uma pergunta.
                <br />
                Um novo jeito de pensar.
              </h3>
              <p>
                Uma estudante resolveu 12 questões em 20 minutos. Mantendo o mesmo ritmo, quantas
                questões ela resolve em 50 minutos?
              </p>
              <div
                ref={answersRef}
                className={styles.answers}
                role="radiogroup"
                aria-label="Escolha uma resposta"
              >
                {[24, 30, 36].map((answer, index) => (
                  <button
                    key={answer}
                    role="radio"
                    tabIndex={(selected ?? 0) === index ? 0 : -1}
                    onKeyDown={(event) => answerKeyboard(event, index)}
                    aria-checked={selected === index}
                    disabled={checked}
                    data-selected={selected === index}
                    data-correct={checked && index === 1}
                    onClick={() => setSelected(index)}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {answer} questões{checked && index === 1 && <Check size={18} />}
                  </button>
                ))}
              </div>
              <div className={styles.labActions}>
                <button
                  className={styles.primary}
                  disabled={selected === null || checked}
                  onClick={() => setChecked(true)}
                >
                  Conferir meu raciocínio <ArrowUpRight size={18} />
                </button>
                {checked && (
                  <button
                    className={styles.reset}
                    onClick={() => {
                      setChecked(false);
                      setSelected(null);
                    }}
                    aria-label="Tentar a questão novamente"
                  >
                    <RotateCcw size={18} />
                  </button>
                )}
              </div>
              <div aria-live="polite" className={styles.feedback}>
                {checked && (
                  <p>
                    <strong>
                      {selected === 1
                        ? 'Isso! O caminho é a proporção.'
                        : 'Vamos olhar para a proporção?'}
                    </strong>{' '}
                    São 0,6 questão por minuto. Em 50 minutos: 0,6 × 50 = 30 questões. A alternativa
                    correta é B.
                  </p>
                )}
              </div>
            </>
          )}
          {tab === 1 && (
            <>
              <p className={styles.subject}>REDAÇÃO / DO RASCUNHO À REVISÃO</p>
              <h3>
                Sua ideia merece
                <br />
                ganhar forma.
              </h3>
              <p>
                Da tese à conclusão: pratique a construção do texto e use o feedback para
                identificar o que revisar.
              </p>
              <div className={styles.essaySample}>
                <span>EXEMPLO DE ORGANIZAÇÃO DO TEXTO</span>
                {[
                  'Apresente seu ponto de vista.',
                  'Desenvolva e conecte os argumentos.',
                  'Construa sua proposta de intervenção.',
                ].map((item, index) => (
                  <div key={item}>
                    <b>0{index + 1}</b>
                    <p>{item}</p>
                    <Check size={18} />
                  </div>
                ))}
              </div>
              <p className={styles.labNotice}>
                A avaliação por IA, quando disponível, é um apoio ao estudo e pode conter erros.
                Este exemplo não avalia nem envia textos.
              </p>
            </>
          )}
          {tab === 2 && (
            <>
              <p className={styles.subject}>TRILHAS / UMA COISA DE CADA VEZ</p>
              <h3>
                Seu próximo passo
                <br />
                pode ser simples.
              </h3>
              <p>
                Experimente marcar as etapas deste roteiro ilustrativo. No ambiente do aluno, as
                trilhas ajudam a orientar o estudo.
              </p>
              <div className={styles.trailSample}>
                {[
                  'Retomar o conceito de proporção',
                  'Resolver uma questão com calma',
                  'Anotar o que vale revisar',
                ].map((item, index) => (
                  <button
                    key={item}
                    aria-pressed={steps[index]}
                    onClick={() =>
                      setSteps(steps.map((value, i) => (i === index ? !value : value)))
                    }
                  >
                    <span>{steps[index] ? <Check size={18} /> : `0${index + 1}`}</span>
                    {item}
                  </button>
                ))}
              </div>
              <p className={styles.trailCount} aria-live="polite">
                {steps.filter(Boolean).length} de 3 etapas marcadas neste exemplo.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
