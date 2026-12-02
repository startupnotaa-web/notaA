'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Layers3,
  CalendarDays,
  ClipboardCheck,
} from 'lucide-react';
import styles from './escola.module.css';

type AnimationContext = { revert: () => void };
type Engine = {
  registerPlugin: (plugin: object) => void;
  context: (fn: () => void, root: Element) => AnimationContext;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  to: (target: object, vars: Record<string, unknown>) => unknown;
};
type AnimatedWindow = Window & { gsap?: Engine; ScrollTrigger?: { refresh: () => void } };
let pending: Promise<Engine> | undefined;
export function carregarAnimacoesEscola() {
  if (pending) return pending;
  const w = window as AnimatedWindow;
  const script = (name: string) =>
    new Promise<void>((resolve, reject) => {
      const found = document.querySelector<HTMLScriptElement>(
        `script[src="/vendor/${name}.min.js"]`,
      );
      const el = found ?? document.createElement('script');
      el.addEventListener('load', () => resolve(), { once: true });
      el.addEventListener(
        'error',
        () => {
          el.remove();
          reject(new Error('Animation unavailable'));
        },
        { once: true },
      );
      if (!found) {
        el.src = `/vendor/${name}.min.js`;
        document.head.appendChild(el);
      }
    });
  pending = (async () => {
    if (!w.gsap) await script('gsap');
    if (!w.ScrollTrigger) await script('ScrollTrigger');
    if (!w.gsap || !w.ScrollTrigger) throw new Error('Animation unavailable');
    w.gsap.registerPlugin(w.ScrollTrigger);
    return w.gsap;
  })().catch((error: unknown) => {
    pending = undefined;
    throw error;
  });
  return pending;
}
export function EscolaConectada({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let context: AnimationContext | undefined;
    let frame = 0;
    const start = () => {
      context?.revert();
      if (reduced.matches) return;
      carregarAnimacoesEscola()
        .then((gsap) => {
          if (disposed || reduced.matches) return;
          context?.revert();
          context = gsap.context(() => {
            root.querySelectorAll('[data-school-title]').forEach((el) =>
              gsap.from(el, {
                y: 45,
                opacity: 0,
                duration: 1.25,
                ease: 'power3.out',
                clearProps: 'all',
              }),
            );
            root.querySelectorAll('[data-school-reveal]').forEach((el) =>
              gsap.from(el, {
                y: 30,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                clearProps: 'all',
                scrollTrigger: { trigger: el, start: 'top 94%', once: true },
              }),
            );
          }, root);
        })
        .catch(() => {});
    };
    const resize = new ResizeObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!disposed) (window as AnimatedWindow).ScrollTrigger?.refresh();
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
    <div ref={ref} className={styles.page} data-theme="light">
      {children}
    </div>
  );
}
const STEPS = [
  {
    title: 'A base da escola',
    short: 'Organizar',
    Icon: Layers3,
    text: 'Turmas, disciplinas e vínculos organizados para começar o período com uma base comum.',
  },
  {
    title: 'Os dados encontram seu lugar',
    short: 'Importar',
    Icon: FileSpreadsheet,
    text: 'Associe as colunas da sua planilha e revise os registros antes de confirmar a importação.',
    label: 'PRÉVIA DE IMPORTAÇÃO',
    rows: [
      ['Formato de entrada', 'CSV / XLSX'],
      ['Colunas', 'Associar campos'],
      ['Registros', 'Revisar antes'],
    ],
    note: 'Uma prévia ajuda a identificar o que precisa de correção.',
  },
  {
    title: 'Cada presença conta',
    short: 'Acompanhar',
    Icon: CalendarDays,
    text: 'Consulte os registros de frequência e acompanhe as informações acadêmicas da instituição.',
    label: 'ACOMPANHAMENTO',
    rows: [
      ['Frequência', 'Por disciplina'],
      ['Faltas justificadas', 'Registro separado'],
      ['Indicadores', 'Para consultar'],
    ],
    note: 'A frequência segue os critérios configurados pela instituição.',
  },
  {
    title: 'Informação pronta para conferir',
    short: 'Conferir',
    Icon: ClipboardCheck,
    text: 'Regras de avaliação e registros organizados dão contexto à conferência dos resultados e boletins.',
    label: 'REGRAS E RESULTADOS',
    rows: [
      ['Pesos e períodos', 'Configuráveis'],
      ['Resultados', 'Conferir a regra'],
      ['Boletim', 'Consultar situação'],
    ],
    note: 'Esta apresentação é ilustrativa e não publica boletins.',
  },
] as const;
export function RotinaEscola({ pasta }: { pasta: ReactNode }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  return (
    <div className={styles.explorer}>
      <div role="tablist" aria-label="Explorar a rotina escolar" className={styles.tabs}>
        {STEPS.map((item, i) => (
          <button
            key={item.short}
            type="button"
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`escola-tab-${i}`}
            role="tab"
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            aria-controls={`escola-rotina-painel-${i}`}
            onClick={() => setActive(i)}
            onKeyDown={(event) => {
              let next = i;
              if (event.key === 'ArrowRight') next = (i + 1) % STEPS.length;
              else if (event.key === 'ArrowLeft') next = (i + STEPS.length - 1) % STEPS.length;
              else if (event.key === 'Home') next = 0;
              else if (event.key === 'End') next = STEPS.length - 1;
              else return;
              event.preventDefault();
              setActive(next);
              tabs.current[next]?.focus();
            }}
          >
            <span>0{i + 1}</span>
            <item.Icon size={21} />
            {item.short}
            <ArrowRight size={16} />
          </button>
        ))}
      </div>
      <div className={styles.tabPanels}>
        {STEPS.map((step, index) => (
          <div
            key={step.short}
            id={`escola-rotina-painel-${index}`}
            role="tabpanel"
            aria-labelledby={`escola-tab-${index}`}
            tabIndex={active === index ? 0 : undefined}
            inert={active !== index}
            className={styles.tabPanel}
          >
            <div className={styles.tabCopy}>
              <span className={styles.panelNumber}>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className={styles.panelFoot}>UM FLUXO. INFORMAÇÕES CONECTADAS.</span>
            </div>
            {'rows' in step ? (
              <div className={styles.sample}>
                <div className={styles.sampleHeader}>
                  <step.Icon size={19} />
                  <span>{step.label}</span>
                  <span className={styles.demoTag}>ILUSTRATIVO</span>
                </div>
                <div className={styles.sampleRows}>
                  {step.rows.map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>
                        {value}
                        <Check size={14} />
                      </strong>
                    </div>
                  ))}
                </div>
                <p>{step.note}</p>
              </div>
            ) : (
              pasta
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
const decimal = (value: number) =>
  value.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export function LaboratorioMedia() {
  const [notas, setNotas] = useState([7, 8, 6]);
  const [modo, setModo] = useState<'iguais' | 'ponderada'>('ponderada');
  const pesos = modo === 'iguais' ? [1, 1, 1] : [5, 3, 2];
  const soma = pesos.reduce((a, b) => a + b, 0);
  const total = notas.reduce((a, b, i) => a + b * pesos[i]!, 0);
  const media = total / soma;
  return (
    <div className={styles.calculator}>
      <div className={styles.calcHeading}>
        <span className={styles.calcDot} />
        <span>LABORATÓRIO DE MÉDIAS</span>
        <small>EXEMPLO</small>
      </div>
      <div className={styles.mode} role="group" aria-label="Forma de calcular a média">
        <button type="button" aria-pressed={modo === 'iguais'} onClick={() => setModo('iguais')}>
          Pesos iguais
        </button>
        <button
          type="button"
          aria-pressed={modo === 'ponderada'}
          onClick={() => setModo('ponderada')}
        >
          Pesos 5 · 3 · 2
        </button>
      </div>
      <div className={styles.sliders}>
        {['Prova', 'Trabalho', 'Atividade'].map((nome, i) => (
          <div key={nome}>
            <label htmlFor={`escola-nota-${i}`}>
              {nome}
              <small>PESO {pesos[i]}</small>
              <strong>{decimal(notas[i]!)}</strong>
            </label>
            <input
              id={`escola-nota-${i}`}
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={notas[i]}
              aria-valuetext={`${decimal(notas[i]!)} de 10`}
              onChange={(event) =>
                setNotas((values) =>
                  values.map((v, index) => (index === i ? Number(event.target.value) : v)),
                )
              }
            />
          </div>
        ))}
      </div>
      <div className={styles.result}>
        <div>
          <span>MÉDIA DO EXEMPLO</span>
          <output aria-label="Média do exemplo">{decimal(media)}</output>
        </div>
        <div>
          <span>O CÁLCULO, À VISTA</span>
          <p>
            ({notas.map((nota, i) => `${decimal(nota)} × ${pesos[i]}`).join(' + ')}) ÷ {soma}
          </p>
          <strong>
            {decimal(total)} ÷ {soma} = {decimal(media)}
          </strong>
        </div>
      </div>
      <p className={styles.calcNote}>
        A média é arredondada para uma casa decimal. O exemplo considera apenas as notas e os pesos
        escolhidos. Nenhum dado é salvo.
      </p>
    </div>
  );
}
