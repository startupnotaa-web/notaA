'use client';

import { useId, useState } from 'react';
import styles from './fachada-escola.module.css';

const ESPACOS = [
  { nome: 'Sala de aula', frase: 'Cada turma tem seu lugar. Cada aluno, sua história.' },
  { nome: 'Sala dos professores', frase: 'O olhar de quem ensina também constrói caminhos.' },
  { nome: 'Secretaria', frase: 'Pessoas, períodos e registros que se encontram.' },
] as const;

export function FachadaEscola() {
  const [ativo, setAtivo] = useState(0);
  const [gesto, setGesto] = useState(0);
  const id = useId().replace(/:/g, '');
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
        </defs>
        <path
          d="M39 432c16-39 111-56 204-44s214-18 287 24 23 75-95 79-200-8-290-3S15 472 39 432Z"
          fill="var(--home-blue-tint)"
          data-scene-piece
        />
        <path d="m71 424 262-21 213 22-45 28-261 18-186-25Z" fill="var(--home-white)" />
        <path d="m91 181 17 12v230l-17 9Z" fill={`url(#${id}-hachura)`} />
        <path d="M84 172 338 146v277L84 442Z" fill="var(--home-white)" />
        <path d="m84 327 254-21v117L84 442Z" fill="var(--home-violet-tint)" />
        <path d="m338 230 207 16v181l-207-4Z" fill="var(--home-white)" />
        <path d="m527 244 18 2v181l-18 10Z" fill={`url(#${id}-hachura)`} />
        <path d="m338 369 189 12v56l-189-14Z" fill="var(--home-lavender)" />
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
            <path d="m129 280c1-13 20-15 23-2m-5-4 10 7" />
            <circle cx="222" cy="281" r="5" fill="var(--home-lavender-end)" />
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
            <path d="m411 307 22 1-2 9-23-1Zm-29 5 12 1m-10-6 12 1" fill="var(--home-lavender)" />
            <circle cx="452" cy="301" r="6" fill="var(--home-lavender-end)" />
            <path d="m442 316c-1-12 18-14 19 1m-13-8-10 8" />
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
            <path d="m165 363 31-2 1 22-31 2Z" fill="var(--home-white)" />
            <path
              key={`registros-${gesto}`}
              className={styles.ink}
              data-on={ativo === 2}
              pathLength="1"
              d="m170 369 17-1m-17 6 14-1m-13 6 17-1"
            />
          </g>
          <circle cx="216" cy="396" r="8" className={styles.dot} />
          <text x="216" y="399" textAnchor="middle" className={styles.number}>
            03
          </text>
        </g>

        <g data-scene-piece>
          <path d="m263 426v-68q26-31 52-4v68Z" fill="var(--home-navy)" />
          <path
            d="m289 346v77m-15-30 5-1m21-1 5-1"
            stroke="var(--home-lavender)"
            strokeWidth="1.2"
          />
          <path d="m252 432 76-7m-88 15 101-9" className={styles.outline} />
          <path
            d="m375 397 79 4m-67-1-1 23m55-21-1 22m-62-38 74 4m-72-3v10m69-6v10"
            className={styles.bench}
          />
          <path
            d="m356 455 28 4-15 8-28-4Zm-30 15 28 4-15 8-28-4Zm-30 15 28 4-15 8-28-4Z"
            fill="var(--home-lavender)"
          />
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
          />
        ))}
      </div>
      <div className={styles.caption} id="escola-sala-legenda" aria-live="polite">
        <span className={styles.captionTitle}>
          <span aria-hidden="true">0{ativo + 1}</span> {ESPACOS[ativo]!.nome}
        </span>
        <p>{ESPACOS[ativo]!.frase}</p>
        <span className={styles.hint}>Explore as salas com o cursor ou toque.</span>
      </div>
    </div>
  );
}
