'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './home.module.css';

// Natural Earth 5.1.2, Admin 0 Countries (1:50m), projetado para este viewBox.
const BRASIL =
  'M91.9 45.4L93.7 47.1L95.0 48.3L95.9 48.8L97.6 48.6L98.6 48.0L100.1 47.2L101.1 47.5L101.2 48.8L102.3 48.5L103.3 47.5L104.4 46.2L105.8 45.4L107.0 45.2L108.1 44.3L109.3 43.8L110.7 43.2L111.7 41.4L111.9 40.4L113.3 39.9L114.4 39.4L116.0 38.7L116.6 37.2L115.1 36.6L112.7 36.4L111.9 35.9L112.1 34.8L111.2 32.4L110.6 31.0L110.6 29.9L110.6 28.9L110.3 27.6L108.2 25.9L107.5 25.1L106.4 23.5L107.5 23.4L108.5 24.1L110.4 24.1L111.3 24.7L112.0 25.7L114.0 25.7L115.0 25.8L116.6 25.6L118.3 26.9L119.5 28.1L120.9 27.5L121.1 25.6L122.0 24.9L123.0 24.2L125.2 24.4L127.6 23.7L129.5 23.1L130.8 22.0L131.9 21.5L133.1 21.4L134.1 20.2L135.2 19.5L136.0 18.7L136.0 17.3L135.2 16.4L136.4 16.5L137.6 16.3L138.8 16.0L139.7 16.5L140.5 17.3L140.3 18.6L140.2 19.8L139.6 20.8L140.7 21.5L142.3 22.1L142.3 23.5L143.1 25.0L143.5 26.0L142.8 27.0L141.5 28.2L141.7 29.5L140.8 31.8L140.5 34.2L140.7 35.4L141.2 37.1L142.2 37.7L142.3 38.8L142.2 40.0L142.8 40.9L143.3 41.8L144.1 42.4L144.9 43.2L145.9 44.3L147.7 44.8L148.5 45.5L149.8 45.0L151.0 44.9L151.0 43.8L151.9 43.1L153.0 42.9L153.9 43.3L154.7 42.3L156.0 41.9L157.5 41.9L158.7 40.4L159.7 40.0L160.8 39.6L161.6 40.3L162.8 40.6L163.8 40.3L165.0 40.3L167.1 40.6L168.6 40.9L169.3 39.9L168.6 38.6L167.7 37.8L168.4 37.1L168.8 36.1L170.6 36.8L173.1 36.5L174.5 35.7L175.7 35.4L176.7 36.4L177.7 36.5L178.5 37.3L179.8 38.2L180.8 38.6L181.9 38.8L183.2 38.0L184.1 37.4L185.1 37.6L186.3 37.9L187.3 37.4L188.1 38.0L189.3 38.3L190.6 38.2L191.4 37.4L192.4 36.6L193.0 35.6L193.8 33.4L194.5 32.1L195.1 30.7L195.8 29.8L197.0 27.7L197.5 26.8L198.4 25.7L199.2 24.9L200.1 23.5L201.7 23.5L202.5 24.5L203.5 27.6L203.7 30.4L204.1 31.9L205.3 35.0L205.5 36.2L206.3 38.2L207.0 39.7L207.9 41.0L209.0 41.2L210.7 41.7L212.0 43.9L211.8 45.0L211.6 46.1L210.6 46.9L209.0 48.2L207.8 49.6L207.0 51.2L205.8 52.7L204.7 53.1L203.3 54.5L202.1 54.9L201.2 57.1L200.5 58.0L199.1 59.8L199.0 61.7L198.3 62.4L197.4 63.9L195.4 64.2L193.1 65.3L194.8 65.6L197.4 65.8L199.5 64.4L201.9 63.2L203.8 61.8L204.8 61.1L204.6 62.4L205.3 63.8L205.6 65.1L206.3 66.3L206.6 67.5L208.3 69.0L209.3 68.3L210.3 67.8L211.8 67.9L213.1 68.3L214.0 67.9L216.0 66.9L215.4 68.6L214.9 70.2L214.3 72.6L213.7 73.6L214.9 72.5L215.3 71.4L216.7 68.2L218.2 67.6L220.2 65.1L221.5 65.7L222.8 65.1L221.9 64.4L222.4 63.2L223.1 61.9L223.4 60.8L224.3 60.1L225.5 59.9L226.6 59.1L227.7 59.5L229.0 59.7L229.5 58.9L230.9 59.2L232.1 59.8L233.6 60.0L234.8 61.0L235.7 61.5L237.1 61.9L238.4 62.4L239.6 62.9L240.9 63.4L241.9 64.1L243.2 64.2L243.9 65.7L244.1 66.8L245.2 65.3L246.3 65.3L247.7 66.5L248.4 67.3L249.6 68.5L249.4 69.7L248.5 70.6L248.8 71.6L249.4 70.5L250.4 70.1L250.8 71.5L249.8 71.8L249.3 73.0L249.0 74.4L248.4 77.2L250.4 75.7L250.8 74.2L251.3 72.7L252.2 72.3L252.7 73.2L251.9 74.4L253.4 73.5L254.5 73.2L255.4 72.6L257.4 72.5L257.9 71.6L259.0 71.7L261.0 72.2L262.9 73.1L265.9 74.6L267.6 74.7L269.6 74.7L271.3 75.5L272.5 75.7L275.6 75.2L278.4 74.6L280.1 74.8L282.0 75.1L283.4 76.0L284.5 76.5L286.3 77.6L288.7 79.0L289.6 79.8L291.1 80.9L292.5 81.4L293.3 82.5L295.6 85.0L297.3 86.4L298.5 87.7L300.8 88.6L301.7 90.1L303.3 90.2L304.8 91.1L305.9 91.4L307.3 91.3L308.9 91.4L310.2 91.1L313.2 91.6L314.3 92.5L315.4 94.8L316.1 97.4L316.4 99.3L317.2 100.8L317.6 103.7L318.0 105.3L318.5 107.4L318.1 109.1L318.0 110.3L318.3 111.6L317.9 113.2L317.3 115.5L316.0 119.3L314.7 121.5L312.9 123.8L311.7 124.9L310.8 126.0L309.6 127.7L308.5 128.7L307.2 130.6L305.5 131.4L304.6 132.0L303.4 133.1L302.3 134.8L301.7 135.8L300.7 137.1L300.7 136.0L299.9 137.3L299.7 139.2L298.1 142.4L296.2 145.1L294.2 147.8L293.1 148.7L292.2 147.2L291.3 146.4L290.3 147.4L290.0 149.2L289.1 150.9L288.4 152.5L288.9 153.4L288.5 154.5L288.6 156.2L288.4 161.0L288.7 163.1L288.9 165.4L289.2 167.6L289.6 169.7L289.1 172.2L288.4 174.5L288.0 176.4L287.7 178.4L287.4 179.4L287.3 180.4L287.6 182.8L286.9 184.3L285.9 184.8L284.2 187.2L283.6 190.0L283.6 191.5L283.9 194.7L283.7 196.0L282.9 197.4L281.8 198.1L280.8 199.7L280.3 201.4L279.5 203.0L279.0 204.1L277.6 205.6L276.6 206.1L275.9 207.4L275.0 208.9L274.4 210.9L274.8 213.9L273.8 215.1L270.6 216.3L267.8 218.7L267.7 219.9L267.3 221.4L263.5 221.3L261.8 221.6L260.5 221.4L260.1 220.1L259.0 219.9L259.2 221.3L258.0 221.8L256.8 222.1L255.4 222.3L254.2 222.5L255.8 221.8L254.5 221.1L253.2 221.4L250.9 221.8L249.0 222.2L248.7 223.3L246.8 224.6L244.9 226.0L243.5 226.8L242.7 227.6L241.7 227.3L240.5 227.3L234.9 229.9L233.3 230.8L231.3 232.6L228.1 234.7L226.4 236.0L225.3 236.6L225.7 237.6L223.8 239.4L222.4 238.3L221.9 239.6L220.7 239.5L221.7 240.1L221.4 242.3L220.4 242.7L220.9 244.9L220.0 245.6L220.6 246.6L220.5 248.1L220.9 250.0L221.1 251.3L221.3 252.3L221.2 253.6L220.7 255.0L221.0 256.9L220.9 258.7L220.3 260.4L219.6 261.4L218.0 263.3L216.3 264.5L214.6 266.0L212.9 268.1L210.9 271.3L209.0 275.8L206.7 279.3L205.8 280.5L204.6 281.9L203.0 283.5L200.8 285.1L198.4 286.6L197.5 287.2L196.7 288.1L196.7 287.1L196.5 286.1L197.7 286.4L199.2 285.7L200.9 284.1L202.1 283.5L202.8 282.5L202.9 280.9L204.2 280.7L204.5 279.3L205.7 278.7L206.1 275.9L207.3 275.1L204.5 275.5L203.8 274.6L202.8 274.3L202.3 273.2L202.1 274.5L202.9 275.4L202.0 277.1L202.1 278.2L200.8 279.4L200.8 280.4L199.0 281.8L197.5 282.5L197.0 283.6L196.1 285.1L195.6 286.5L195.8 288.0L195.0 289.7L193.4 293.7L192.4 295.6L191.6 296.5L190.5 297.5L187.3 300.0L186.3 299.5L186.2 298.2L186.2 295.8L187.1 294.7L188.4 293.3L188.8 292.3L187.4 291.5L186.5 291.0L185.7 290.2L185.0 288.7L184.5 287.7L183.4 287.0L182.1 286.6L180.2 285.5L179.5 284.6L178.7 283.6L176.5 282.9L175.5 282.1L174.0 281.7L173.3 280.7L172.6 279.8L171.5 278.9L170.8 279.6L169.6 280.5L168.6 280.5L168.7 278.8L168.0 277.9L165.8 276.0L163.6 274.1L162.1 273.5L160.8 273.8L160.1 274.8L158.9 274.8L157.8 274.7L158.8 273.0L159.5 271.7L161.0 270.7L162.1 269.8L163.3 268.5L164.0 267.6L164.7 266.5L165.9 265.4L166.4 264.4L167.1 263.6L168.0 262.9L168.6 262.0L169.4 261.4L170.6 261.0L170.7 259.7L171.7 259.1L172.9 258.5L174.1 257.4L175.1 257.2L176.1 256.3L176.7 255.3L177.8 254.9L178.9 254.2L180.5 254.0L181.4 253.0L182.6 252.7L183.4 252.1L184.6 250.7L184.8 249.5L184.7 248.5L184.8 246.8L185.2 245.7L184.6 244.2L184.1 243.3L183.8 241.8L182.8 240.5L181.8 240.1L180.5 240.5L179.3 240.8L178.5 239.5L179.5 237.9L179.6 236.8L179.9 235.4L180.6 232.9L180.9 231.3L180.6 230.0L180.2 228.8L179.1 228.0L178.1 227.8L177.1 228.2L175.9 228.9L174.4 229.2L173.2 229.0L172.7 228.1L172.5 226.8L172.0 225.6L172.1 224.4L171.8 222.9L171.4 222.0L171.2 220.9L171.4 219.9L170.8 218.8L170.5 217.5L169.8 216.7L168.8 216.5L167.4 216.5L166.2 215.8L165.6 215.0L164.6 215.8L163.2 216.4L162.1 216.5L160.7 216.1L159.3 216.1L158.3 215.9L157.1 215.4L155.9 215.5L154.7 214.8L155.1 213.8L155.1 212.7L155.1 211.6L155.3 210.3L155.4 209.1L155.8 208.2L155.6 206.6L155.2 205.6L154.7 204.7L154.5 203.7L154.2 202.7L153.6 201.7L154.1 200.7L155.4 200.1L154.4 198.7L154.1 197.2L154.8 195.7L155.5 194.3L156.0 193.2L156.5 192.0L156.5 190.7L157.1 188.8L157.6 187.4L157.5 186.3L157.0 185.0L156.1 183.0L155.8 181.8L154.7 181.8L153.1 180.7L152.1 180.1L151.6 178.7L151.3 177.4L151.2 175.9L152.1 174.4L152.2 173.3L151.1 173.2L147.8 173.1L144.5 173.0L141.7 172.9L139.2 172.8L139.1 171.8L139.0 170.1L138.9 168.9L138.7 167.0L137.8 165.8L136.7 164.6L138.5 164.2L138.3 160.7L137.8 159.3L137.2 158.2L137.4 157.0L137.5 155.8L136.9 154.7L135.4 153.8L134.0 153.0L132.8 152.5L130.5 152.8L129.3 152.8L127.8 152.8L126.7 151.9L125.7 150.7L124.5 150.0L122.6 149.4L121.5 148.9L120.4 148.6L119.6 147.8L118.8 146.5L117.5 146.8L116.0 146.1L115.1 145.5L113.7 145.1L112.6 145.5L110.4 145.2L109.2 144.9L108.6 143.5L107.3 142.7L106.3 141.9L105.2 141.5L104.9 140.4L104.0 140.0L103.7 138.6L102.9 137.6L102.5 136.5L102.5 135.2L102.8 133.6L102.3 132.3L102.0 130.8L102.9 129.0L102.8 127.3L102.9 126.2L102.3 125.0L101.2 125.6L100.1 125.4L98.6 125.5L96.2 125.8L95.2 126.1L94.0 126.4L92.9 126.9L90.2 129.1L89.0 129.4L88.1 129.9L86.9 130.8L85.9 132.1L84.0 132.0L82.8 132.8L82.0 133.9L81.1 134.5L79.5 135.2L78.5 135.1L76.9 134.3L75.3 134.1L73.6 134.0L72.1 134.1L70.9 133.9L69.3 134.3L68.2 134.7L67.0 134.8L66.0 134.0L65.3 133.2L65.3 131.4L65.3 129.7L65.3 128.4L65.3 126.9L65.3 125.8L65.6 124.3L66.0 123.0L65.0 123.6L64.0 124.4L62.9 125.4L61.9 126.0L61.1 126.9L58.4 127.2L56.5 127.1L54.7 127.1L54.4 126.0L53.8 124.8L53.4 123.9L52.4 123.4L51.4 123.1L49.9 122.8L48.5 122.8L47.1 122.8L48.0 121.8L48.8 120.7L48.1 119.0L47.2 117.8L46.1 116.7L45.5 115.7L44.7 114.7L44.3 113.6L43.8 112.7L43.1 111.8L43.2 110.7L42.3 110.0L41.5 109.3L41.8 108.3L42.9 107.7L43.2 106.5L43.1 105.1L43.7 104.1L45.1 102.9L46.3 102.2L47.4 101.8L47.6 100.5L47.1 99.1L47.5 97.5L48.1 96.4L48.7 95.3L48.9 94.3L49.2 92.9L49.3 91.8L50.7 91.2L52.4 90.0L53.2 89.1L55.1 88.1L56.1 87.4L58.0 87.0L59.1 86.8L60.5 86.5L61.7 86.2L62.9 86.0L63.7 85.1L64.7 84.6L66.1 84.6L67.4 84.8L68.1 85.6L69.4 85.8L70.2 84.9L70.4 83.4L70.9 80.9L71.3 78.7L71.7 76.3L72.1 73.7L72.6 71.1L73.0 69.0L73.3 67.2L73.5 66.1L73.8 64.6L73.9 63.4L73.7 62.2L73.2 61.2L72.7 60.1L72.7 58.9L72.2 57.8L71.0 57.1L69.5 55.7L69.3 54.2L69.3 52.9L69.4 51.0L69.9 50.0L71.2 49.9L72.1 49.4L73.1 49.1L74.1 49.4L75.1 49.7L75.7 48.8L75.5 47.7L74.7 46.6L73.5 46.6L72.5 46.5L71.2 46.4L70.9 44.8L70.9 43.0L70.9 41.8L72.3 41.6L73.5 41.5L74.6 41.8L76.0 41.8L77.5 41.8L79.1 41.8L80.8 41.8L82.2 41.8L82.2 40.4L83.4 40.7L84.4 41.6L86.0 40.3L86.7 39.5L87.8 38.8L88.7 39.5L89.5 40.9L90.2 41.9L90.4 44.1L90.3 45.5ZM213.7 56.0L215.3 55.9L216.7 55.4L219.7 55.9L221.1 56.0L222.1 56.3L222.2 57.5L221.7 59.1L221.4 60.1L220.8 61.5L220.3 62.3L219.3 63.2L219.4 64.4L218.3 65.2L217.0 64.6L216.7 65.6L215.7 65.9L214.6 65.3L214.0 66.8L212.9 67.1L211.7 67.1L210.7 66.7L208.7 67.1L207.5 67.3L206.8 66.2L206.0 64.3L206.0 62.5L207.0 62.6L206.1 62.1L205.5 60.9L205.6 59.3L206.1 58.1L206.2 56.9L207.9 55.4L209.4 55.1ZM252.6 222.8L251.2 223.3L251.8 222.3ZM221.1 246.5L221.4 244.9L221.5 245.9ZM244.6 228.3L243.5 228.6L244.3 227.1ZM247.3 63.9L246.3 64.3L247.2 63.6ZM213.0 52.3L212.3 54.2L211.1 54.5L209.1 54.1L209.2 52.6L210.2 52.6L212.0 52.1ZM209.0 40.2L207.9 40.4L207.6 38.8L208.7 38.7L209.1 39.9ZM206.5 55.2L204.6 56.7L203.8 55.9L205.2 54.7L206.4 54.7ZM215.0 55.1L213.2 55.3L213.1 54.2L214.6 53.7L215.6 54.3ZM208.1 53.3L208.0 54.3L206.7 53.9L206.8 52.8L207.9 51.9L208.1 50.2L208.7 51.5ZM210.0 51.4L209.1 50.5L210.3 49.9ZM198.2 64.7L198.4 63.0L199.2 62.2L199.3 60.5L200.2 59.0L201.1 58.4L202.3 58.2L202.9 59.1L202.1 61.7L200.8 63.1L199.5 64.1ZM221.8 256.5L221.4 255.1L222.0 254.1L222.4 255.0L221.7 256.1Z';

