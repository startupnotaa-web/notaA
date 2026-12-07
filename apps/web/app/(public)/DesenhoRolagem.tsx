'use client';

import { useEffect, useId, useRef } from 'react';
import styles from './desenho-rolagem.module.css';

type Vars = Record<string, unknown>;
interface Timeline {
  to: (target: object, vars: Vars, position?: number) => Timeline;
  set: (target: object, vars: Vars, position?: number) => Timeline;
  kill: () => void;
  scrollTrigger?: { kill: () => void };
}
interface Gsap {
  registerPlugin: (...plugins: object[]) => void;
  set: (target: object, vars: Vars) => void;
  timeline: (vars: Vars) => Timeline;
}
type EngineWindow = Window & {
  gsap?: Gsap;
  ScrollTrigger?: { refresh: () => void };
  MotionPathPlugin?: object;
  DrawSVGPlugin?: object;
};

let loading: Promise<Gsap> | undefined;
function loadEngine() {
  if (loading) return loading;
  loading = (async () => {
    const w = window as EngineWindow;
    const script = (name: string) => new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(`script[src="/vendor/${name}.min.js"]`);
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error(`Falha ao carregar ${name}`)), { once: true });
        return;
      }
      const element = document.createElement('script');
      element.src = `/vendor/${name}.min.js`;
      element.onload = () => resolve();
      element.onerror = () => { element.remove(); reject(new Error(`Falha ao carregar ${name}`)); };
      document.head.appendChild(element);
    });
    if (!w.gsap) await script('gsap');
    for (const name of ['ScrollTrigger', 'MotionPathPlugin', 'DrawSVGPlugin'] as const) {
      if (!w[name]) await script(name);
    }
    if (!w.gsap || !w.ScrollTrigger || !w.MotionPathPlugin || !w.DrawSVGPlugin) throw new Error('Motor de desenho indisponível');
    w.gsap.registerPlugin(w.ScrollTrigger, w.MotionPathPlugin, w.DrawSVGPlugin);
    return w.gsap;
  })().catch((error: unknown) => { loading = undefined; throw error; });
  return loading;
}

