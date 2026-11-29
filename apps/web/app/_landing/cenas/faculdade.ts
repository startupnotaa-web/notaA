import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  DirectionalLight,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  TubeGeometry,
  Vector3,
} from 'three';
import { Base, rastrearPonteiro, suavizar } from './base';
import { texturaDeCanvas } from './texturas';
import type { ModuloCena } from './tipos';

/** A printed paper loop: a continuous learning path, rather than a stock academic object. */
export const montar: ModuloCena['montar'] = (target, root, ctx) => {
  const pointer = rastrearPonteiro(root);
  const sculpture = new Group();
  let progress = 0.4;
  let scrollFrame = 0;
  const update = () => {
    scrollFrame = 0;
    const rect = root.getBoundingClientRect();
    progress = Math.max(
      0,
      Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)),
    );
  };
  const scroll = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', scroll, { passive: true });
  update();
  const base = new Base(target, {
    camera: 'ortografica',
    tamanho: 6.8,
    aoFalhar: ctx.aoFalhar,
    aoQuadro: (dt, time) => {
      sculpture.rotation.y = suavizar(
        sculpture.rotation.y,
        -0.42 + pointer.estado.x * 0.2 + (progress - 0.4) * 0.45,
        dt,
        3,
      );
      sculpture.rotation.x = suavizar(sculpture.rotation.x, 0.4 + pointer.estado.y * 0.12, dt, 3);
      sculpture.rotation.z = -0.47 + Math.sin(time * 0.13) * 0.09;
      sculpture.position.y = Math.sin(time * 0.4) * 0.035;
    },
  });
  base.camera.position.set(0, 0, 10);
  base.camera.lookAt(0, 0, 0);
  base.cena.add(new AmbientLight(ctx.cor('surface'), 2));
  const key = new DirectionalLight(ctx.cor('surface'), 3.3);
  key.position.set(-3, 5, 6);
  base.cena.add(key);
  const rim = new DirectionalLight(ctx.cor('home-lavender'), 2.1);
  rim.position.set(4, -1, -3);
  base.cena.add(rim);
  const segments = 180;
  const across = 28;
  const positions: number[] = [];
  const uv: number[] = [];
  const indices: number[] = [];
  const point = (u: number, v: number) =>
    new Vector3(
      (1.72 + v * Math.cos(u / 2)) * Math.cos(u),
      (1.72 + v * Math.cos(u / 2)) * Math.sin(u),
      v * Math.sin(u / 2),
    );
  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    for (let j = 0; j <= across; j++) {
      const p = point(u, (j / across - 0.5) * 1.65);
      positions.push(p.x, p.y, p.z);
      uv.push(i / segments, j / across);
      if (i < segments && j < across) {
        const a = i * (across + 1) + j;
        const b = a + across + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const texture = texturaDeCanvas(3072, 512, (c) => {
    c.fillStyle = ctx.cor('surface');
    c.fillRect(0, 0, 3072, 512);
    // Printed rules and small annotations give the band the scale and texture of a real sheet.
    c.strokeStyle = ctx.cor('home-lavender');
    c.lineWidth = 2;
    for (let y = 55; y < 512; y += 50) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(3072, y);
      c.stroke();
    }
    c.fillStyle = ctx.cor('home-navy');
    c.font = `700 150px ${ctx.fontes.display}`;
    c.fillText('APRENDER', 90, 310);
    c.fillText('CONTINUAR', 1530, 310);
    c.fillStyle = ctx.cor('primary');
    c.font = `24px ${ctx.fontes.texto}`;
    c.fillText('NOTA A / FACULDADE', 95, 95);
    c.fillText('O CONHECIMENTO CONTINUA.', 1540, 95);
    c.font = `22px ${ctx.fontes.texto}`;
    c.fillText('FORMAÇÃO EM MOVIMENTO  ↗', 105, 440);
    c.fillText('UMA NOVA PERSPECTIVA  ↗', 1540, 440);
    c.strokeStyle = ctx.cor('primary');
    c.lineWidth = 3;
    c.strokeRect(1170, 155, 200, 200);
    c.beginPath();
    c.arc(1270, 255, 64, 0, Math.PI * 2);
    c.stroke();
    let seed = 47;
    c.fillStyle = ctx.cor('home-navy');
    c.globalAlpha = 0.025;
    for (let i = 0; i < 12000; i++) {
      seed = (seed * 16807) % 2147483647;
      const x = seed % 3072;
      seed = (seed * 16807) % 2147483647;
      c.fillRect(x, seed % 512, 1, 1);
    }
    c.globalAlpha = 1;
  });
  texture.anisotropy = Math.min(8, base.renderer.capabilities.getMaxAnisotropy());
  const paper = new Mesh(
    geometry,
    new MeshStandardMaterial({ map: texture, side: DoubleSide, roughness: 0.65, metalness: 0 }),
  );
  sculpture.add(paper);
  // Fine edge geometry adds thickness without making the paper look like inflated plastic.
  for (const sign of [-1, 1]) {
    const pts = Array.from({ length: 181 }, (_, i) => point((i / 180) * Math.PI * 2, sign * 0.825));
    const curve = new CatmullRomCurve3(pts);
    const edge = new Mesh(
      new TubeGeometry(curve, 180, 0.008, 4, false),
      new MeshBasicMaterial({ color: ctx.cor('home-lavender') }),
    );
    sculpture.add(edge);
  }
  sculpture.rotation.set(0.4, -0.42, -0.47);
  base.cena.add(sculpture);
  base.desenhar();
  return {
    pausar: () => base.pausar(),
    retomar: () => base.retomar(),
    destruir: () => {
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(scrollFrame);
      pointer.parar();
      base.destruir();
    },
  };
};
