import {
  AmbientLight,
  BoxGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  TorusGeometry,
  CylinderGeometry,
  ConeGeometry,
} from 'three';
import { Base, rastrearPonteiro, suavizar } from './base';
import { desenharSimbolo, texturaDeCanvas } from './texturas';
import type { ModuloCena } from './tipos';

function rounded(width: number, height: number, radius: number) {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return new ExtrudeGeometry(shape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    curveSegments: 8,
  });
}

/** The cover is a real texture on the notebook, never an independent HTML overlay. */
export const montar: ModuloCena['montar'] = (target, root, ctx) => {
  const pointer = rastrearPonteiro(root);
  const notebook = new Group();
  const pen = new Group();
  const base = new Base(target, {
    camera: 'ortografica',
    tamanho: 6.55,
    aoFalhar: ctx.aoFalhar,
    aoQuadro: (dt, time) => {
      notebook.rotation.y = suavizar(notebook.rotation.y, -0.32 + pointer.estado.x * 0.17, dt, 4);
      notebook.rotation.x = suavizar(notebook.rotation.x, 0.1 + pointer.estado.y * 0.1, dt, 4);
      notebook.position.y = Math.sin(time * 0.65) * 0.055 + 0.12;
      pen.position.y = -0.14 + Math.sin(time * 0.65 + 1.8) * 0.07;
    },
  });
  base.camera.position.set(0, 0, 10);
  base.camera.lookAt(0, 0, 0);
  base.cena.add(new AmbientLight(ctx.cor('surface'), 2.2));
  const key = new DirectionalLight(ctx.cor('surface'), 3.2);
  key.position.set(-3, 6, 8);
  base.cena.add(key);
  const rim = new DirectionalLight(ctx.cor('home-lavender'), 2);
  rim.position.set(4, 1, -2);
  base.cena.add(rim);
  const coverMaterial = new MeshStandardMaterial({
    color: ctx.cor('home-navy'),
    roughness: 0.6,
    metalness: 0.05,
  });
  const coverGeometry = rounded(3.1, 4.25, 0.13);
  const back = new Mesh(coverGeometry, coverMaterial);
  back.position.z = -0.23;
  notebook.add(back);
  const pages = new Mesh(
    new BoxGeometry(2.96, 4.09, 0.27),
    new MeshStandardMaterial({ color: ctx.cor('paper'), roughness: 0.95 }),
  );
  pages.position.set(0.02, 0, -0.045);
  notebook.add(pages);
  const pageLineMaterial = new MeshStandardMaterial({
    color: ctx.cor('line-strong'),
    roughness: 1,
  });
  const pageLineGeometry = new BoxGeometry(0.008, 4.0, 0.004);
  for (let i = 0; i < 6; i++) {
    const line = new Mesh(pageLineGeometry, pageLineMaterial);
    line.position.set(1.505, 0, -0.15 + i * 0.039);
    notebook.add(line);
  }
  const front = new Mesh(coverGeometry, coverMaterial);
  front.position.z = 0.105;
  notebook.add(front);
  const cover = texturaDeCanvas(1024, 1404, (c) => {
    c.beginPath();
    c.roundRect(0, 0, 1024, 1404, 42);
    c.clip();
    c.fillStyle = ctx.cor('home-navy');
    c.fillRect(0, 0, 1024, 1404);
    c.fillStyle = ctx.cor('brand-blue');
    c.fillRect(0, 0, 56, 1404);
    c.fillStyle = ctx.cor('primary');
    c.beginPath();
    c.ellipse(1090, 1350, 740, 550, -0.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = ctx.cor('brand-violet');
    c.beginPath();
    c.ellipse(1120, 1440, 640, 500, -0.5, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 0.09;
    c.fillStyle = ctx.cor('surface');
    for (let y = 8; y < 1404; y += 8) for (let x = 8; x < 1024; x += 8) c.fillRect(x, y, 1, 1);
    c.globalAlpha = 1;
    desenharSimbolo(c, ctx.cor, 155, 135, 96);
    c.fillStyle = ctx.cor('surface');
    c.font = `700 45px ${ctx.fontes.texto}`;
    c.fillText('Nota A', 226, 151);
    c.font = `700 100px ${ctx.fontes.display}`;
    c.fillText('Sua próxima', 118, 408);
    c.fillText('descoberta.', 118, 526);
    c.fillStyle = ctx.cor('home-lavender');
    c.font = `27px ${ctx.fontes.texto}`;
    c.fillText('UM CADERNO DE POSSIBILIDADES', 122, 620);
    c.strokeStyle = ctx.cor('home-lavender');
    c.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const x = 144 + i * 100;
      c.beginPath();
      c.arc(x, 756, 32, 0, Math.PI * 2);
      c.stroke();
      c.font = `700 28px ${ctx.fontes.texto}`;
      c.textAlign = 'center';
      c.fillText(String.fromCharCode(65 + i), x, 766);
    }
    c.textAlign = 'left';
    c.font = `24px ${ctx.fontes.texto}`;
    c.fillText('QUESTÕES · TRILHAS · REDAÇÃO', 122, 1255);
    c.strokeStyle = ctx.cor('brand-blue');
    c.lineWidth = 10;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(120, 880);
    c.bezierCurveTo(310, 850, 470, 925, 635, 870);
    c.stroke();
  });
  cover.anisotropy = Math.min(8, base.renderer.capabilities.getMaxAnisotropy());
  const face = new Mesh(
    new PlaneGeometry(3.1, 4.25),
    new MeshStandardMaterial({
      map: cover,
      transparent: true,
      alphaTest: 0.2,
      roughness: 0.66,
      metalness: 0.02,
    }),
  );
  face.position.z = 0.192;
  notebook.add(face);
  const metal = new MeshStandardMaterial({
    color: ctx.cor('line'),
    roughness: 0.24,
    metalness: 0.65,
  });
  const ringGeometry = new TorusGeometry(0.115, 0.026, 8, 24);
  for (let i = 0; i < 9; i++) {
    const ring = new Mesh(ringGeometry, metal);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(-1.49, -1.65 + i * 0.41, 0.08);
    notebook.add(ring);
  }
  notebook.rotation.set(0.1, -0.32, -0.19);
  notebook.position.set(-0.15, 0.12, 0);
  base.cena.add(notebook);
  const body = new Mesh(
    new CylinderGeometry(0.065, 0.065, 2.65, 16),
    new MeshStandardMaterial({ color: ctx.cor('brand-violet'), roughness: 0.3, metalness: 0.15 }),
  );
  pen.add(body);
  const collar = new Mesh(new CylinderGeometry(0.067, 0.05, 0.19, 16), metal);
  collar.position.y = -1.39;
  pen.add(collar);
  const nib = new Mesh(
    new ConeGeometry(0.047, 0.31, 16),
    new MeshStandardMaterial({ color: ctx.cor('home-navy'), roughness: 0.8 }),
  );
  nib.rotation.z = Math.PI;
  nib.position.y = -1.63;
  pen.add(nib);
  pen.rotation.z = -0.32;
  pen.position.set(2.05, -0.14, 0.8);
  base.cena.add(pen);
  base.desenhar();
  return {
    pausar: () => base.pausar(),
    retomar: () => base.retomar(),
    destruir: () => {
      pointer.parar();
      base.destruir();
    },
  };
};
