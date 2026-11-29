'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import styles from './home.module.css';

export function FaqEstavel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const lista = ref.current;
    if (!lista) return;
    let encerrado = false;
    let frame = 0;
    const perguntas = Array.from(lista.querySelectorAll('summary'));
    const respostas = Array.from(lista.querySelectorAll('details > p'));

    const medir = () => {
      frame = 0;
      if (encerrado || !lista.clientWidth) return;
      let maiorResposta = 0;
      // Measure closed answers separately, without opening or animating the live accordion.
      for (const resposta of respostas) {
        const medida = resposta.cloneNode(true) as HTMLElement;
        const estilo = getComputedStyle(resposta);
        for (const propriedade of [
          'font-family', 'font-size', 'font-weight', 'font-style', 'line-height',
          'letter-spacing', 'word-spacing', 'padding', 'box-sizing', 'overflow-wrap',
        ]) medida.style.setProperty(propriedade, estilo.getPropertyValue(propriedade));
        Object.assign(medida.style, {
          position: 'fixed', top: '0', left: '-10000px', visibility: 'hidden',
          width: `${lista.clientWidth}px`, height: 'auto', margin: '0', display: 'block',
        });
        medida.setAttribute('aria-hidden', 'true');
        medida.querySelectorAll('a').forEach((link) => { link.tabIndex = -1; });
        document.body.appendChild(medida);
        maiorResposta = Math.max(maiorResposta, medida.getBoundingClientRect().height);
        medida.remove();
      }
      const titulos = perguntas.reduce((altura, pergunta) => altura + pergunta.getBoundingClientRect().height, 0);
      const espacos = (parseFloat(getComputedStyle(lista).rowGap) || 0) * Math.max(0, perguntas.length - 1);
      lista.style.setProperty('--faq-reserved-height', `${Math.ceil(titulos + espacos + maiorResposta + 2)}px`);
    };
    const agendar = () => { if (!frame && !encerrado) frame = requestAnimationFrame(medir); };
    const tamanho = new ResizeObserver(agendar);
    tamanho.observe(lista);
    perguntas.forEach((pergunta) => tamanho.observe(pergunta));
    const secao = lista.closest('section');
    const visibilidade = new IntersectionObserver(([entrada]) => {
      if (secao) secao.dataset.faqVisible = String(Boolean(entrada?.isIntersecting));
    });
    if (secao) visibilidade.observe(secao);
    medir();
    void document.fonts.ready.then(agendar);
    return () => {
      encerrado = true;
      cancelAnimationFrame(frame);
      tamanho.disconnect();
      visibilidade.disconnect();
      if (secao) delete secao.dataset.faqVisible;
      lista.style.removeProperty('--faq-reserved-height');
    };
  }, []);

  return <div ref={ref} className={styles.faqList}>{children}</div>;
}
