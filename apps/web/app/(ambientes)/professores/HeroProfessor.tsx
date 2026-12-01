'use client';

import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-professor.module.css';

const OBSERVACOES = [
  'O que esse raciocínio nos conta?',
  'Uma pista para a próxima conversa.',
  'E se tentarmos de outro jeito?',
] as const;
const COMENTARIOS = [
  ['Entender o', 'raciocínio.'],
  ['Uma nova', 'conversa.'],
  ['Tentar de', 'outro jeito.'],
] as const;
const MARCAS = [
  'M279 280C308 263 317 310 288 311S268 278 298 276',
  'm325 347 11 10 19-25',
  'M216 408C215 384 259 386 256 413S216 436 215 411',
] as const;

export function HeroProfessor() {
  const visualRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<SVGGElement>(null);
  const paused = useRef(false);
  const pointerFrame = useRef(0);
  const nearest = useRef<number | null>(null);
  const clipId = `professor-nota-${useId().replace(/:/g, '')}`;
  const foldId = `${clipId}-dobra`;
  const [etapa, setEtapa] = useState(0);
  const [foco, setFoco] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const ativo = foco ?? etapa;
  const rowY = [292, 350, 408][ativo] ?? 292;
  const observe = (index: number) => {
    paused.current = true;
    nearest.current = index;
    setReady(true);
    setInteracted(true);
    setFoco(index);
  };
  const leave = () => {
    cancelAnimationFrame(pointerFrame.current);
    nearest.current = null;
    visualRef.current?.removeAttribute('data-proximity');
    paperRef.current?.removeAttribute('data-fold-raised');
    if (!visualRef.current?.contains(document.activeElement)) {
      paused.current = false;
      setFoco(null);
    }
  };
  const proximity = (event: PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    cancelAnimationFrame(pointerFrame.current);
    const { clientX, clientY } = event;
    pointerFrame.current = requestAnimationFrame(() => {
      const paper = paperRef.current;
      const matrix = paper?.getScreenCTM();
      if (!paper || !matrix) return;
      const point = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
      const pull = Math.max(0, 1 - Math.hypot(point.x - 427, point.y - 513) / 105);
      paper.toggleAttribute('data-fold-raised', pull > 0.25);
      const inAnswers = point.x >= 164 && point.x <= 435 && point.y >= 258 && point.y <= 441;
      if (!inAnswers) {
        visualRef.current?.removeAttribute('data-proximity');
        if (nearest.current !== null) {
          nearest.current = null;
          paused.current = false;
          setFoco(null);
        }
        return;
      }
      const index = Math.min(2, Math.max(0, Math.round((point.y - 292) / 58)));
      visualRef.current?.setAttribute('data-proximity', 'true');
      paper.querySelectorAll<SVGGElement>('[data-response-row]').forEach((row, i) => {
        const distance = Math.abs(point.y - (292 + i * 58));
        row.style.setProperty('--row-attention', Math.max(0.64, 1 - distance / 240).toFixed(3));
      });
      if (nearest.current !== index) observe(index);
    });
  };
  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = false;
    let introduced = false;
    let step = 0;
    const stop = () => clearTimeout(timer);
    const advance = () => {
      if (!visible || reduced.matches) return;
      if (!paused.current) {
        step += 1;
        setEtapa(step);
      }
      if (step < 2) timer = setTimeout(advance, 2800);
    };
    const start = () => {
      stop();
      if (reduced.matches) {
        setReady(true);
        return;
      }
      if (!visible) return;
      if (!introduced) {
        timer = setTimeout(() => {
          introduced = true;
          setReady(true);
          timer = setTimeout(advance, 2800);
        }, 2300);
      } else if (step < 2) timer = setTimeout(advance, 2800);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.25 },
    );
    observer.observe(visual);
    reduced.addEventListener('change', start);
    return () => {
      stop();
      cancelAnimationFrame(pointerFrame.current);
      observer.disconnect();
      reduced.removeEventListener('change', start);
    };
  }, []);
  return (
    <section className={styles.hero} aria-labelledby="professor-titulo">
      <svg
        className={styles.background}
        viewBox="0 0 1440 950"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1440 0h-250C1010 0 875 160 875 350v600h565V0Z" />
        <path d="M1440 110h-208c-141 0-247 119-247 266v574h455V110Z" />
      </svg>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span />
            NOTA A PARA QUEM ENSINA.
          </p>
          <h1 id="professor-titulo">
            <span className={styles.mask}>
              <span data-prof-title>Seu olhar.</span>
            </span>
            <span className={styles.mask}>
              <span data-prof-title>Novos</span>
            </span>
            <span className={styles.mask}>
              <span data-prof-title>
                <em>caminhos.</em>
              </span>
            </span>
          </h1>
          <p className={styles.description} data-prof-reveal>
            Uma turma inteira. Um percurso de cada vez. Organize suas turmas e acompanhe cada aluno
            com mais contexto.
          </p>
          <div className={styles.actions} data-prof-reveal>
            <a href="/cadastro" className={styles.primary}>
              Começar a ensinar <ArrowUpRight size={20} />
            </a>
            <a href="#painel" className={styles.secondary}>
              Explorar primeiro <ArrowDown size={16} />
            </a>
          </div>
          <p className={styles.footnote}>A ferramenta organiza. Você transforma.</p>
        </div>
        <div
          className={styles.visual}
          data-prof-hero-panel
          ref={visualRef}
          onPointerLeave={leave}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) leave();
          }}
        >
          <span className={styles.handwritten}>
            Cada tentativa
            <br />
            traz uma pista.
          </span>
          <svg
            className={styles.activity}
            viewBox="0 0 580 620"
            role="img"
            aria-labelledby="atividade-professor-titulo"
            onPointerMove={proximity}
            onPointerLeave={leave}
          >
            <title id="atividade-professor-titulo">
              Ilustração de uma folha de atividades com respostas e anotações do professor
            </title>
            <ellipse
              cx="302"
              cy="331"
              rx="235"
              ry="248"
              fill="none"
              stroke="var(--home-navy)"
              strokeWidth="1"
              opacity=".25"
            />
            <path
              d="M69 416C-17 360 30 161 164 162S535 475 493 507 418 498 425 456"
              fill="none"
              stroke="var(--surface)"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <g className={styles.paper} ref={paperRef}>
              <path
                d="M118 97H443Q466 97 466 120V484L398 552H141Q118 552 118 529Z"
                fill="var(--surface)"
              />
              <g className={styles.fold}>
                <defs>
                  <linearGradient
                    id={foldId}
                    x1="398"
                    y1="484"
                    x2="438"
                    y2="525"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="var(--paper-fold-light)" />
                    <stop offset="0.65" stopColor="var(--paper-fold-mid)" />
                    <stop offset="1" stopColor="var(--paper-fold-dark)" />
                  </linearGradient>
                </defs>
                <path className={styles.foldShadow} d="M466 484L398 552L396 487Q396 481 402 482Z" />
                <path
                  className={styles.foldFace}
                  d="M466 484L398 552L398 490Q398 484 404 484Z"
                  fill={`url(#${foldId})`}
                />
                <path
                  d="M398 552L466 484"
                  fill="none"
                  stroke="var(--paper-fold-edge)"
                  strokeOpacity=".45"
                  strokeWidth=".75"
                />
              </g>
              <path d="M158 98V552" stroke="var(--home-lavender)" strokeWidth="1.5" />
              {[164, 232, 300, 368, 436].map((y) => (
                <circle key={y} cx="137" cy={y} r="5" fill="var(--enem-yellow)" />
              ))}
              <text x="183" y="151" className={styles.paperKicker}>
                UM NOVO JEITO DE OLHAR
              </text>
              <text x="181" y="193" className={styles.paperTitle}>
                Toda resposta
              </text>
              <text x="181" y="225" className={styles.paperTitle}>
                conta uma história.
              </text>
              <path
                data-prof-sheet-line
                d="M182 251H423"
                stroke="var(--home-navy)"
                strokeWidth="1"
                opacity=".2"
              />
              {[292, 350, 408].map((y, i) => (
                <g
                  key={y}
                  className={`${styles.responseRow} ${ready && ativo === i ? styles.responseActive : ''}`}
                  data-response-row
                  data-prof-sheet-line
                  onClick={() => {
                    observe(i);
                    setEtapa(i);
                  }}
                >
                  <rect
                    x="169"
                    y={y - 24}
                    width="260"
                    height="48"
                    rx="12"
                    className={styles.rowHighlight}
                  />
                  <text x="181" y={y + 5} className={styles.questionNumber}>
                    0{i + 1}
                  </text>
                  {['A', 'B', 'C', 'D'].map((letter, j) => (
                    <g key={letter}>
                      <circle
                        cx={235 + j * 52}
                        cy={y}
                        r="15"
                        fill="none"
                        stroke="var(--home-navy)"
                        strokeWidth="1"
                        opacity=".4"
                      />
                      <text
                        x={235 + j * 52}
                        y={y + 5}
                        textAnchor="middle"
                        className={styles.answerLetter}
                      >
                        {letter}
                      </text>
                    </g>
                  ))}
                  <path
                    key={`${i}-${ativo === i}`}
                    className={styles.observationInk}
                    pathLength="1"
                    d={MARCAS[i]}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ))}

              {ready && (
                <g key={ativo} className={styles.marginComment} aria-hidden="true">
                  <path
                    className={styles.commentConnector}
                    pathLength="1"
                    d={`M174 ${rowY}C137 ${rowY} 142 ${rowY - 9} 108 ${rowY - 9}`}
                  />
                  <circle
                    className={styles.commentBox}
                    cx="174"
                    cy={rowY}
                    r="2.5"
                    fill="var(--primary)"
                  />
                  <rect
                    className={styles.commentBox}
                    x="5"
                    y={rowY - 32}
                    width="102"
                    height="44"
                    rx="8"
                    fill="var(--surface)"
                    stroke="var(--home-lavender)"
                    strokeWidth="1"
                  />
                  <defs>
                    <clipPath id={clipId}>
                      <rect
                        className={styles.commentReveal}
                        x="14"
                        y={rowY - 28}
                        width="87"
                        height="38"
                      />
                    </clipPath>
                  </defs>
                  <text
                    className={styles.marginCopy}
                    x="14"
                    y={rowY - 15}
                    clipPath={`url(#${clipId})`}
                  >
                    <tspan x="14">{COMENTARIOS[ativo]?.[0]}</tspan>
                    <tspan x="14" dy="14">
                      {COMENTARIOS[ativo]?.[1]}
                    </tspan>
                  </text>
                </g>
              )}
              <path
                data-prof-hero-ink
                pathLength="1"
                strokeDasharray="1"
                d="M181 471C224 455 284 459 338 466"
                stroke="var(--home-navy)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <text x="183" y="504" className={styles.paperNote}>
                Sua leitura faz a diferença.
              </text>
            </g>
            <g className={styles.pencil} transform="translate(478 240) rotate(25)">
              <path d="M-10 0H10V154L0 186-10 154Z" fill="var(--home-navy)" />
              <path d="M-10 0A10 10 0 0 1 10 0V18H-10Z" fill="var(--home-lavender)" />
              <path d="M-3 24V150" stroke="var(--surface)" strokeWidth="2" opacity=".5" />
              <path d="m-10 154 10 32 10-32" fill="var(--surface)" />
              <path d="m-3 176 3 10 3-10Z" fill="var(--home-navy)" />
            </g>
            <g className={styles.lookCloser} aria-hidden="true">
              <text x="13" y="95">
                Olhe mais
              </text>
              <text x="24" y="115">
                de perto.
              </text>
              <path
                data-prof-hero-arrow
                pathLength="1"
                strokeDasharray="1"
                d="M31 131C9 162 32 197 88 192m-13-9 13 9-13 8"
                fill="none"
                stroke="var(--home-navy)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <span className={styles.interactionHint} data-dismissed={interacted} aria-hidden="true">
            <span>Passe pelas respostas</span>
            <span>Toque nos números para explorar</span>
          </span>
          <div
            className={styles.observationControls}
            role="group"
            aria-label="Explore as observações da atividade ilustrativa"
          >
            <span>OLHAR PARA A RESPOSTA</span>
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                type="button"
                aria-label={`Observar resposta ${index + 1}`}
                aria-describedby="professor-observacao-ilustrativa"
                aria-pressed={ativo === index}
                onFocus={() => observe(index)}
                onClick={() => {
                  observe(index);
                  setEtapa(index);
                }}
              >
                0{index + 1}
              </button>
            ))}
          </div>
          <span
            id="professor-observacao-ilustrativa"
            className={styles.observationDescription}
            aria-live={foco === null ? 'off' : 'polite'}
          >
            {OBSERVACOES[ativo]} <small>Exemplo ilustrativo.</small>
          </span>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>PARA ENSINAR DO SEU JEITO.</span>
        <a href="#caminhos">
          Um novo olhar começa aqui <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
