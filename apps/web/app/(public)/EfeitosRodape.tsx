'use client';

import { useEffect } from 'react';

export function EfeitosRodape() {
  useEffect(() => {
    const rodape = document.querySelector<HTMLElement>('[data-notaa-footer]');
    if (!rodape) return;
    const fundo = rodape.closest<HTMLElement>('[data-notaa-footer-shell]');
    const observador = new IntersectionObserver(([entrada]) => {
      const visivel = Boolean(entrada?.isIntersecting);
      rodape.dataset.footerVisible = String(visivel);
      if (fundo) fundo.dataset.footerVisible = String(visivel);
      if (visivel) rodape.dataset.footerEntered = 'true';
    }, { threshold: 0.05 });
    observador.observe(rodape);
    return () => {
      observador.disconnect();
      delete rodape.dataset.footerVisible;
      delete rodape.dataset.footerEntered;
      if (fundo) delete fundo.dataset.footerVisible;
    };
  }, []);
  return null;
}
