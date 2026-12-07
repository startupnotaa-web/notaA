export type Context = { revert: () => void };

export type Engine = {
  registerPlugin: (plugin: object) => void;
  context: (fn: () => void, root: Element) => Context;
  from: (target: object, vars: Record<string, unknown>) => unknown;
  fromTo: (target: object, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
  to: (target: object, vars: Record<string, unknown>) => unknown;
  ticker: {
    add: (fn: (time: number) => void) => void;
    remove: (fn: (time: number) => void) => void;
  };
};

export type MotionControl = { cancel: () => void };

type MotionEngine = {
  animate: (
    target: Element | Element[],
    values: Record<string, unknown>,
    options: Record<string, unknown>,
  ) => MotionControl;
  hover: (target: Element[], callback: (el: Element) => () => void) => () => void;
};

export type SmoothScroll = {
  destroy: () => void;
  raf: (time: number) => void;
  on: (event: string, callback: () => void) => void;
  off: (event: string, callback: () => void) => void;
};

type BrowserAnimation = {
  gsap?: Engine;
  ScrollTrigger?: { refresh: () => void; update: () => void };
  Motion?: MotionEngine;
  Lenis?: new (options: Record<string, unknown>) => SmoothScroll;
};

const bibliotecas = {
  gsap: 'gsap',
  ScrollTrigger: 'ScrollTrigger',
  motion: 'Motion',
  lenis: 'Lenis',
} as const;

const scripts = new Map<keyof typeof bibliotecas, Promise<void>>();

export function animacoesDoNavegador() {
  return window as unknown as BrowserAnimation;
}

function carregarScript(nome: keyof typeof bibliotecas) {
  const disponivel = () => Boolean(animacoesDoNavegador()[bibliotecas[nome]]);
  if (disponivel()) return Promise.resolve();

  const pendente = scripts.get(nome);
  if (pendente) return pendente;

  const caminho = `/vendor/${nome}.min.js`;
  const existente = document.querySelector<HTMLScriptElement>(`script[src="${caminho}"]`);
  const script = existente ?? document.createElement('script');
  const carregando = new Promise<void>((resolve, reject) => {
    const falhou = () => {
      scripts.delete(nome);
      script.remove();
      reject(new Error(`Biblioteca de animação indisponível: ${nome}`));
    };
    script.addEventListener('load', () => {
      script.removeEventListener('error', falhou);
      if (disponivel()) resolve();
      else falhou();
    }, { once: true });
    script.addEventListener('error', falhou, { once: true });

    if (!existente) {
      script.src = caminho;
      script.async = true;
      document.head.appendChild(script);
    }
  });
  scripts.set(nome, carregando);
  return carregando;
}

export async function carregarGsap() {
  await carregarScript('gsap');
  await carregarScript('ScrollTrigger');
  const { gsap, ScrollTrigger } = animacoesDoNavegador();
  gsap!.registerPlugin(ScrollTrigger!);
  return gsap!;
}

export async function carregarMotion() {
  await carregarScript('motion');
  return animacoesDoNavegador().Motion!;
}

export async function carregarLenis() {
  await carregarScript('lenis');
  return animacoesDoNavegador().Lenis!;
}
