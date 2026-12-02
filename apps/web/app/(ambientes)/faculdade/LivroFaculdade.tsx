'use client';

import { useEffect, useRef, useState } from 'react';
import type { Book } from '@openpageflip/core';
import '@openpageflip/core/styles.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IDEIAS } from './livro-conteudo';
import styles from './hero-faculdade.module.css';

type Props = {
  page: number;
  onPageChange: (page: number) => void;
  onReady: (ready: boolean) => void;
};

/** The library owns only this DOM island; GSAP never transforms its pages. */
export function LivroFaculdade({ page, onPageChange, onReady }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Book | null>(null);
  const callbacks = useRef({ page, onPageChange, onReady });
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    callbacks.current = { page, onPageChange, onReady };
  }, [page, onPageChange, onReady]);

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
          minWidth: 70,
          maxWidth: 800,
          layout: 'spread',
          autoSize: false,
          cover: false,
          startPage: callbacks.current.page * 2,
          flipDuration: 1050,
          shadowOpacity: 0.24,
          click: 'off',
          drag: false,
          swipe: false,
          hover: false,
        });
        engine.current = instance;
        instance.on('flip', ({ page: current }) => {
          if (!disposed) callbacks.current.onPageChange(Math.floor(current / 2));
        });
        instance.on('changeState', ({ state }) => {
          if (disposed) return;
          const moving = state === 'flipping' || state === 'user_fold';
          setBusy(moving);
        });
        setReady(true);
        callbacks.current.onReady(true);
      })
      .catch(() => {
        // The original SVG and its idea controls remain usable if loading fails.
        if (!disposed) callbacks.current.onReady(false);
      });
    return () => {
      disposed = true;
      engine.current = null;
      instance?.destroy();
    };
  }, []);

  useEffect(() => {
    const book = engine.current;
    if (!book || !ready || book.page === page * 2 || book.state === 'flipping') return;
    void book.flipTo(page * 2, 'top');
  }, [page, ready]);

  const move = (direction: -1 | 1) => {
    if (busy) return;
    onPageChange(Math.min(IDEIAS.length - 1, Math.max(0, page + direction)));
  };
  return (
    <div
      className={styles.flipBook}
      data-ready={ready}
      data-turning={busy}
      role="group"
      aria-label={`Livro interativo. Ideia ${page + 1} de ${IDEIAS.length}.`}
    >
      <div ref={host} className={styles.engineRoot} aria-hidden="true">
        {IDEIAS.flatMap((ideia, index) => [
          <div key={`${ideia.nome}-left`} className={styles.flipPage}>
            <svg viewBox="0 0 231 246" className={styles.pageArt}>
              <path
                d="M0 0C82-20 176-10 231 31V246C165 208 84 200 0 219Z"
                fill="var(--home-white)"
              />
              <path d="M11 210c75-16 148-10 205 22" stroke="var(--line)" fill="none" />
              <text x="29" y="48" className={styles.pageLabel}>
                CADERNO DE POSSIBILIDADES
              </text>
              <text x="25" y="125" className={styles.question}>
                E se…?
              </text>
              <path
                d="M25 149c58 11 122 3 177-8"
                stroke="var(--faculty-ink)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <text
                x="29"
                y="183"
                className={styles.pageLabel}
              >{`0${index + 1} / ${ideia.nome.toUpperCase()}`}</text>
            </svg>
          </div>,
          <div key={`${ideia.nome}-right`} className={styles.flipPage}>
            <svg viewBox="0 0 231 246" className={styles.pageArt}>
              <path
                d="M0 31C55-10 149-20 231 0V219C147 200 66 208 0 246Z"
                fill="var(--home-white)"
              />
              <path d="M15 232c57-32 130-38 205-22" stroke="var(--line)" fill="none" />
              <text x="32" y="78" className={styles.answerText}>
                {ideia.linhas.map((line, i) => (
                  <tspan key={line} x="32" dy={i === 0 ? 0 : 34}>
                    {line}
                  </tspan>
                ))}
              </text>
              <path
                d="M40 175c39-23 99-25 143-16m-13-9 13 9-15 7"
                fill="none"
                stroke="var(--faculty-ink)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>,
        ])}
      </div>
      <div className={styles.pageClicks}>
        <button
          type="button"
          aria-label="Voltar uma página do livro"
          disabled={busy || page === 0}
          onClick={() => move(-1)}
        >
          <ArrowLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Virar a próxima página do livro"
          disabled={busy || page === IDEIAS.length - 1}
          onClick={() => move(1)}
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
