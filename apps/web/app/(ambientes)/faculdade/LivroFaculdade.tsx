'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Book } from '@openpageflip/core';
import '@openpageflip/core/styles.css';
import { AcabamentoCaderno, ArtePagina } from './ArteCadernoFaculdade';
import { IDEIAS } from './livro-conteudo';
import styles from './hero-faculdade.module.css';

export function LivroFaculdade() {
  const papelId = useId();
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Book | null>(null);
  const currentPage = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [page, setPage] = useState(0);
  const [modo, setModo] = useState<'carregando' | 'interativo' | 'estatico'>('carregando');
  const ready = modo === 'interativo';
  const [busy, setBusy] = useState(false);
  const [hasTurned, setHasTurned] = useState(false);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let disposed = false;
    let instance: Book | undefined;
    import('@openpageflip/core')
      .then(({ createBook }) => {
        if (disposed) return;
        instance = createBook(container, {
          width: 231,
          height: 246,
          size: 'stretch',
          minWidth: 55,
          maxWidth: 800,
          layout: 'spread',
          autoSize: false,
          cover: false,
          startPage: currentPage.current * 2,
          flipDuration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 900,
          shadows: false,
          click: 'anywhere',
          drag: false,
          swipe: false,
          hover: true,
        });
        instance.on('flip', ({ page: leaf }) => {
          if (disposed) return;
          const opening = Math.floor(leaf / 2);
          if (opening === currentPage.current) return;
          currentPage.current = opening;
          setPage(opening);
          setHasTurned(true);
        });
        instance.on('changeState', ({ state }) => {
          if (!disposed) setBusy(state === 'flipping' || state === 'user_fold');
        });
        engine.current = instance;
        setModo('interativo');
      })
      .catch(() => {
        if (!disposed) setModo('estatico');
      });
    return () => {
      disposed = true;
      engine.current = null;
      instance?.destroy();
    };
  }, []);

  function move(direction: -1 | 1) {
    const next = currentPage.current + direction;
    const book = engine.current;
    if (busy || book?.state === 'flipping' || next < 0 || next >= IDEIAS.length) return;
    if (book) {
      void (direction === 1 ? book.flipNext('top') : book.flipPrev('top'));
    } else {
      currentPage.current = next;
      setPage(next);
      setHasTurned(true);
    }
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    touchStart.current = { x: event.clientX, y: event.clientY };
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 36 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    if (!event.repeat) move(event.key === 'ArrowRight' ? 1 : -1);
  }

  const ideia = IDEIAS[page]!;
  const atEnd = page === IDEIAS.length - 1;
  return (
    <div
      className={styles.visual}
      data-ready={ready}
      data-abertura-pendente={modo === 'carregando' ? '' : undefined}
      data-turning={busy}
      data-at-end={atEnd}
      role="group"
      aria-label="Caderno de possibilidades"
      aria-describedby={`${papelId}-instrucoes`}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      tabIndex={0}
      onKeyDown={handleKeys}
    >
      <p className={styles.handwritten} data-fac-annotation>
        A graduação é só o começo.
      </p>
      <div className={styles.bookStage} data-fac-graphic aria-hidden="true">
        <svg className={styles.illustration} viewBox="0 0 620 400">
          <AcabamentoCaderno papelId={papelId} />
          <path
            className={styles.route}
            d="M43 176C17 131 39 88 87 83s113 43 80 58c-25 12-47-26-24-47 34-30 90-18 115-3"
          />
          <path
            className={styles.annotationArrow}
            data-fac-ink
            pathLength="1"
            strokeDasharray="1"
            d="M489 10c36 2 59 10 67 28m-14-4 14 4-5-14"
          />
          <g transform="translate(0 -135) rotate(-6)">
            <path
              className={styles.cover}
              d="M58 263C157 232 246 243 310 282c64-39 153-50 252-19v221c-99-29-188-16-252 17-64-33-153-46-252-17Z"
            />
            <path
              className={styles.pageStack}
              d="M68 252C160 225 251 235 310 274c59-39 150-49 242-22v218c-98-22-183-12-242 22-59-34-144-44-242-22Z"
            />
            <path
              className={styles.stackLines}
              d="M74 459c88-21 173-9 236 24 63-33 148-45 236-24M74 464c88-21 173-9 236 24 63-33 148-45 236-24"
            />
            <g key={page} className={styles.ribbon} data-play={hasTurned && !busy}>
              <path d="M298 477h24l1 40-13-10-15 10Z" />
              <path d="M301 487l-1 23" />
            </g>
            <g className={styles.fallback}>
              <g transform="translate(79 237)">
                <ArtePagina abertura={page} lado="esquerda" papelId={papelId} />
              </g>
              <g transform="translate(310 237)">
                <ArtePagina abertura={page} lado="direita" papelId={papelId} />
              </g>
            </g>
          </g>
        </svg>
        <div
          className={styles.flipBook}
          onPointerDown={startSwipe}
          onPointerUp={finishSwipe}
          onPointerCancel={() => {
            touchStart.current = null;
          }}
        >
          <div ref={host} className={styles.engineRoot}>
            {IDEIAS.flatMap(({ nome }, index) =>
              (['esquerda', 'direita'] as const).map((lado) => (
                <div key={`${nome}-${lado}`} className={styles.flipPage}>
                  <svg viewBox="0 0 231 246" className={styles.pageArt}>
                    <ArtePagina abertura={index} lado={lado} papelId={papelId} />
                  </svg>
                </div>
              )),
            )}
          </div>
          <svg className={styles.pageOverlay} viewBox="0 0 462 246">
            <path className={styles.foldPrevious} d="M0 0q17-4 36-7C21-3 14 2 10 17Z" />
            <path className={styles.foldNext} d="M462 0q-17-4-36-7c15 4 22 9 26 24Z" />
            {!busy && (
              <g key={page} transform="translate(259 160)" data-draw={hasTurned}>
                <path d="M0 0l102-5" pathLength="1" className={styles.pencilLine} />
                <g className={styles.drawingPencil}>
                  <path d="m0 0 5-13 24-18 6 8-25 19Z" fill="var(--faculty-ink)" />
                  <path d="m0 0 5-13 5 9Z" fill="var(--home-lavender)" />
                  <path d="m0 0 2-6 3 4Z" fill="var(--home-navy)" />
                  <path d="m9-10 20-16" stroke="var(--home-white)" strokeOpacity=".45" />
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>
      <p id={`${papelId}-instrucoes`} className="sr-only">
        Use as setas esquerda e direita para folhear.
      </p>
      <div className={styles.bookControls}>
        <button type="button" aria-disabled={busy || page === 0} onClick={() => move(-1)}>
          <ArrowLeft size={17} aria-hidden="true" /> Anterior
        </button>
        <span aria-hidden="true">{page + 1} de {IDEIAS.length}</span>
        <button type="button" aria-disabled={busy || atEnd} onClick={() => move(1)}>
          Próxima <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <p aria-live="polite" aria-atomic="true" className={styles.bookStatus}>
        {page + 1} de {IDEIAS.length}. E se {ideia.linhas.join(' ')}
      </p>
    </div>
  );
}
