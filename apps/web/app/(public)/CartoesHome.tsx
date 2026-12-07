'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './home.module.css';

export function CartoesHome({ children }: { children: ReactNode[] }) {
  const lista = useRef<HTMLUListElement>(null);
  const [ponteiro, setPonteiro] = useState<number | null>(null);
  const [foco, setFoco] = useState<number | null>(null);
  const ativo = foco ?? ponteiro;

  useEffect(() => {
    const elemento = lista.current;
    if (!elemento || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.setAttribute('data-entered', 'true');
          observador.unobserve(entrada.target);
        }
      },
      { threshold: 0.15 },
    );
    const cartoes = [...elemento.children];
    cartoes.forEach((cartao) => observador.observe(cartao));
    return () => {
      observador.disconnect();
      cartoes.forEach((cartao) => cartao.removeAttribute('data-entered'));
    };
  }, []);

  return (
    <ul
      ref={lista}
      className={styles.guideCards}
      data-active-index={ativo ?? undefined}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || !window.matchMedia('(min-width: 961px)').matches)
          return;
        const { left, width } = event.currentTarget.getBoundingClientRect();
        const index = Math.floor((event.clientX - left) / (width / children.length));
        if (index >= 0 && index < children.length) setPonteiro(index);
      }}
      onPointerLeave={() => setPonteiro(null)}
    >
      {children.map((cartao, index) => (
        <li
          key={index}
          data-active={index === ativo}
          onFocus={(event) => {
            if (event.target.matches(':focus-visible')) setFoco(index);
          }}
          onBlur={() => setFoco(null)}
        >
          {cartao}
        </li>
      ))}
    </ul>
  );
}
