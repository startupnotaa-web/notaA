'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Lightbulb, PencilLine, Sparkles, MessagesSquare, RotateCcw, MoveUpRight } from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import styles from './conexoes.module.css';

const IDEIAS = [
  { nome: 'Curiosidade', curto: 'E se…?', titulo: 'Toda descoberta começa com uma pergunta.', texto: 'Nem tudo precisa fazer sentido de primeira. Um novo jeito de olhar pode abrir um novo caminho.', Icone: Lightbulb },
  { nome: 'Prática', curto: 'Mais uma vez.', titulo: 'Tentar de novo também é avançar.', texto: 'Aprender tem espaço para rascunhos, erros e novas tentativas. A próxima pode ser diferente.', Icone: PencilLine },
  { nome: 'Descoberta', curto: 'Entendi!', titulo: 'Aquele momento em que tudo se conecta.', texto: 'Quando uma ideia encontra outra, o que parecia complicado começa a ganhar sentido.', Icone: Sparkles },
  { nome: 'Troca', curto: 'Vamos juntos.', titulo: 'Uma conversa pode mudar o caminho.', texto: 'Compartilhar uma dúvida ou explicar de outro jeito também faz parte de aprender.', Icone: MessagesSquare },
];

interface Movimento { kill: () => void }
interface Arrastavel { kill: () => void; applyBounds: () => void; update: () => void; endDrag: () => void }
interface Motor {
  registerPlugin: (plugin: object) => void;
  context: (setup: () => void, scope: HTMLElement) => { revert: () => void };
  from: (target: Element[], vars: Record<string, unknown>) => Movimento;
  to: (target: Element[], vars: Record<string, unknown>) => Movimento;
  killTweensOf: (target: Element[]) => void;
}
interface PluginArrastar { create: (target: Element, vars: Record<string, unknown>) => Arrastavel[] }
type Janela = Window & { gsap?: Motor; Draggable?: PluginArrastar };
let carregamento: Promise<{ motor: Motor; arrastar: PluginArrastar }> | undefined;

function carregarMotor() {
  if (carregamento) return carregamento;
  const janela = window as Janela;
  const script = (src: string) => new Promise<void>((resolve, reject) => {
    const elemento = document.createElement('script');
    elemento.src = src;
    elemento.async = true;
    elemento.onload = () => resolve();
    elemento.onerror = () => { elemento.remove(); reject(new Error('Animação indisponível')); };
    document.head.appendChild(elemento);
  });
  carregamento = (async () => {
    if (!janela.gsap) await script('/vendor/gsap.min.js');
    if (!janela.Draggable) await script('/vendor/Draggable.min.js');
    if (!janela.gsap || !janela.Draggable) throw new Error('Animação indisponível');
    janela.gsap.registerPlugin(janela.Draggable);
    return { motor: janela.gsap, arrastar: janela.Draggable };
  })().catch((erro: unknown) => { carregamento = undefined; throw erro; });
  return carregamento;
}

