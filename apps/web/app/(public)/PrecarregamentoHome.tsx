'use client';

import { useEffect, useRef, useState } from 'react';
import { ArteAberturaHome } from './ArteAberturaHome';
import styles from './home.module.css';

export function PrecarregamentoHome() {
  const tela = useRef<HTMLDivElement>(null);
  const [etapa, setEtapa] = useState<'carregando' | 'saindo' | 'encerrado'>('carregando');

  useEffect(() => {
    const home = tela.current?.parentElement;
    const capa = home?.querySelector('[data-capa-abertura]');
    const mobile = window.matchMedia('(max-width: 1023px)');
    if (!mobile.matches || !capa) {
      setEtapa('encerrado');
      return;
    }

    let cancelado = false;
    let liberado = false;
    let paginaCarregada = false;
    let fimDaSaida: number | undefined;
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    const liberar = () => {
      if (cancelado || liberado) return;
      liberado = true;
      observador.disconnect();
      window.clearTimeout(limite);
      if (!mobile.matches || movimentoReduzido.matches) {
        setEtapa('encerrado');
      } else {
        setEtapa('saindo');
        fimDaSaida = window.setTimeout(() => setEtapa('encerrado'), 350);
      }
    };
    const verificar = () => {
      if (!mobile.matches || (paginaCarregada && capa.hasAttribute('data-capa-resolvida'))) liberar();
    };
    const aposCarregar = async () => {
      await document.fonts.ready;
      paginaCarregada = true;
      verificar();
    };

    const observador = new MutationObserver(verificar);
    observador.observe(capa, { attributes: true, attributeFilter: ['data-capa-resolvida'] });
    const limite = window.setTimeout(liberar, 12000);
    mobile.addEventListener('change', verificar);
    if (document.readyState === 'complete') void aposCarregar();
    else window.addEventListener('load', aposCarregar, { once: true });

    return () => {
      cancelado = true;
      observador.disconnect();
      window.clearTimeout(limite);
      window.clearTimeout(fimDaSaida);
      mobile.removeEventListener('change', verificar);
      window.removeEventListener('load', aposCarregar);
    };
  }, []);

  if (etapa === 'encerrado') return null;

  return (
    <div
      ref={tela}
      className={styles.mobilePreload}
      data-etapa={etapa}
      role={etapa === 'carregando' ? 'status' : undefined}
      onAnimationEnd={(evento) => {
        if (etapa === 'saindo' && evento.target === evento.currentTarget) setEtapa('encerrado');
      }}
    >
      <ArteAberturaHome exibirFita={false} />
      {etapa === 'carregando' && <span className="sr-only">Carregando Nota A…</span>}
    </div>
  );
}
