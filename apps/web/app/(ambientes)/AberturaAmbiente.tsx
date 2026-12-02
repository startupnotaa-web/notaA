'use client';

import { useEffect, useRef, useState } from 'react';
import { NotaASimbolo } from '@notaa/ui';
import styles from './abertura-ambiente.module.css';

type Ambiente = 'aluno' | 'professor' | 'escola' | 'faculdade';

function TransicaoAmbiente({ ambiente }: { ambiente: Ambiente }) {
  switch (ambiente) {
    case 'aluno':
      return (
        <>
          <rect className={styles.studentPaper} width="1000" height="1000" />
          <path
            className={styles.studentRibbon}
            pathLength="1"
            d="M-150 905C70 1012 231 658 173 469C117 287 366 234 471 340C572 441 470 598 354 531C236 463 415 315 563 410C735 521 774 583 866 365C922 231 909 98 1140 48"
          />
        </>
      );
    case 'professor':
      return (
        <>
          <rect className={styles.teacherBacking} width="1000" height="1000" />
          <g className={styles.teacherSheet}>
            <path d="M-40-40H1040V735L827 1040H-40Z" />
            <path className={styles.teacherFold} d="M1040 735 827 1040 796 755Z" />
            <path
              className={styles.teacherLines}
              d="M96 160h800M96 262h800M96 364h800M96 466h800M96 568h800M96 670h800M172 90v819"
            />
          </g>
        </>
      );
    case 'escola':
      return (
        <g className={styles.schoolSheets}>
          {[0, 333, 666].map((x) => (
            <g className={styles.schoolSheet} key={x}>
              <g transform={`translate(${x})`}>
                <path d="M0-18h335v1036H0z" />
                <path
                  className={styles.schoolGrid}
                  d="M18 160h299M18 256h299M18 352h299M18 448h299M18 544h299M18 640h299M18 736h299M18 832h299M18 928h299M68 118v820M182 118v820"
                />
                <path className={styles.schoolTab} d="M18 91h113v17H18z" />
              </g>
            </g>
          ))}
        </g>
      );
    case 'faculdade':
      return (
        <>
          <g className={styles.facultyLeft}>
            <path d="M-40-40H543C464 179 543 282 520 492C500 718 527 868 514 1040H-40Z" />
            <path
              className={styles.facultyFold}
              d="M514-40h29C464 179 543 282 520 492C500 718 527 868 514 1040h-37C490 854 458 721 482 491C503 279 438 184 514-40Z"
            />
          </g>
          <g className={styles.facultyRight}>
            <path d="M466-40H1040V1040H456C499 862 460 729 479 479C496 257 460 142 466-40Z" />
            <path
              className={styles.facultyFold}
              d="M466-40h27C489 142 525 258 507 480C488 730 527 862 487 1040h-31C499 862 460 729 479 479C496 257 460 142 466-40Z"
            />
          </g>
        </>
      );
  }
}

export function AberturaAmbiente({ ambiente }: { ambiente: Ambiente }) {
  const abertura = useRef<HTMLDivElement>(null);
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    const hero = abertura.current?.parentElement?.querySelector('main > section');
    if (!hero) return;

    let encerrada = false;
    let assetsProntos = false;
    const concluir = () => {
      if (encerrada) return;
      limpar();
      setPronta(true);
    };
    const conferir = () => {
      if (assetsProntos && !hero.querySelector('[data-abertura-pendente]')) concluir();
    };
    const observer = new MutationObserver(conferir);
    observer.observe(hero, {
      attributes: true,
      attributeFilter: ['data-abertura-pendente'],
      childList: true,
      subtree: true,
    });
    const limite = window.setTimeout(concluir, 5500);
    const limpar = () => {
      encerrada = true;
      observer.disconnect();
      window.clearTimeout(limite);
    };

    const imagens = Array.from(
      hero.querySelectorAll<HTMLImageElement>('img:not([loading="lazy"])'),
    );
    void Promise.allSettled([
      document.fonts?.ready,
      ...imagens.map((imagem) => imagem.decode()),
    ]).then(() => {
      assetsProntos = true;
      conferir();
    });
    return limpar;
  }, []);

  return (
    <div
      ref={abertura}
      className={styles.opening}
      data-abertura-ambiente={ambiente}
      data-abertura-pronta={pronta}
      aria-hidden="true"
    >
      <svg className={styles.scene} viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <TransicaoAmbiente ambiente={ambiente} />
      </svg>
      <div className={styles.cover}>
        <div className={styles.seal}>
          <NotaASimbolo />
        </div>
      </div>
    </div>
  );
}
