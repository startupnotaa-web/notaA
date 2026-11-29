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

interface Context {
  revert: () => void;
}
interface Engine {
  registerPlugin: (plugin: object) => void;
  context: (fn: () => void, root: Element) => Context;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  fromTo: (target: object, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
  to: (target: object, vars: Record<string, unknown>) => unknown;
}
type AnimatedWindow = Window & { gsap?: Engine; ScrollTrigger?: { refresh: () => void } };
let loading: Promise<Engine> | undefined;
function load() {
  if (loading) return loading;
  const w = window as AnimatedWindow;
  const script = (name: string) =>
    new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        `script[src="/vendor/${name}.min.js"]`,
      );
      const el = existing ?? document.createElement('script');
      el.addEventListener('load', () => resolve(), { once: true });
      el.addEventListener('error', () => reject(new Error('Animação indisponível')), {
        once: true,
      });
      if (!existing) {
        el.src = `/vendor/${name}.min.js`;
        document.head.appendChild(el);
      }
    });
  loading = (async () => {
    if (!w.gsap) await script('gsap');
    if (!w.ScrollTrigger) await script('ScrollTrigger');
    if (!w.gsap || !w.ScrollTrigger) throw new Error('Animação indisponível');
    w.gsap.registerPlugin(w.ScrollTrigger);
    return w.gsap;
  })().catch((error: unknown) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

export function EstudioProfessor({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wide = matchMedia('(min-width: 901px)');
    let disposed = false;
    let context: Context | undefined;
    let refreshFrame = 0;
    const start = () => {
      context?.revert();
      delete root.dataset.profMotion;
      if (reduced.matches) return;
      load()
        .then((gsap) => {
          if (disposed || reduced.matches) return;
          context?.revert();
          if (wide.matches) root.dataset.profMotion = 'true';
          context = gsap.context(() => {
            gsap.from(root.querySelectorAll('[data-prof-title]'), {
              yPercent: 115,
              rotate: 2,
              duration: 1.2,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'all',
            });
            root
              .querySelectorAll('[data-prof-reveal]')
              .forEach((el) =>
                gsap.from(el, {
                  y: 35,
                  opacity: 0,
                  duration: 0.9,
                  ease: 'power3.out',
                  clearProps: 'all',
                  scrollTrigger: { trigger: el, start: 'top 94%', once: true },
                }),
              );
            root.querySelectorAll<SVGPathElement>('[data-prof-draw]').forEach((path) => {
              const length = path.getTotalLength();
              gsap.fromTo(
                path,
                { strokeDasharray: length, strokeDashoffset: length },
                {
                  strokeDashoffset: 0,
                  ease: 'none',
                  scrollTrigger: { trigger: path, start: 'top 95%', end: 'top 45%', scrub: 1 },
                },
              );
            });
            const journey = root.querySelector('[data-prof-journey]');
            const track = root.querySelector('[data-prof-track]');
            if (journey && track && wide.matches)
              gsap.to(track, {
                xPercent: -66.6666667,
                ease: 'none',
                scrollTrigger: {
                  trigger: journey,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: 1.1,
                  invalidateOnRefresh: true,
                },
              });
          }, root);
          (window as AnimatedWindow).ScrollTrigger?.refresh();
        })
        .catch(() => {});
    };
    const resize = new ResizeObserver(() => {
      if (refreshFrame) return;
      refreshFrame = requestAnimationFrame(() => {
        refreshFrame = 0;
        if (!disposed) (window as AnimatedWindow).ScrollTrigger?.refresh();
      });
    });
    resize.observe(root);
    start();
    reduced.addEventListener('change', start);
    wide.addEventListener('change', start);
    return () => {
      disposed = true;
      context?.revert();
      delete root.dataset.profMotion;
      resize.disconnect();
      cancelAnimationFrame(refreshFrame);
      reduced.removeEventListener('change', start);
      wide.removeEventListener('change', start);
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
  const [turmaIndex, setTurmaIndex] = useState(0);
  const [filtrar, setFiltrar] = useState(false);
  const [nome, setNome] = useState('Bruno');
  const turma = CLASSES[turmaIndex]!;
  const alunos = turma.alunos.filter((aluno) => !filtrar || aluno.revisar);
  const aluno = turma.alunos.find((item) => item.nome === nome) ?? alunos[0] ?? turma.alunos[0]!;
  const revisoes = turma.alunos.filter((item) => item.revisar).length;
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
      <div className={styles.dashboardBody}>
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
