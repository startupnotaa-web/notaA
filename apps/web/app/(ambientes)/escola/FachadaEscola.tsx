'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './fachada-escola.module.css';

const ESPACOS = [
  { nome: 'Sala de aula', frase: 'Cada turma tem seu lugar. Cada aluno, sua história.' },
  { nome: 'Sala dos professores', frase: 'O olhar de quem ensina também constrói caminhos.' },
  { nome: 'Secretaria', frase: 'Pessoas, períodos e registros que se encontram.' },
] as const;

function AlunoPatio({ cor }: { cor: 'azul' | 'lavanda' }) {
  return (
    <g className={styles.pupil} data-color={cor}>
      <ellipse cx="0" cy="0" rx="9" ry="2.3" fill="var(--home-navy)" opacity=".12" />
      <g className={styles.pupilBody} transform={cor === 'lavanda' ? 'scale(.88)' : undefined}>
        <path className={styles.pupilLeg} d="m2-15 1.5 7 4.5 6h-4" />
        <path className={styles.pupilLeg} d="m-3-15-1 8-5 5h-4" />
        <path d="M4-29q9-3 11 3l1 9-9 2Z" fill="var(--home-navy)" />
        <path d="M-6-27q5-5 13-1l2 12-15 1Z" className={styles.pupilShirt} />
        <path d="m3-27-4 7-6 1" className={styles.pupilArm} />
        <path d="M-8-34q0-7 7-7 6 0 6 7 0 6-6 6-5 0-6-4l-3-1Z" fill="var(--home-white)" />
        <path d="M-8-36c1-8 14-8 14 2l-4-1-2-3-3 2Z" fill="var(--home-navy)" />
        <path d="M-5-33h.5" />
      </g>
    </g>
  );
}

