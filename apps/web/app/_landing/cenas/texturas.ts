import { CanvasTexture, SRGBColorSpace } from 'three';
import {
  SIMBOLO_BORLA,
  SIMBOLO_CORPO,
  SIMBOLO_GRADIENTE_X,
  SIMBOLO_VIEWBOX,
} from '@notaa/ui/simbolo';

/** Texturas em canvas e primitivas usadas pelos cadernos das cenas. Tudo com cores de token. */

export function texturaDeCanvas(
  largura: number,
  altura: number,
  desenhar: (c: CanvasRenderingContext2D) => void,
): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = largura;
  canvas.height = altura;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('Canvas 2D indisponível.');
  desenhar(c);
  const textura = new CanvasTexture(canvas);
  textura.colorSpace = SRGBColorSpace;
  textura.anisotropy = 4;
  return textura;
}

export function retanguloArredondado(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  l: number,
  a: number,
  r: number,
) {
  c.beginPath();
  c.roundRect(x, y, l, a, r);
}

/** Desenha o símbolo do Nota A centrado em (cx, cy) com a largura dada, no gradiente e na borla da marca. */
export function desenharSimbolo(
  c: CanvasRenderingContext2D,
  cor: (nome: string) => string,
  cx: number,
  cy: number,
  largura: number,
) {
  const escala = largura / SIMBOLO_VIEWBOX.largura;
  const altura = SIMBOLO_VIEWBOX.altura * escala;
  c.save();
  c.translate(cx - largura / 2, cy - altura / 2);
  c.scale(escala, escala);
  const g = c.createLinearGradient(SIMBOLO_GRADIENTE_X.inicio, 0, SIMBOLO_GRADIENTE_X.fim, 0);
  g.addColorStop(0, cor('brand-cyan'));
  g.addColorStop(0.5, cor('brand-violet'));
  g.addColorStop(1, cor('brand-magenta'));
  c.fillStyle = cor('brand-blue');
  c.fill(new Path2D(SIMBOLO_BORLA));
  c.fillStyle = g;
  c.fill(new Path2D(SIMBOLO_CORPO), 'evenodd');
  c.restore();
}
