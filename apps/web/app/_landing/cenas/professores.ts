import {
  AmbientLight,
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  TorusGeometry,
} from 'three';
import { Base, rastrearPonteiro, suavizar } from './base';
import { desenharSimbolo, texturaDeCanvas } from './texturas';
import type { ModuloCena } from './tipos';

/** Teacher's yellow ENEM-inspired notebook, printed surfaces and restrained scroll-driven separation. */
export const montar: ModuloCena['montar'] = (target, root, ctx) => {
  const pointer = rastrearPonteiro(root);
  const kit = new Group();
  const cover = new Group();
  const note = new Group();
  const pen = new Group();
  let progress = 0;
  let scrollFrame = 0;
  const update = () => {
    scrollFrame = 0;
    const rect = root.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height * 0.8, 1)));
  };
  const scroll = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', scroll, { passive: true });
  update();
  const base = new Base(target, {
    camera: 'ortografica',
    tamanho: 7.8,
    aoFalhar: ctx.aoFalhar,
    aoQuadro: (dt, t) => {
      kit.rotation.y = suavizar(
        kit.rotation.y,
        -0.3 + pointer.estado.x * 0.14 + progress * 0.3,
        dt,
        3,
      );
      kit.rotation.x = suavizar(kit.rotation.x, 0.13 + pointer.estado.y * 0.08, dt, 3);
      kit.rotation.z = suavizar(kit.rotation.z, -0.22 + progress * 0.18, dt, 3);
      kit.position.y = Math.sin(t * 0.55) * 0.04;
      cover.rotation.y = suavizar(cover.rotation.y, -progress * 0.38, dt, 3);
      note.position.x = suavizar(note.position.x, -1.3 - progress * 0.8, dt, 3);
      note.position.y = suavizar(note.position.y, 0.8 + progress * 0.7, dt, 3);
      pen.position.x = suavizar(pen.position.x, 2.1 + progress * 0.35, dt, 3);
      pen.rotation.z = 0.23 + Math.sin(t * 0.4) * 0.025;
    },
  });
  base.camera.position.set(0, 0, 11);
  base.camera.lookAt(0, 0, 0);
  base.cena.add(new AmbientLight(ctx.cor('surface'), 1.8));
  const key = new DirectionalLight(ctx.cor('surface'), 3);
  key.position.set(-4, 5, 8);
  base.cena.add(key);
  const rim = new DirectionalLight(ctx.cor('home-lavender'), 1.4);
  rim.position.set(4, -1, 3);
  base.cena.add(rim);
  const material = (token: string, roughness = 0.55, metalness = 0) =>
    new MeshStandardMaterial({ color: ctx.cor(token), roughness, metalness });
  const paper = new Mesh(new BoxGeometry(3.13, 4.45, 0.23), material('surface'));
  kit.add(paper);
  const back = new Mesh(new BoxGeometry(3.32, 4.7, 0.055), material('home-navy'));
  back.position.z = -0.15;
  kit.add(back);
  const top = new Mesh(new BoxGeometry(3.32, 4.7, 0.055), material('enem-yellow'));
  top.position.x = 1.66;
  cover.add(top);
  const texture = texturaDeCanvas(1200, 1700, (c) => {
    c.fillStyle = ctx.cor('enem-yellow');
    c.fillRect(0, 0, 1200, 1700);
    c.fillStyle = ctx.cor('home-navy');
    c.fillRect(0, 0, 75, 1700);
    desenharSimbolo(c, ctx.cor, 195, 165, 155);
    c.fillStyle = ctx.cor('home-navy');
    c.font = `700 45px ${ctx.fontes.texto}`;
    c.fillText('Nota A', 300, 182);
    c.font = `25px ${ctx.fontes.texto}`;
    c.fillText('CADERNO DO PROFESSOR', 140, 340);
    c.fillRect(140, 380, 920, 2);
    c.font = `700 137px ${ctx.fontes.display}`;
    c.fillText('Cada aluno,', 130, 610);
    c.fillText('um novo', 130, 780);
    c.fillText('caminho.', 130, 950);
    c.strokeStyle = ctx.cor('primary');
    c.lineWidth = 12;
    c.beginPath();
    c.moveTo(138, 1010);
    c.bezierCurveTo(440, 980, 650, 1050, 1015, 995);
    c.stroke();
    c.font = `28px ${ctx.fontes.texto}`;
    c.fillStyle = ctx.cor('home-navy');
    c.fillText('Turmas · acompanhamento · descobertas', 140, 1170);
    c.font = `31px ${ctx.fontes.texto}`;
    ['A', 'B', 'C', 'D', 'E'].forEach((letter, i) => {
      const x = 190 + i * 145;
      c.beginPath();
      c.arc(x, 1360, 43, 0, Math.PI * 2);
      if (i === 1) {
        c.fillStyle = ctx.cor('primary');
        c.fill();
        c.fillStyle = ctx.cor('surface');
      } else {
        c.strokeStyle = ctx.cor('home-navy');
        c.lineWidth = 2;
        c.stroke();
        c.fillStyle = ctx.cor('home-navy');
      }
      c.textAlign = 'center';
      c.fillText(letter, x, 1371);
    });
    c.textAlign = 'left';
    c.strokeStyle = ctx.cor('home-navy');
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(140, 1510);
    c.lineTo(1070, 1510);
    c.stroke();
    c.fillStyle = ctx.cor('home-navy');
    c.font = `22px ${ctx.fontes.texto}`;
    c.fillText('PARA QUEM ABRE CAMINHOS.', 140, 1580);
    let seed = 31;
    c.globalAlpha = 0.035;
    for (let i = 0; i < 16000; i++) {
      seed = (seed * 16807) % 2147483647;
      const x = seed % 1200;
      seed = (seed * 16807) % 2147483647;
      c.fillRect(x, seed % 1700, 1, 1);
    }
    c.globalAlpha = 1;
  });
  texture.anisotropy = Math.min(8, base.renderer.capabilities.getMaxAnisotropy());
  const face = new Mesh(new PlaneGeometry(3.32, 4.7), new MeshBasicMaterial({ map: texture }));
  face.position.set(1.66, 0, 0.03);
  cover.add(face);
  cover.position.set(-1.66, 0, 0.155);
  kit.add(cover);
  const metal = material('line-strong', 0.24, 0.8);
  const coilGeo = new TorusGeometry(0.145, 0.025, 7, 22, Math.PI * 1.85);
  for (let i = 0; i < 12; i++) {
    const coil = new Mesh(coilGeo, metal);
    coil.rotation.y = Math.PI / 2;
    coil.position.set(-1.68, -2.02 + i * 0.367, 0.13);
    kit.add(coil);
  }
  const noteTexture = texturaDeCanvas(700, 920, (c) => {
    c.fillStyle = ctx.cor('surface');
    c.fillRect(0, 0, 700, 920);
    c.strokeStyle = ctx.cor('line');
    c.lineWidth = 1;
    for (let y = 110; y < 900; y += 54) {
      c.beginPath();
      c.moveTo(35, y);
      c.lineTo(665, y);
      c.stroke();
    }
    c.fillStyle = ctx.cor('primary');
    c.font = `700 42px ${ctx.fontes.texto}`;
    c.fillText('Um novo jeito', 55, 185);
    c.fillText('de explicar.', 55, 240);
    c.font = '150px Georgia,serif';
    c.fillText('↗', 220, 455);
    c.font = `31px ${ctx.fontes.texto}`;
    c.fillStyle = ctx.cor('home-navy');
    c.fillText('Rever. Tentar. Descobrir.', 55, 680);
    c.font = `22px ${ctx.fontes.texto}`;
    c.fillText('IDEIAS PARA A PRÓXIMA AULA', 55, 810);
  });
  const slip = new Mesh(new BoxGeometry(2.2, 2.85, 0.012), material('surface'));
  note.add(slip);
  const noteFace = new Mesh(
    new PlaneGeometry(2.2, 2.85),
    new MeshBasicMaterial({ map: noteTexture }),
  );
  noteFace.position.z = 0.009;
  note.add(noteFace);
  note.position.set(-1.3, 0.8, -0.23);
  note.rotation.z = 0.27;
  kit.add(note);
  const barrel = new Mesh(
    new CylinderGeometry(0.085, 0.085, 3, 12),
    material('primary', 0.3, 0.15),
  );
  pen.add(barrel);
  const ferrule = new Mesh(new CylinderGeometry(0.09, 0.09, 0.2, 12), metal);
  ferrule.position.y = -1.45;
  pen.add(ferrule);
  const tip = new Mesh(new ConeGeometry(0.085, 0.35, 12), material('home-navy'));
  tip.rotation.z = Math.PI;
  tip.position.y = -1.72;
  pen.add(tip);
  const cap = new Mesh(new CylinderGeometry(0.09, 0.09, 0.3, 12), material('home-lavender'));
  cap.position.y = 1.5;
  pen.add(cap);
  pen.position.set(2.1, -0.4, 0.3);
  pen.rotation.z = 0.23;
  kit.add(pen);
  kit.rotation.set(0.13, -0.3, -0.22);
  base.cena.add(kit);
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