export function FachadaEscola() {
  const [ativo, setAtivo] = useState(0);
  const [gesto, setGesto] = useState(0);
  const [entradaIniciada, setEntradaIniciada] = useState(false);
  const caminhoPatio = useRef<SVGPathElement>(null);
  const id = useId().replace(/:/g, '');

  useEffect(() => {
    const caminho = caminhoPatio.current;
    if (!caminho) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.4) return;
        setEntradaIniciada(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(caminho);
    return () => observer.disconnect();
  }, []);

  const explorar = (index: number) => {
    setAtivo(index);
    setGesto((value) => value + 1);
  };
  return (
    <div className={styles.campus}>
      <svg className={styles.drawing} viewBox="0 0 600 550" aria-hidden="true">
        <defs>
          <pattern id={`${id}-hachura`} width="7" height="7" patternUnits="userSpaceOnUse">
            <path d="m0 7 7-7" stroke="var(--home-lavender-end)" strokeWidth=".6" />
          </pattern>
          <pattern id={`${id}-papel`} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="2" r=".35" fill="var(--home-navy)" opacity=".14" />
            <path d="M4 5h1.3" stroke="var(--home-navy)" strokeWidth=".25" opacity=".1" />
          </pattern>
          <linearGradient id={`${id}-parede`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--home-white)" />
            <stop offset="1" stopColor="var(--home-violet-tint)" />
          </linearGradient>
          <linearGradient id={`${id}-luz`} x2=".9" y2="1">
            <stop stopColor="var(--professor-yellow-light)" />
            <stop offset="1" stopColor="var(--warning-tint)" stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${id}-entrada`}>
            <path d="m263 426v-68q26-31 52-4v68Z" />
          </clipPath>
        </defs>
        <path
          d="M39 432c16-39 111-56 204-44s214-18 287 24 23 75-95 79-200-8-290-3S15 472 39 432Z"
          fill="var(--home-blue-tint)"
          data-scene-piece
        />
        <path d="m71 424 262-21 213 22-45 28-261 18-186-25Z" fill="var(--home-white)" />
        <path d="m91 181 17 12v230l-17 9Z" fill={`url(#${id}-hachura)`} />
        <path d="M84 172 338 146v277L84 442Z" fill={`url(#${id}-parede)`} />
        <path d="m84 327 254-21v117L84 442Z" fill="var(--home-violet-tint)" />
        <path d="m338 230 207 16v181l-207-4Z" fill="var(--home-white)" />
        <path d="m527 244 18 2v181l-18 10Z" fill={`url(#${id}-hachura)`} />
        <path d="m338 369 189 12v56l-189-14Z" fill="var(--home-lavender)" />
        <path
          d="M84 172 338 146v277L84 442Zm254 58 189 14v193l-189-14Z"
          fill={`url(#${id}-papel)`}
        />
        <path
          d="m84 179 254-28v13L84 191Zm254 55 189 14v10l-189-13Z"
          fill="var(--home-navy)"
          opacity=".07"
        />
        <path d="m74 164 264-28 12 12-276 31Z" fill="var(--home-navy)" data-scene-piece />
        <path d="m338 222 212 14 7 12-219-14Z" fill="var(--home-lavender-end)" data-scene-piece />
        <g className={styles.outline}>
          <path
            data-scene-ink
            pathLength="1"
            strokeDasharray="1"
            d="M84 180v262l254-19V150M338 237l189 12v188l-189-14M84 327l254-21M339 369l188 12M70 448l268-20 201 15"
          />
          <path
            d="m95 446 4 11m47-15 4 11m47-15 4 11m47-15 4 11m47-15 4 11m63-22-3 11m51-8-3 11m51-8-3 11m51-8-3 11"
            opacity=".18"
          />
        </g>
        <g data-scene-piece>
          <text x="107" y="203" className={styles.sign}>
            ESCOLA
          </text>
          <text x="109" y="218" className={styles.signSmall}>
            NOTA A · CADA HISTÓRIA IMPORTA
          </text>
          <path d="m286 185 12-1m-6-6v12" className={styles.accentLine} />
        </g>

        <g className={styles.room} data-active={ativo === 0} data-campus-room>
          <path className={styles.roomFill} d="m107 235 207-17v81l-207 17Z" />
          <path d="m107 235 207-17v81l-207 17Zm0 67 207-17" className={styles.outline} />
          <path d="m185 240 87-7v38l-87 7Z" fill="var(--home-navy)" />
          <path
            key={`quadro-${gesto}`}
            className={styles.chalk}
            data-on={ativo === 0}
            pathLength="1"
            d="m196 252 26-2m-26 10 41-3m6-6 8 7 12-16"
          />
          <g className={styles.furniture}>
            <path d="m121 287 40-3m-32 3v13m25-15v13m50-15 41-3m-33 3v12m25-13v12" />
            <circle cx="140" cy="267" r="6" fill="var(--home-lavender-end)" />
            <path d="m129 280c1-13 20-15 23-2" />
            <g key={`mao-${gesto}`} className={styles.studentArm} data-on={ativo === 0}>
              <path d="m146 275 9 7 6-6m-1-1 2-2" />
            </g>
            <circle cx="222" cy="268" r="5.5" fill="var(--home-lavender-end)" />
            <path d="m212 280c0-12 20-13 20-1m-7-4-9 8m-7 2 14-1-1 3-13 1M113 295q-1-7 6-8t7 7v11l-12 1Zm3-6q2-7 6-1m-6 8 8-1" />
            <path d="m169 285 9-1v12l-9 1Zm0 3 9-1" fill="var(--home-lavender)" />
          </g>
          <circle cx="300" cy="286" r="8" className={styles.dot} />
          <text x="300" y="289" textAnchor="middle" className={styles.number}>
            01
          </text>
        </g>

        <g className={styles.room} data-active={ativo === 1} data-campus-room>
          <path className={styles.roomFill} d="m359 260 148 11v88l-148-10Z" />
          <path d="m359 260 148 11v88l-148-10Zm0 75 148 11" className={styles.outline} />
          <g className={styles.furniture}>
            <path d="m371 315 111 7m-99-5v23m86-18v23M482 284l15 1v25l-15-1ZM486 289l7 1m-7 5 7 1m-7 5 5 1" />
            <path
              d="m411 307 22 1-2 9-23-1Zm-31 3 18 1v4l-18-1Zm2-4 14 1v3l-14-1Z"
              fill="var(--home-lavender)"
            />
            <circle cx="452" cy="301" r="6" fill="var(--home-lavender-end)" />
            <path d="m442 316c-1-12 18-14 19 1" />
            <g key={`professor-${gesto}`} className={styles.teacherHand} data-on={ativo === 1}>
              <path d="m448 309-10 8-5-1m2-3-3 6" />
            </g>
            <path d="m462 280 11 1v10l-11-1Zm2 3 6 1m-21-6 7 1m-7 4 5 1" />
            <path
              key={`caneta-${gesto}`}
              className={styles.ink}
              data-on={ativo === 1}
              pathLength="1"
              d="m413 310 13 1m-11 3 10 1"
            />
          </g>
          <circle cx="492" cy="343" r="8" className={styles.dot} />
          <text x="492" y="346" textAnchor="middle" className={styles.number}>
            02
          </text>
        </g>

        <g className={styles.room} data-active={ativo === 2} data-campus-room>
          <path className={styles.roomFill} d="m107 350 124-10v69l-124 10Z" />
          <path d="m107 350 124-10v69l-124 10Z" className={styles.outline} />
          <g className={styles.furniture}>
            <path d="m116 392 101-8m-94 10v15m86-23v15M116 360l36-3v26l-36 3Zm12-1v25m13-26v25m-25-13 36-3" />
            <path d="m174 392 23-2 4 6-25 2Zm-14 8 14-1m-14 4 10-1" />
            <circle cx="209" cy="367" r="5" fill="var(--home-lavender-end)" />
            <path d="m199 382c0-12 18-13 19-2m-13-5-12 8" />
            <g key={`documento-${gesto}`} className={styles.filingPaper} data-on={ativo === 2}>
              <path d="m165 363 31-2 1 22-31 2Z" fill="var(--home-white)" />
              <path
                key={`registros-${gesto}`}
                className={styles.ink}
                data-on={ativo === 2}
                pathLength="1"
                d="m170 369 17-1m-17 6 14-1m-13 6 17-1"
              />
            </g>
          </g>
          <circle cx="216" cy="396" r="8" className={styles.dot} />
          <text x="216" y="399" textAnchor="middle" className={styles.number}>
            03
          </text>
        </g>

        <g data-scene-piece className={styles.patio} data-intro={entradaIniciada}>
          <g clipPath={`url(#${id}-entrada)`}>
            <path d="M263 339h52v88h-52Z" fill="var(--home-navy)" />
            <path d="M263 348 289 343v81l-26 2Z" fill="var(--professor-yellow-light)" />
            <path d="M289 342q13-1 26 12v68l-26 2Z" fill="var(--home-navy)" />
            <path d="m300 392 5-1" stroke="var(--home-lavender)" strokeWidth="1.2" />
            <g className={styles.doorLeaf}>
              <path d="M263 426v-68q13-15.5 26-16.5V424Z" fill="var(--home-navy)" />
              <path d="M289 343v81m-15-31 5-1" stroke="var(--home-lavender)" strokeWidth="1.2" />
            </g>
          </g>
          <path d="m252 432 76-7m-88 15 101-9" className={styles.outline} />
          <path
            d="m375 397 79 4m-67-1-1 23m55-21-1 22m-62-38 74 4m-72-3v10m69-6v10"
            className={styles.bench}
          />
          <path
            ref={caminhoPatio}
            d="m356 455 28 4-15 8-28-4Zm-30 15 28 4-15 8-28-4Zm-30 15 28 4-15 8-28-4Z"
            fill="var(--home-lavender)"
          />
          <path
            className={styles.doorLight}
            d="m273 425 16-1 66 43-43 14Z"
            fill={`url(#${id}-luz)`}
          />
          <AlunoPatio cor="azul" />
          <AlunoPatio cor="lavanda" />
        </g>
        <g data-scene-piece>
          <path
            d="M52 381c-30 7-39-18-23-36-15-24 0-48 21-43 21-31 54-9 46 15 22 18 6 49-13 45-2 21-18 28-31 19Z"
            fill="var(--home-lavender)"
          />
          <path d="m60 336 3 101m-2-64-16-13m17 33 17-19" className={styles.outline} />
          <path
            d="m47 438 30-3m429 11 22 1m-11-1 1-25m-2 12-8-8m10 3 7-10"
            className={styles.outline}
          />
        </g>
        <path
          data-scene-ink
          pathLength="1"
          strokeDasharray="1"
          d="M392 177c37-30 79-9 75 31m-8-8 8 9 5-12"
          className={styles.sketch}
        />
        <text x="360" y="151" className={styles.note}>
          Gente que faz acontecer.
        </text>
      </svg>

      <div
        className={styles.hotspots}
        role="group"
        aria-label="Explore os ambientes da escola ilustrada"
      >
        {ESPACOS.map((espaco, index) => (
          <button
            key={espaco.nome}
            type="button"
            className={styles.hotspot}
            data-room={index}
            aria-label={`Explorar ${espaco.nome}`}
            aria-pressed={ativo === index}
            aria-describedby="escola-sala-legenda"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') explorar(index);
            }}
            onFocus={() => explorar(index)}
            onClick={() => explorar(index)}
          >
            <span>{espaco.nome}</span>
          </button>
        ))}
      </div>
      <div className={styles.caption} id="escola-sala-legenda" aria-live="polite">
        <span className={styles.captionTitle}>
          <span aria-hidden="true">0{ativo + 1}</span> {ESPACOS[ativo]!.nome}
        </span>
        <p>{ESPACOS[ativo]!.frase}</p>
        <span className={styles.hint}>Selecione uma sala para explorar.</span>
      </div>
    </div>
  );
}