export function ConexoesHome() {
  const [ativa, setAtiva] = useState(0);
  const [permiteArraste, setPermiteArraste] = useState(false);
  const [arrastePronto, setArrastePronto] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const restaurarRef = useRef<() => void>(() => undefined);
  const ideia = IDEIAS[ativa] ?? IDEIAS[0]!;

  useEffect(() => {
    const ponteiroPreciso = window.matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)');
    const atualizar = () => {
      setPermiteArraste(ponteiroPreciso.matches);
      if (!ponteiroPreciso.matches) setArrastePronto(false);
    };
    atualizar();
    ponteiroPreciso.addEventListener('change', atualizar);
    return () => ponteiroPreciso.removeEventListener('change', atualizar);
  }, []);

  useEffect(() => {
    const secao = ref.current;
    const palco = secao?.querySelector<HTMLElement>('[data-conexoes-palco]');
    const centro = secao?.querySelector<HTMLElement>('[data-conexoes-centro]');
    if (!secao || !palco || !centro) return;
    const nos = Array.from(palco.querySelectorAll<HTMLButtonElement>('[data-conexoes-no]'));
    const linhas = Array.from(palco.querySelectorAll<SVGPathElement>('[data-conexoes-linha]'));
    const fluxos = Array.from(palco.querySelectorAll<SVGPathElement>('[data-conexoes-fluxo]'));
    let encerrado = false;
    let frame = 0;
    let motor: Motor | undefined;
    let contexto: { revert: () => void } | undefined;
    let entrada: { revert: () => void } | undefined;
    let visivel = false;
    let entrou = false;
    let animarEntrada: () => void = () => {};
    let arrastaveis: Arrastavel[] = [];
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');

    const atualizarLinhas = () => {
      frame = 0;
      const base = palco.getBoundingClientRect();
      const c = centro.getBoundingClientRect();
      const cx = c.left - base.left + c.width / 2;
      const cy = c.top - base.top + c.height / 2;
      nos.forEach((no, indice) => {
        const rect = no.getBoundingClientRect();
        const x = rect.left - base.left + rect.width / 2;
        const y = rect.top - base.top + rect.height / 2;
        const meio = (cx + x) / 2;
        const caminho = `M ${cx} ${cy} C ${meio} ${cy}, ${meio} ${y}, ${x} ${y}`;
        linhas[indice]?.setAttribute('d', caminho);
        fluxos[indice]?.setAttribute('d', caminho);
      });
    };
    const agendarLinhas = () => { if (!frame) frame = requestAnimationFrame(atualizarLinhas); };
    const tamanho = new ResizeObserver(() => {
      arrastaveis.forEach((item) => item.applyBounds());
      agendarLinhas();
    });
    tamanho.observe(palco);
    const visibilidade = new IntersectionObserver(([item]) => {
      if (!item) return;
      visivel = item.isIntersecting;
      secao.dataset.inView = String(visivel);
      if (visivel) animarEntrada();
    }, { threshold: 0.12 });
    visibilidade.observe(secao);
    atualizarLinhas();
    if (permiteArraste) void carregarMotor().then(({ motor: gsap, arrastar }) => {
      if (encerrado) return;
      motor = gsap;
      animarEntrada = () => {
        if (entrou || encerrado || movimentoReduzido.matches) return;
        entrou = true;
        entrada = gsap.context(() => {
          gsap.from(Array.from(palco.querySelectorAll('[data-conexoes-face]')), {
            scale: 0.8, opacity: 0, y: 20, stagger: 0.12, duration: 0.85, ease: 'back.out(1.15)',
          });
        }, secao);
      };
      contexto = gsap.context(() => {
        arrastaveis = nos.flatMap((no, indice) => arrastar.create(no, {
          type: 'x,y', bounds: palco, edgeResistance: 0.9, dragResistance: 0.08,
          dragClickables: true, minimumMovement: 8, zIndexBoost: false,
          cursor: 'grab', activeCursor: 'grabbing',
          onPress: () => { gsap.killTweensOf(nos); arrastaveis.forEach((item) => item.update()); },
          onDragStart: () => { setAtiva(indice); no.dataset.dragging = 'true'; },
          onDrag: agendarLinhas,
          onDragEnd: () => { delete no.dataset.dragging; agendarLinhas(); },
        }));
      }, secao);
      restaurarRef.current = () => {
        arrastaveis.forEach((item) => item.endDrag());
        nos.forEach((no) => { delete no.dataset.dragging; });
        gsap.killTweensOf(nos);
        gsap.to(nos, { x: 0, y: 0, duration: movimentoReduzido.matches ? 0 : 0.8,
          ease: 'power3.out', onUpdate: agendarLinhas,
          onComplete: () => { arrastaveis.forEach((item) => item.update()); agendarLinhas(); },
        });
      };
      setArrastePronto(true);
      if (visivel) animarEntrada();
      agendarLinhas();
    }).catch(() => { /* Selection works even if the optional drag library fails to load. */ });

    return () => {
      encerrado = true;
      cancelAnimationFrame(frame);
      tamanho.disconnect();
      visibilidade.disconnect();
      arrastaveis.forEach((item) => item.kill());
      motor?.killTweensOf(nos);
      contexto?.revert();
      entrada?.revert();
      delete secao.dataset.inView;
      restaurarRef.current = () => undefined;
    };
  }, [permiteArraste]);

  return (
    <section id="possibilidades" ref={ref} className={styles.section} aria-labelledby="conexoes-titulo" tabIndex={-1}>
      <div className={styles.intro}>
        <h2 id="conexoes-titulo">Aprender é fazer <span>conexões.</span></h2>
        <p className={styles.lead}>Uma pergunta encontra uma tentativa. Uma descoberta encontra alguém. E algo novo começa.</p>
      </div>
      <div className={styles.experiment}>
        <div data-conexoes-palco data-home-entrada className={styles.stage}>
          <svg className={styles.halo} viewBox="0 0 640 590" preserveAspectRatio="none" aria-hidden="true">
            <path d="M72 168C44 81 177 35 267 93S426 133 485 91S638 137 591 239S525 322 572 422S424 567 346 482S225 463 137 488S-8 367 78 305S91 227 72 168Z" />
            <path d="M-14 354C118 442 154 200 271 259S429 462 488 316S595 141 660 219" />
          </svg>
          <svg className={styles.connections} aria-hidden="true">
            {IDEIAS.map((item, indice) => <path key={item.nome} data-conexoes-linha data-active={ativa === indice} />)}
            {IDEIAS.map((item, indice) => <path key={`fluxo-${item.nome}`} data-conexoes-fluxo pathLength="1" className={styles.flow} data-active={ativa === indice} />)}
          </svg>
          <div className={styles.center} data-conexoes-centro data-idea={ativa} aria-hidden="true"><NotaASimbolo className={styles.logo} /><span>Nota A</span></div>
          {IDEIAS.map(({ nome, curto, Icone }, indice) => (
            <button key={nome} data-conexoes-no type="button" className={styles.node}
              aria-pressed={ativa === indice} aria-label={`Explorar ${nome}`} aria-controls="conexoes-mensagem"
              onClick={() => setAtiva(indice)}>
              <span data-conexoes-face className={styles.face}>
                <Icone size={29} strokeWidth={1.5} aria-hidden="true" />
                <strong>{nome}</strong><span>{curto}</span>
                {ativa === indice && <Check className={styles.selectedMark} aria-hidden="true" />}
              </span>
            </button>
          ))}
          <span className={styles.corner} aria-hidden="true"><MoveUpRight size={15} /> EXPLORE. CONECTE. DESCUBRA.</span>
        </div>
        {arrastePronto && (
          <div className={styles.controls}>
            <p>Arraste as ideias ou selecione uma para explorar.</p>
            <button type="button" onClick={() => restaurarRef.current()}><RotateCcw size={14} aria-hidden="true" /> Reorganizar</button>
          </div>
        )}
      </div>
      <div id="conexoes-mensagem" className={styles.message} aria-live="polite" aria-atomic="true">
        <div key={ativa} className={styles.messageContent}>
          <span className={styles.index}>{ideia.nome}</span>
          <h3>{ideia.titulo}</h3>
          <p>{ideia.texto}</p>
        </div>
      </div>
    </section>
  );
}
