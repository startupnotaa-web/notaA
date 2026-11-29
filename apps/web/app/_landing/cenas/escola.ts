import {
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { Base, rastrearPonteiro, suavizar } from './base';
import { desenharSimbolo, texturaDeCanvas } from './texturas';
import type { ModuloCena } from './tipos';

/** A small connected campus, built from geometry; no remote assets or personal data. */
export const montar: ModuloCena['montar'] = (target, root, ctx) => {
  const pointer = rastrearPonteiro(root);
  const campus = new Group();
  const packets: Array<{ mesh: Mesh; curve: CatmullRomCurve3; offset: number }> = [];
  const base = new Base(target, {
    camera: 'ortografica',
    tamanho: 7.5,
    aoFalhar: ctx.aoFalhar,
    aoQuadro: (dt, time) => {
      campus.rotation.y = suavizar(campus.rotation.y, -0.12 + pointer.estado.x * 0.13, dt, 3);
      campus.rotation.x = suavizar(campus.rotation.x, pointer.estado.y * 0.035, dt, 3);
      campus.position.y = Math.sin(time * 0.45) * 0.035;
      packets.forEach(({ mesh, curve, offset }) =>
        mesh.position.copy(curve.getPointAt((time * 0.07 + offset) % 1)),
      );
    },
  });
  base.camera.position.set(9, 9, 12);
  base.camera.lookAt(0, 0, 0);
  base.cena.add(new AmbientLight(ctx.cor('surface'), 2));
  const key = new DirectionalLight(ctx.cor('surface'), 3.3);
  key.position.set(3, 8, 5);
  base.cena.add(key);
  const rim = new DirectionalLight(ctx.cor('brand-cyan'), 2);
  rim.position.set(-5, 3, -2);
  base.cena.add(rim);
  const material = (token: string, roughness = 0.35, metalness = 0.08) =>
    new MeshStandardMaterial({ color: ctx.cor(token), roughness, metalness });
  const floor = new Mesh(new BoxGeometry(7.1, 0.2, 4.8), material('home-navy', 0.45, 0.25));
  floor.position.y = -0.28;
  campus.add(floor);
  const outline = new LineSegments(
    new EdgesGeometry(floor.geometry),
    new LineBasicMaterial({ color: ctx.cor('brand-blue'), transparent: true, opacity: 0.7 }),
  );
  outline.position.copy(floor.position);
  campus.add(outline);
  const terrace = new Mesh(new BoxGeometry(6.75, 0.055, 4.45), material('violet-tint', 0.5));
  terrace.position.y = -0.15;
  campus.add(terrace);
  const windowGeo = new BoxGeometry(0.2, 0.22, 0.025);
  const windowMat = material('brand-blue', 0.25, 0.3);
  const block = (x: number, z: number, w: number, d: number, h: number, token: string) => {
    const group = new Group();
    group.position.set(x, 0, z);
    const body = new Mesh(new BoxGeometry(w, h, d), material(token));
    body.position.y = h / 2 - 0.1;
    group.add(body);
    const roof = new Mesh(new BoxGeometry(w + 0.08, 0.08, d + 0.08), material('surface'));
    roof.position.y = h - 0.04;
    group.add(roof);
    const band = new Mesh(new BoxGeometry(w + 0.02, 0.09, d + 0.02), material('brand-violet'));
    band.position.y = h - 0.2;
    group.add(band);
    const cols = Math.max(2, Math.floor(w / 0.42));
    const rows = Math.max(1, Math.floor((h - 0.2) / 0.4));
    for (let row = 0; row < rows; row++)
      for (let col = 0; col < cols; col++) {
        const win = new Mesh(windowGeo, windowMat);
        win.position.set(-w / 2 + ((col + 0.5) * w) / cols, 0.2 + row * 0.38, d / 2 + 0.02);
        group.add(win);
      }
    campus.add(group);
    return group;
  };
  block(-2.15, -0.85, 1.45, 1.8, 1.2, 'home-lavender');
  block(0.1, -1.3, 2.7, 0.9, 0.85, 'cyan-tint');
  block(2.35, -0.7, 1.1, 2.1, 1.55, 'home-lavender');
  block(-2.05, 1.15, 1.65, 0.85, 0.65, 'cyan-tint');
  block(1.25, 1.25, 2.5, 0.8, 0.55, 'home-lavender');
  const connector = new Mesh(new BoxGeometry(2.1, 0.12, 0.5), material('brand-blue'));
  connector.position.set(-0.1, 0.58, -0.65);
  campus.add(connector);
  for (const x of [-0.95, 0.75]) {
    const pillar = new Mesh(new BoxGeometry(0.07, 0.65, 0.07), material('line-strong', 0.3, 0.4));
    pillar.position.set(x, 0.2, -0.65);
    campus.add(pillar);
  }
  const center = new Mesh(new BoxGeometry(1.2, 0.16, 1.15), material('brand-blue'));
  center.position.set(0.05, -0.03, 0.4);
  campus.add(center);
  const logo = texturaDeCanvas(512, 512, (c) => {
    c.fillStyle = ctx.cor('brand-blue');
    c.fillRect(0, 0, 512, 512);
    desenharSimbolo(c, ctx.cor, 256, 230, 330);
    c.fillStyle = ctx.cor('home-navy');
    c.textAlign = 'center';
    c.font = `700 40px ${ctx.fontes.texto}`;
    c.fillText('ESCOLA', 256, 405);
  });
  const tile = new Mesh(new PlaneGeometry(1.17, 1.12), new MeshBasicMaterial({ map: logo }));
  tile.rotation.x = -Math.PI / 2;
  tile.position.set(0.05, 0.06, 0.4);
  campus.add(tile);
  const ring = new Mesh(
    new TorusGeometry(0.92, 0.012, 6, 64),
    new MeshBasicMaterial({ color: ctx.cor('brand-violet') }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0.05, -0.11, 0.35);
  campus.add(ring);
  const points = [
    new Vector3(-2, 1.25, -0.8),
    new Vector3(0, 1.8, -1.1),
    new Vector3(2.35, 1.6, -0.6),
    new Vector3(2, 1.5, 1.1),
    new Vector3(0, 0.5, 0.6),
  ];
  for (let i = 0; i < 3; i++) {
    const curve = new CatmullRomCurve3([
      points[i]!,
      new Vector3((points[i]!.x + points[i + 1]!.x) / 2, 2.1, points[i]!.z),
      points[i + 1]!,
    ]);
    const tube = new Mesh(
      new TubeGeometry(curve, 30, 0.012, 5, false),
      new MeshBasicMaterial({ color: ctx.cor('brand-blue'), transparent: true, opacity: 0.65 }),
    );
    campus.add(tube);
    const packet = new Mesh(
      new SphereGeometry(0.048, 10, 8),
      new MeshBasicMaterial({ color: ctx.cor('surface') }),
    );
    campus.add(packet);
    packets.push({ mesh: packet, curve, offset: i / 3 });
  }
  // Ground routes are geometry, not a full-screen grid or a post-processing effect.
  const routes = new BufferGeometry().setFromPoints([
    new Vector3(-3, -0.11, 0.25),
    new Vector3(-0.9, -0.11, 0.25),
    new Vector3(0.8, -0.11, 0.25),
    new Vector3(3, -0.11, 0.25),
  ]);
  campus.add(new LineSegments(routes, new LineBasicMaterial({ color: ctx.cor('brand-violet') })));
  const fit = () => campus.scale.setScalar(root.clientWidth < 600 ? 0.8 : 1);
  const resize = new ResizeObserver(fit);
  resize.observe(root);
  fit();
  base.cena.add(campus);
  base.desenhar();
  return {
    pausar: () => base.pausar(),
    retomar: () => base.retomar(),
    destruir: () => {
      resize.disconnect();
      pointer.parar();
      base.destruir();
    },
  };
};
