'use client';

import { useEffect } from 'react';

interface OpcoesLenis {
  lerp: number;
  autoRaf: boolean;
}

declare global {
  interface Window {
    Lenis?: new (opcoes: OpcoesLenis) => { destroy: () => void };
  }
}

export function RolagemLenis() {
  useEffect(() => {
    const rolagemAnimada = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let instanciado: { destroy: () => void } | undefined;
    const script = document.createElement('script');

    const iniciar = () => {
      if (!rolagemAnimada.matches) {
        instanciado?.destroy();
        instanciado = undefined;
      } else if (window.Lenis) {
        instanciado ??= new window.Lenis({ lerp: 0.2, autoRaf: true });
      } else if (!script.isConnected) {
        document.head.appendChild(script);
      }
    };
    script.src = '/vendor/lenis.min.js';
    script.async = true;
    script.addEventListener('load', iniciar, { once: true });
    rolagemAnimada.addEventListener('change', iniciar);
    iniciar();

    return () => {
      rolagemAnimada.removeEventListener('change', iniciar);
      script.removeEventListener('load', iniciar);
      instanciado?.destroy();
      script.remove();
    };
  }, []);

  return null;
}
