'use client';

import { useEffect, useRef, useState } from 'react';

const TOTAL_DE_QUADROS = 120;
const INTERVALO_DO_QUADRO = 1000 / 24;

interface SequenciaAberturaProps {
  className?: string;
  elementClassName?: string;
  canvasClassName?: string;
}

export function SequenciaAbertura(props: SequenciaAberturaProps) {
  const [telaAmpla, setTelaAmpla] = useState<boolean | null>(null);

  useEffect(() => {
    const tamanho = window.matchMedia('(min-width: 1024px)');
    const atualizar = () => setTelaAmpla(tamanho.matches);
    atualizar();
    tamanho.addEventListener('change', atualizar);
    return () => tamanho.removeEventListener('change', atualizar);
  }, []);

  return <AnimacaoAbertura {...props} telaAmpla={telaAmpla} />;
}

function AnimacaoAbertura({
  telaAmpla,
  className,
  elementClassName,
  canvasClassName,
}: SequenciaAberturaProps & { telaAmpla: boolean | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !section || !context || telaAmpla === null) return;

    const quadros: Array<ImageBitmap | HTMLImageElement | undefined> = new Array(TOTAL_DE_QUADROS);
    const conclusoes = new Map<number, (quadro?: ImageBitmap) => void>();
    let personalizador: Worker | undefined;
    try {
      personalizador = new Worker(new URL('./livros.worker.ts', import.meta.url));
      personalizador.onmessage = ({ data }: MessageEvent<{ indice: number; quadro?: ImageBitmap }>) => {
        const concluir = conclusoes.get(data.indice);
        conclusoes.delete(data.indice);
        if (concluir) concluir(data.quadro);
        else data.quadro?.close();
      };
      personalizador.onerror = () => {
        personalizador?.terminate();
        personalizador = undefined;
        conclusoes.forEach((concluir) => concluir());
        conclusoes.clear();
      };
    } catch {
      // O quadro original também pode ser desenhado diretamente.
    }
    const carregando = new Set<number>();
    const fila: Array<[number, number]> = [];
    let processandoFila = false;
    let quadroAtual = 0;
    let ultimoTempo = 0;
    let animacao = 0;
    let visivel = false;
    let parado = false;

    const desenhar = (imagem?: ImageBitmap | HTMLImageElement) => {
      if (!imagem || parado) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      // O recorte do primeiro quadro enquadra o livro azul no espaço reservado no celular.
      const recorte = telaAmpla
        ? { x: 0, y: 0, largura: imagem.width, altura: imagem.height }
        : { x: 1128, y: 246, largura: 484, altura: 588 };
      const escalas = [canvas.width / recorte.largura, canvas.height / recorte.altura];
      const proporcao = telaAmpla ? Math.max(...escalas) : Math.min(...escalas);
      const largura = recorte.largura * proporcao;
      const altura = recorte.altura * proporcao;
      context.drawImage(
        imagem, recorte.x, recorte.y, recorte.largura, recorte.altura,
        (canvas.width - largura) / 2, (canvas.height - altura) / 2, largura, altura,
      );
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
      const concluir = (quadro?: ImageBitmap) => {
        quadros[indice] = quadro ?? imagem;
        carregando.delete(indice);
        if (indice === quadroAtual) desenhar(quadros[indice]);
        aoCarregar?.();
      };
      imagem.onload = async () => {
        if (parado) return;
        if (!personalizador) {
          concluir();
          return;
        }
        let bitmap: ImageBitmap | undefined;
        try {
          bitmap = await createImageBitmap(imagem);
          if (parado) { bitmap.close(); return; }
          if (!personalizador) {
            bitmap.close();
            concluir();
            return;
          }
          conclusoes.set(indice, concluir);
          personalizador.postMessage({ indice, imagem: bitmap }, [bitmap]);
        } catch {
          bitmap?.close();
          conclusoes.delete(indice);
          if (!parado) concluir();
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

    const preferenciaMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animarSequencia = telaAmpla && !preferenciaMovimentoReduzido;
    ajustarCanvas();
    carregarQuadro(0, () => {
      desenhar(quadros[0]);
      if (!telaAmpla && quadros[0]) section.dataset.capaPronta = 'true';
      section.dataset.capaResolvida = 'true';
      if (!animarSequencia) return;
      carregarQuadro(TOTAL_DE_QUADROS - 1);
      fila.push([0, TOTAL_DE_QUADROS - 1]);
      processarFila();
      iniciar();
    });

    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada) return;
      visivel = entrada.isIntersecting;
      if (visivel && animarSequencia) iniciar();
      else {
        window.cancelAnimationFrame(animacao);
        animacao = 0;
      }
    }, { threshold: 0 });
    if (animarSequencia) observador.observe(section);
    const tamanho = new ResizeObserver(ajustarCanvas);
    tamanho.observe(canvas);

    return () => {
      parado = true;
      delete section.dataset.capaPronta;
      delete section.dataset.capaResolvida;
      personalizador?.terminate();
      conclusoes.clear();
      quadros.forEach((quadro) => { if (quadro instanceof ImageBitmap) quadro.close(); });
      window.cancelAnimationFrame(animacao);
      observador.disconnect();
      tamanho.disconnect();
      fila.length = 0;
    };
  }, [telaAmpla]);

  return (
    <div className={className} aria-hidden="true" data-capa-abertura>
      <div className={elementClassName}>
        <canvas ref={canvasRef} className={canvasClassName} />
      </div>
    </div>
  );
}