const TRAJETORIA = 'M102 206 C52 298 199 255 296 193 S399 126 444 103';

export function MapaHome() {
  const id = useId();
  const mapa = useRef<SVGSVGElement>(null);
  const [visivel, setVisivel] = useState(false);

  const foco = useRef<SVGCircleElement>(null);
  const luz = useRef<SVGGElement>(null);

  useEffect(() => {
    const elemento = mapa.current;
    if (!elemento) return;
    if (!('IntersectionObserver' in window)) { setVisivel(true); return; }
    const observador = new IntersectionObserver(([entrada]) => {
      setVisivel(Boolean(entrada?.isIntersecting));
    });
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    const elemento = mapa.current;
    if (!elemento) return;
    const movimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let toque: ReturnType<typeof setTimeout> | undefined;
    let x = 0, y = 0;
    const atualizar = () => {
      frame = 0;
      const matriz = elemento.getScreenCTM();
      if (!matriz || movimento.matches) return;
      const ponto = new DOMPoint(x, y).matrixTransform(matriz.inverse());
      foco.current?.setAttribute('cx', String(ponto.x));
      foco.current?.setAttribute('cy', String(ponto.y));
      luz.current?.setAttribute('data-active', 'true');
    };
    const mover = (evento: PointerEvent) => {
      x = evento.clientX; y = evento.clientY;
      if (!frame) frame = requestAnimationFrame(atualizar);
    };
    const sair = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      luz.current?.setAttribute('data-active', 'false');
    };
    const tocar = (evento: PointerEvent) => {
      mover(evento);
      if (evento.pointerType !== 'mouse') {
        clearTimeout(toque);
        toque = setTimeout(sair, 1100);
      }
    };
    elemento.addEventListener('pointermove', mover, { passive: true });
    elemento.addEventListener('pointerdown', tocar, { passive: true });
    elemento.addEventListener('pointerleave', sair);
    movimento.addEventListener('change', sair);
    return () => {
      sair(); clearTimeout(toque);
      elemento.removeEventListener('pointermove', mover);
      elemento.removeEventListener('pointerdown', tocar);
      elemento.removeEventListener('pointerleave', sair);
      movimento.removeEventListener('change', sair);
    };
  }, []);

  return (
    <svg ref={mapa} className={styles.signalMap} data-visible={visivel} viewBox="0 0 400 320" aria-hidden="true">
      <defs>
        <pattern id={`${id}-pontos`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".65" fill="var(--home-lavender-end)" />
        </pattern>
        <pattern id={`${id}-pontos-luz`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.05" fill="var(--map-point-light)" />
        </pattern>
        <clipPath id={`${id}-contorno`}><path d={BRASIL} /></clipPath>
        <radialGradient id={`${id}-foco-gradiente`}>
          <stop stopColor="white" />
          <stop offset=".4" stopColor="white" stopOpacity=".85" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-onda-gradiente`}>
          <stop offset=".55" stopColor="white" stopOpacity="0" />
          <stop offset=".8" stopColor="white" stopOpacity=".85" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-foco`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="320">
          <circle ref={foco} cx="278" cy="146" r="48" fill={`url(#${id}-foco-gradiente)`} />
        </mask>
        <mask id={`${id}-ondas`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="320">
          <circle cx="248" cy="151" r="70" fill={`url(#${id}-onda-gradiente)`} className={styles.signalRipple} />
          <circle cx="125" cy="92" r="70" fill={`url(#${id}-onda-gradiente)`} className={styles.signalRipple} style={{ animationDelay: '-2.5s' }} />
          <circle cx="202" cy="218" r="70" fill={`url(#${id}-onda-gradiente)`} className={styles.signalRipple} style={{ animationDelay: '-5s' }} />
        </mask>
        <radialGradient id={`${id}-halo`}>
          <stop stopColor="var(--surface)" />
          <stop offset=".11" stopColor="var(--home-lavender)" />
          <stop offset=".28" stopColor="var(--brand-violet)" stopOpacity=".85" />
          <stop offset="1" stopColor="var(--brand-violet)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-trilha`}>
          <stop stopColor="var(--home-lime)" stopOpacity=".35" />
          <stop offset=".7" stopColor="var(--home-lime)" />
          <stop offset="1" stopColor="var(--home-lime)" stopOpacity=".45" />
        </linearGradient>
      </defs>

      <path
        d={BRASIL}
        fill={`url(#${id}-pontos)`}
        fillOpacity=".63"
        stroke="var(--home-lavender)"
        strokeWidth="1.6"
        strokeDasharray="1 3"
        strokeLinecap="round"
      />
      <g clipPath={`url(#${id}-contorno)`} pointerEvents="none">
        <path d={BRASIL} fill={`url(#${id}-pontos-luz)`} mask={`url(#${id}-ondas)`} />
        <g ref={luz} className={styles.signalPointer} data-active="false">
          <path d={BRASIL} fill={`url(#${id}-pontos-luz)`} mask={`url(#${id}-foco)`} />
        </g>
      </g>
      <path d={TRAJETORIA} fill="none" stroke={`url(#${id}-trilha)`} strokeWidth="1.6" />
      {visivel && <path d={TRAJETORIA} pathLength="1" fill="none" className={styles.signalPulse} />}
      <circle className={styles.signalBeacon} cx="278.2" cy="146.0" r="32" fill={`url(#${id}-halo)`} />
      <circle cx="278.2" cy="146.0" r="2.7" fill="var(--surface)" />
    </svg>
  );
}
