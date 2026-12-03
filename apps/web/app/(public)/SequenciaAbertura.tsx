'use client';

import { useEffect, useRef } from 'react';

const TOTAL_DE_QUADROS = 120;
const INTERVALO_DO_QUADRO = 1000 / 24;

export function SequenciaAbertura({
  className,
  elementClassName,
  canvasClassName,
}: {
  className?: string;
  elementClassName?: string;
  canvasClassName?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !section || !context) return;

    const quadros: Array<ImageBitmap | HTMLImageElement | undefined> = new Array(TOTAL_DE_QUADROS);
    const personalizador = new Worker(new URL('./livros.worker.ts', import.meta.url));
    const conclusoes = new Map<number, () => void>();
    personalizador.onmessage = ({ data }: MessageEvent<{ indice: number; quadro?: ImageBitmap }>) => {
      if (parado) { data.quadro?.close(); return; }
      if (data.quadro) {
        quadros[data.indice] = data.quadro;
        if (data.indice === quadroAtual) desenhar(data.quadro);
      }
      conclusoes.get(data.indice)?.();
      conclusoes.delete(data.indice);
    };
    const carregando = new Set<number>();
    const fila: Array<[number, number]> = [];
    let processandoFila = false;
    let larguraJanela = window.innerWidth;
    let quadroAtual = 0;
    let ultimoTempo = 0;
    let animacao = 0;
    let visivel = false;
    let parado = false;

    const desenhar = (imagem?: ImageBitmap | HTMLImageElement) => {
      if (!imagem || parado) return;
      const proporcao = Math.max(canvas.width / imagem.width, canvas.height / imagem.height);
      const largura = imagem.width * proporcao;
      const altura = imagem.height * proporcao;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(imagem, (canvas.width - largura) / 2, (canvas.height - altura) / 2, largura, altura);
    };

    const desenharQuadro = (indice: number) => {
      if (quadros[indice]) {
        desenhar(quadros[indice]);
        return;
      }
      for (let distancia = 1; distancia <= 10; distancia += 1) {
        if (quadros[indice - distancia]) return desenhar(quadros[indice - distancia]);
        if (quadros[indice + distancia]) return desenhar(quadros[indice + distancia]);
      }
    };

    const carregarQuadro = (indice: number, aoCarregar?: () => void) => {
      if (parado || indice < 0 || indice >= TOTAL_DE_QUADROS || quadros[indice] || carregando.has(indice)) return;
      carregando.add(indice);
      const imagem = new Image();
      imagem.onload = async () => {
        if (parado) return;
        try {
          const bitmap = await createImageBitmap(imagem);
          if (parado) { bitmap.close(); return; }
          conclusoes.set(indice, () => {
            carregando.delete(indice);
            aoCarregar?.();
          });
          personalizador.postMessage({ indice, imagem: bitmap }, [bitmap]);
        } catch {
          carregando.delete(indice);
          if (!parado) aoCarregar?.();
        }
      };
      imagem.onerror = () => {
        carregando.delete(indice);
        if (!parado) aoCarregar?.();
      };
      imagem.src = `/images/aardvark-sequence/frame_${String(indice).padStart(3, '0')}.webp`;
    };

    const processarFila = () => {
      if (parado || processandoFila) return;
      const proximo = fila.shift();
      if (!proximo) return;
      const [inicio, fim] = proximo;
      if (fim - inicio <= 1) return processarFila();
      processandoFila = true;
      const meio = Math.floor((inicio + fim) / 2);
      carregarQuadro(meio, () => {
        fila.push([inicio, meio], [meio, fim]);
        processandoFila = false;
        processarFila();
      });
    };

    const animar = (tempo: number) => {
      if (parado || !visivel) return;
      if (!ultimoTempo || tempo - ultimoTempo >= INTERVALO_DO_QUADRO) {
        quadroAtual = (quadroAtual + 1) % TOTAL_DE_QUADROS;
        desenharQuadro(quadroAtual);
        ultimoTempo = tempo;
      }
      animacao = window.requestAnimationFrame(animar);
    };

    const iniciar = () => {
      if (!visivel || parado || animacao) return;
      ultimoTempo = 0;
      animacao = window.requestAnimationFrame(animar);
    };

    const ajustarCanvas = () => {
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      canvas.width = Math.round(width * escala);
      canvas.height = Math.round(height * escala);
      desenharQuadro(quadroAtual);
    };

    const redimensionar = () => {
      if (larguraJanela === window.innerWidth) return;
      larguraJanela = window.innerWidth;
      ajustarCanvas();
    };

    const preferenciaMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ajustarCanvas();
    carregarQuadro(0, () => {
      desenhar(quadros[0]);
      carregarQuadro(TOTAL_DE_QUADROS - 1);
      fila.push([0, TOTAL_DE_QUADROS - 1]);
      processarFila();
      if (!preferenciaMovimentoReduzido) iniciar();
    });

    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada) return;
      visivel = entrada.isIntersecting;
      if (visivel && !preferenciaMovimentoReduzido) iniciar();
      else {
        window.cancelAnimationFrame(animacao);
        animacao = 0;
      }
    }, { threshold: 0 });
    observador.observe(section);
    window.addEventListener('resize', redimensionar);

    return () => {
      parado = true;
      personalizador.terminate();
      conclusoes.clear();
      quadros.forEach((quadro) => { if (quadro instanceof ImageBitmap) quadro.close(); });
      window.cancelAnimationFrame(animacao);
      observador.disconnect();
      window.removeEventListener('resize', redimensionar);
      fila.length = 0;
    };
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <div className={elementClassName}>
        <canvas ref={canvasRef} className={canvasClassName} />
      </div>
    </div>
  );
}
