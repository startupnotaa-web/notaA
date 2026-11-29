// Work at the original resolution, once per frame; never alter the source assets or alpha.
function personalizarLivro(imagem: ImageBitmap) {
  const canvas = new OffscreenCanvas(imagem.width, imagem.height);
  const contexto = canvas.getContext('2d', { willReadFrequently: true });
  if (!contexto) return canvas;
  contexto.drawImage(imagem, 0, 0);
  const quadro = contexto.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = quadro.data;
  const original = new Uint8ClampedArray(pixels);

  // Locate each printed badge inside the cover, well away from the spine and pages.
  const areas = [
    { x0: 1300, y0: 230, x1: 1510, y1: 425, azul: true },
    { x0: 790, y0: 880, x1: 960, y1: 1050, azul: false },
  ];
  for (const area of areas) {
    let esquerda = canvas.width, direita = 0, topo = canvas.height, fundo = 0;
    const candidatos = new Set<number>();
    for (let y = area.y0; y < Math.min(area.y1, canvas.height); y++) {
      for (let x = area.x0; x < Math.min(area.x1, canvas.width); x++) {
        const i = (y * canvas.width + x) * 4;
        const r = original[i] ?? 0, g = original[i + 1] ?? 0, b = original[i + 2] ?? 0;
        const marca = area.azul
          ? r > 110 && b > 100 && r > g * 1.18 && b > g * 1.08
          : r > 100 && r < 220 && g > 80 && r > g * 1.12 && g > b * 1.1 && r - g < 80;
        if ((original[i + 3] ?? 0) > 245 && marca) {
          candidatos.add(y * canvas.width + x);
        }
      }
    }
    let maiorComponente = 0;
    while (candidatos.size) {
      const inicio = candidatos.values().next().value;
      if (inicio === undefined) break;
      const fila = [inicio];
      candidatos.delete(inicio);
      let l = canvas.width, r = 0, t = canvas.height, b = 0;
      for (let cursor = 0; cursor < fila.length; cursor++) {
        const ponto = fila[cursor];
        if (ponto === undefined) continue;
        const x = ponto % canvas.width, y = Math.floor(ponto / canvas.width);
        l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
        for (const vizinho of [ponto - 1, ponto + 1, ponto - canvas.width, ponto + canvas.width]) {
          if (candidatos.delete(vizinho)) fila.push(vizinho);
        }
      }
      if (fila.length > maiorComponente && r - l >= 10 && b - t >= 10 && r - l <= 65 && b - t <= 65) {
        maiorComponente = fila.length;
        esquerda = l; direita = r; topo = t; fundo = b;
      }
    }
    if (!maiorComponente) continue;
    const cx = (esquerda + direita) / 2, cy = (topo + fundo) / 2;
    const rx = (direita - esquerda) / 2 + 5, ry = (fundo - topo) / 2 + 5;
    for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(canvas.height - 1, cy + ry); y++) {
      for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(canvas.width - 1, cx + rx); x++) {
        const distancia = Math.hypot((x - cx) / rx, (y - cy) / ry);
        const mistura = Math.max(0, Math.min(1, (1 - distancia) / 0.12));
        if (!mistura) continue;
        const i = (y * canvas.width + x) * 4;
        const amostra = area.azul ? ((y + 70) * canvas.width + x) * 4 : (y * canvas.width + x - 65) * 4;
        for (let canal = 0; canal < 3; canal++) {
          pixels[i + canal] = (original[i + canal] ?? 0) * (1 - mistura) + (original[amostra + canal] ?? 0) * mistura;
        }
      }
    }
  }

  // Rotate only the saturated cover pigments. Neutral paper and highlights keep their color.
  for (let i = 0; i < pixels.length; i += 4) {
    if (!pixels[i + 3]) continue;
    const r = (pixels[i] ?? 0) / 255, g = (pixels[i + 1] ?? 0) / 255, b = (pixels[i + 2] ?? 0) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    if (delta < 0.08 || max === 0) continue;
    let h = max === r ? ((g - b) / delta + 6) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
    h *= 60;
    const alvo = h < 40 || h > 280 ? 265 : h >= 145 && h < 205 ? 215 : h;
    if (alvo === h) continue;
    const c = delta, x = c * (1 - Math.abs((alvo / 60) % 2 - 1)), m = min;
    const cor = alvo < 240 ? [0, x, c] : [x, 0, c];
    pixels[i] = ((cor[0] ?? 0) + m) * 255;
    pixels[i + 1] = ((cor[1] ?? 0) + m) * 255;
    pixels[i + 2] = ((cor[2] ?? 0) + m) * 255;
  }
  contexto.putImageData(quadro, 0, 0);
  return canvas;
}

const canal = self as unknown as {
  onmessage: ((event: MessageEvent<{ indice: number; imagem: ImageBitmap }>) => void) | null;
  postMessage: (message: { indice: number; quadro?: ImageBitmap }, transfer: Transferable[]) => void;
};
canal.onmessage = ({ data: { indice, imagem } }) => {
  try {
    const quadro = personalizarLivro(imagem).transferToImageBitmap();
    canal.postMessage({ indice, quadro }, [quadro]);
  } catch {
    canal.postMessage({ indice }, []);
  } finally {
    imagem.close();
  }
};
export {};