const NS = 'http://www.w3.org/2000/svg';
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** All drawings share one scroll clock. The SVG tip is exactly the local origin. */
export function DesenhoRolagem() {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, '');

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.closest<HTMLElement>('[data-pencil-page]');
    const ink = svg?.querySelector<SVGGElement>('[data-ink]');
    const pencil = svg?.querySelector<SVGGElement>('[data-pencil]');
    const safeMask = svg?.querySelector<SVGGElement>('[data-safe-mask]');
    if (!svg || !host || !ink || !pencil || !safeMask) return;
    const preference = window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)');
    let disposed = false;
    let timer = 0;
    let timeline: Timeline | undefined;
    let engine: Gsap | undefined;
    let lastSize = '';

    const rebuild = () => {
      if (disposed || !engine) return;
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      ink.replaceChildren();
      safeMask.replaceChildren();
      engine.set(pencil, { opacity: 0 });
      pencil.removeAttribute('transform');
      if (preference.matches) return;
      const base = host.getBoundingClientRect();
      const width = host.clientWidth;
      const height = host.offsetHeight;
      const mobile = width < 768;
      const scale = mobile ? 0.49 : 0.72;
      pencil.querySelector('[data-pencil-body]')?.setAttribute('transform', `scale(${mobile ? .56 : .8})`);
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      lastSize = `${width}:${height}:${window.innerHeight}`;
      const box = (selector: string) => {
        const el = host.querySelector(selector);
        const r = el?.getBoundingClientRect();
        return r ? { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height } : undefined;
      };
      // Protect content from ink; the pencil itself stays whole in the foreground.
      host.querySelectorAll('h1,h2,h3,p,a,button,input,textarea,select,summary,dt,dd,[data-conexoes-palco],[data-notaa-footer-shell]').forEach((element) => {
        const r = element.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const cutout = document.createElementNS(NS, 'rect');
        cutout.setAttribute('x', String(r.left - base.left - 9));
        cutout.setAttribute('y', String(r.top - base.top - 9));
        cutout.setAttribute('width', String(r.width + 18));
        cutout.setAttribute('height', String(r.height + 18));
        cutout.setAttribute('rx', '9');
        cutout.setAttribute('fill', 'black');
        safeMask.appendChild(cutout);
      });

      const drawings: { d: string; y: number; color: string }[] = [];
      const add = (x: number, y: number, d: string, color = 'var(--brand-violet)') => {
        // Bake coordinates into the path: MotionPath and DrawSVG use the same space.
        const transformed = d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, a: string, b: string) => `${(x + Number(a) * scale).toFixed(2)} ${(y + Number(b) * scale).toFixed(2)}`);
        drawings.push({ d: transformed, y, color });
      };
      const connections = box('#possibilidades');
      const guide = box('#ambientes');
      const guideTitle = box('#como-titulo');
      const guideText = box('#como-titulo + p');
      const impact = box('#base');
      const faq = box('#perguntas');
      const manifesto = box('[aria-labelledby="manifesto"]');
      // Loose double underline, with a little arrow lifting off its final stroke.
      if (manifesto) add(width * .67, manifesto.y + 160, 'M 0 20 C 40 9 95 26 150 13 S 210 4 230 10 M 8 33 C 65 23 120 39 174 25', 'var(--brand-blue)');
      if (connections) add(mobile ? 18 : width * .08, connections.y + 37, 'M 0 44 C 30 64 86 51 98 17 C 102 5 90 0 82 8 C 74 17 91 28 112 13 M 99 1 Q 109 8 116 12 Q 110 20 105 26');
      if (guide) {
        // Reserve space for the whole checkmark above both introductory texts.
        const textTop = Math.min(guideTitle?.y ?? Infinity, guideText?.y ?? Infinity);
        const y = Math.min(guide.y - 16, textTop - 65 * scale - 24);
        const x = clamp(guideText ? guideText.x + guideText.w / 2 - 45 * scale : width * .7, 24, width - 150 * scale);
        add(x, y, 'M 0 12 C 25 -6 63 -8 85 12 C 109 36 92 62 65 65 C 33 70 13 49 18 26 C 20 15 25 9 33 6 M 42 31 Q 50 38 55 43 Q 69 23 79 17', 'var(--brand-blue)');
      }
      if (impact && !mobile) add(28, impact.y + impact.h * .52, 'M 4 20 Q 23 6 42 20 Q 64 8 81 22 L 77 85 Q 57 72 42 83 Q 24 70 6 80 Z M 42 20 Q 39 54 42 83', 'var(--home-lavender-end)');
      if (faq) {
        // A handwritten orbit / spark in the wide gutters, clear of the accordion.
        add(mobile ? 16 : width * .07, faq.y + (mobile ? 92 : 250), 'M 18 32 C -8 6 7 -11 31 0 C 58 12 84 54 73 70 C 57 91 19 66 8 39 C -1 15 32 11 62 29 M 76 4 Q 72 18 61 20 Q 76 22 79 35 Q 81 20 95 16 Q 82 17 76 4', 'var(--primary)');
        if (!mobile) add(width - 170, faq.y + Math.min(faq.h * .61, 560), 'M 3 32 Q 19 13 40 19 Q 63 26 55 48 Q 43 69 20 57 Q -1 46 3 32 M 16 37 Q 25 43 28 48 Q 40 29 48 26 M 68 11 Q 76 0 80 -3 M 80 24 Q 92 19 99 20', 'var(--brand-blue)');
      }
      drawings.sort((a, b) => a.y - b.y);
      const total = Math.max(1, height - window.innerHeight);
      timeline = engine.timeline({ scrollTrigger: { trigger: host, start: 'top top', end: () => `+=${Math.max(1, host.offsetHeight - window.innerHeight)}`, scrub: .9, invalidateOnRefresh: true } });
      const clock = { progress: 0 };
      timeline.to(clock, { progress: 1, duration: total, ease: 'none' }, 0);
      drawings.forEach((drawing, index) => {
        const start = clamp(drawing.y - window.innerHeight * .82, 0, total - 1);
        const next = drawings[index + 1];
        const nextStart = next ? next.y - window.innerHeight * .82 : total;
        const duration = Math.max(1, Math.min(window.innerHeight * .7, nextStart - start - 35, total - start));
        const strokes = (drawing.d.match(/M[^M]+/g) ?? []).map((d) => {
          const path = document.createElementNS(NS, 'path');
          path.setAttribute('d', d);
          path.setAttribute('stroke', drawing.color);
          path.setAttribute('stroke-width', mobile ? '2.2' : '3.2');
          path.setAttribute('opacity', '.78');
          ink.appendChild(path);
          engine!.set(path, { drawSVG: '0% 0%' });
          return { path, length: path.getTotalLength() };
        });
        const totalLength = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
        const lift = 22;
        const drawingTime = Math.max(1, duration - lift * (strokes.length - 1));
        let cursor = start;
        strokes.forEach(({ path, length }) => {
          const strokeTime = drawingTime * length / totalLength;
          const progress = { value: 0 };
          const pose = { x: 0, y: 0 };
          timeline!.set(pencil, { opacity: 0 }, cursor);
          timeline!.to(pencil, { opacity: 1, duration: Math.min(8, strokeTime * .12) }, cursor);
          timeline!.to(path, { drawSVG: '0% 100%', duration: strokeTime, ease: 'none' }, cursor);
          timeline!.to(pose, { motionPath: { path, autoRotate: false, resolution: 80 }, duration: strokeTime, ease: 'none' }, cursor);
          // Native arc-length sampling removes even subpixel plugin approximation drift.
          timeline!.to(progress, { value: 1, duration: strokeTime, ease: 'none', onUpdate: () => {
            const point = path.getPointAtLength(progress.value * length);
            // Keep the barrel leaning right; only the tip follows the curve.
            pencil.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(28)`);
          } }, cursor);
          timeline!.to(pencil, { opacity: 0, duration: lift * .65 }, cursor + strokeTime);
          cursor += strokeTime + lift;
        });
      });
      (window as EngineWindow).ScrollTrigger?.refresh();
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (`${host.clientWidth}:${host.offsetHeight}:${window.innerHeight}` !== lastSize) rebuild();
      }, 150);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(host);
    window.addEventListener('resize', schedule, { passive: true });
    const changePreference = () => {
      lastSize = '';
      if (engine) rebuild();
      else if (!preference.matches) {
        loadEngine().then((gsap) => {
          if (disposed || engine) return;
          engine = gsap;
          rebuild();
        }).catch(() => { /* Decoration fails closed; content stays usable. */ });
      }
    };
    preference.addEventListener('change', changePreference);
    changePreference();
    document.fonts.ready.then(() => { if (!disposed) { lastSize = ''; schedule(); } });
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', changePreference);
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
    };
  }, []);

  return (
    <div className={styles.layer} aria-hidden="true">
      <svg ref={ref} className={styles.canvas} focusable="false">
        <defs>
          <linearGradient id={`${id}-paint`} x1="-8" x2="8" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--home-navy)" /><stop offset=".24" stopColor="var(--brand-violet)" /><stop offset=".4" stopColor="var(--home-lavender)" /><stop offset=".52" stopColor="var(--brand-violet)" /><stop offset=".8" stopColor="var(--primary-hover)" /><stop offset="1" stopColor="var(--home-navy)" />
          </linearGradient>
          <linearGradient id={`${id}-metal`} x1="-8" x2="8" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--ink-muted)" /><stop offset=".3" stopColor="var(--cyan-tint)" /><stop offset=".5" stopColor="var(--on-primary)" /><stop offset=".7" stopColor="color-mix(in srgb, var(--ink-muted), var(--on-primary) 55%)" /><stop offset="1" stopColor="var(--ink-muted)" />
          </linearGradient>
          <linearGradient id={`${id}-wood`} x1="-8" x2="8" gradientUnits="userSpaceOnUse">
            <stop stopColor="color-mix(in srgb, var(--enem-yellow), var(--ink) 40%)" /><stop offset=".45" stopColor="color-mix(in srgb, var(--enem-yellow), var(--enem-pink) 35%)" /><stop offset="1" stopColor="color-mix(in srgb, var(--enem-yellow), var(--ink) 30%)" />
          </linearGradient>
          <filter id={`${id}-shadow`} x="-100%" y="-20%" width="350%" height="150%"><feDropShadow dx="3" dy="5" stdDeviation="3" floodColor="var(--home-navy)" floodOpacity=".24" /></filter>
          <pattern id={`${id}-grain`} width="3" height="5" patternUnits="userSpaceOnUse"><path d="M .4 0 V 2 M 2 3 V 5" stroke="var(--on-primary)" strokeWidth=".3" opacity=".13" /></pattern>
          <mask id={`${id}-safe`} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect width="100%" height="100%" fill="white" /><g data-safe-mask /></mask>
        </defs>
        <g mask={`url(#${id}-safe)`}>
          <g data-ink className={styles.ink} />
        </g>
        <g data-pencil className={styles.pencil}>
            <g data-pencil-body filter={`url(#${id}-shadow)`}>
              <path d="M -8 -144 Q -8 -151 0 -151 Q 8 -151 8 -144 L 8 -132 L -8 -132 Z" fill="var(--home-lavender-end)" />
              <path d="M -5 -145 Q -5 -149 0 -149 L 0 -134 L -5 -134 Z" fill="var(--home-lavender)" opacity=".65" />
              <path d="M -8 -135 L 8 -135 L 8 -119 L -8 -119 Z" fill={`url(#${id}-metal)`} />
              <path d="M -8 -132 H 8 M -8 -129 H 8 M -8 -123 H 8" stroke="var(--ink-muted)" strokeWidth=".6" opacity=".55" />
              <path d="M -8 -119 L 8 -119 L 8 -25 L 4 -20 L 0 -24 L -4 -20 L -8 -25 Z" fill={`url(#${id}-paint)`} />
              <path d="M -8 -119 L 8 -119 L 8 -25 L 4 -20 L 0 -24 L -4 -20 L -8 -25 Z" fill={`url(#${id}-grain)`} />
              <path d="M -5 -118 L -5 -28" stroke="var(--home-lavender)" strokeWidth=".6" opacity=".55" />
              <path d="M -8 -25 L -4 -20 L 0 -24 L 4 -20 L 8 -25 L 0 0 Z" fill={`url(#${id}-wood)`} />
              <path d="M -3 -9 L 0 0 L 3 -9 Q 0 -7 -3 -9" fill="var(--ink)" />
              <path d="M -1 -8 L 0 -1" stroke="var(--ink-muted)" strokeWidth=".6" />
              <text x="0" y="-64" transform="rotate(-90 0 -64)" fill="var(--violet-tint)" fontSize="4.6" fontFamily="Arial,sans-serif" letterSpacing="1" textAnchor="middle">NOTA A · HB</text>
            </g>
        </g>
      </svg>
    </div>
  );
}
