'use client';

import { useEffect } from 'react';

export function EntradasHome() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.setAttribute('data-home-entrou', '');
        observador.unobserve(entrada.target);
      }
    }, { threshold: 0.14 });

    const elementos = document.querySelectorAll('[data-pencil-page] [data-home-entrada]');
    elementos.forEach((elemento) => observador.observe(elemento));
    return () => {
      observador.disconnect();
      elementos.forEach((elemento) => elemento.removeAttribute('data-home-entrou'));
    };
  }, []);

  return null;
}
