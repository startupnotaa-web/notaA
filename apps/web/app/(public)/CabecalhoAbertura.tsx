'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { GraduationCap as CapPhosphor, ChalkboardTeacher, Buildings, Bank } from '@phosphor-icons/react';
import { NotaASimbolo } from '@notaa/ui';
import styles from './home.module.css';

const AMBIENTES = [
  { href: '/aluno', ambiente: 'aluno', nome: 'Aluno', descricao: 'Trilhas, simulados e redação', Icone: CapPhosphor },
  { href: '/professores', ambiente: 'professor', nome: 'Professor', descricao: 'Turmas, aulas e acompanhamento', Icone: ChalkboardTeacher },
  { href: '/escola', ambiente: 'escola', nome: 'Escola', descricao: 'Boletins, médias e frequência', Icone: Buildings },
  { href: '/faculdade', ambiente: 'faculdade', nome: 'Faculdade', descricao: 'Preparação para o ENADE', Icone: Bank },
];

const SECOES = [
  { href: '#possibilidades', nome: 'Conexões' },
  { href: '#base', nome: 'Proposta' },
  { href: '#perguntas', nome: 'Dúvidas' },
];

export function CabecalhoAbertura() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuAberto, setMenuAberto] = useState(false);
  const [ambientesAberto, setAmbientesAberto] = useState(false);
  const [navbarRecolhida, setNavbarRecolhida] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const navegandoPorAncora = useRef(false);
  const fimDaAncora = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const gatilhoAmbientes = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (pathname === '/') return;
    const timer = window.setTimeout(() => {
      AMBIENTES.forEach(({ href }) => {
        if (href !== pathname) router.prefetch(href);
      });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  useEffect(() => {
    const retomarRolagemManual = () => {
      navegandoPorAncora.current = false;
      clearTimeout(fimDaAncora.current);
    };
    const teclaDeRolagem = (evento: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(evento.key)) retomarRolagemManual();
    };
    window.addEventListener('wheel', retomarRolagemManual, { passive: true });
    window.addEventListener('touchstart', retomarRolagemManual, { passive: true });
    window.addEventListener('keydown', teclaDeRolagem);
    return () => {
      clearTimeout(fimDaAncora.current);
      window.removeEventListener('wheel', retomarRolagemManual);
      window.removeEventListener('touchstart', retomarRolagemManual);
      window.removeEventListener('keydown', teclaDeRolagem);
    };
  }, []);

  useEffect(() => {
    if (!menuAberto && !ambientesAberto) return;
    function fecharComEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (ambientesAberto) {
          setAmbientesAberto(false);
          gatilhoAmbientes.current?.focus();
        } else {
          setMenuAberto(false);
          menuToggleRef.current?.focus();
        }
      }
    }
    function fecharAoClicarFora(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuAberto(false);
        setAmbientesAberto(false);
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)');
    function fecharNoDesktop() {
      setAmbientesAberto(false);
      if (desktop.matches) setMenuAberto(false);
    }
    document.addEventListener('keydown', fecharComEscape);
    document.addEventListener('pointerdown', fecharAoClicarFora);
    desktop.addEventListener('change', fecharNoDesktop);
    return () => {
      document.removeEventListener('keydown', fecharComEscape);
      document.removeEventListener('pointerdown', fecharAoClicarFora);
      desktop.removeEventListener('change', fecharNoDesktop);
    };
  }, [menuAberto, ambientesAberto]);

  useEffect(() => {
    let ultimaPosicao = window.scrollY;
    let deslocamentoAcumulado = 0;
    const telaCompacta = window.matchMedia('(max-width: 1023px)');

    function acompanharRolagem() {
      const posicaoAtual = window.scrollY;
      if (navegandoPorAncora.current) {
        setNavbarRecolhida(false);
        deslocamentoAcumulado = 0;
        ultimaPosicao = posicaoAtual;
        clearTimeout(fimDaAncora.current);
        fimDaAncora.current = setTimeout(() => { navegandoPorAncora.current = false; }, 250);
        return;
      }
      const deslocamento = posicaoAtual - ultimaPosicao;
      if (Math.sign(deslocamento) !== Math.sign(deslocamentoAcumulado)) {
        deslocamentoAcumulado = 0;
      }

      if (telaCompacta.matches || menuAberto || ambientesAberto || posicaoAtual < 96 || headerRef.current?.querySelector(':focus-visible')) {
        setNavbarRecolhida(false);
        deslocamentoAcumulado = 0;
      } else {
        deslocamentoAcumulado += deslocamento;

        if (deslocamentoAcumulado > 8) {
          setNavbarRecolhida(true);
          deslocamentoAcumulado = 0;
        } else if (deslocamentoAcumulado < -12) {
          setNavbarRecolhida(false);
          deslocamentoAcumulado = 0;
        }
      }

      ultimaPosicao = posicaoAtual;
    }

    window.addEventListener('scroll', acompanharRolagem, { passive: true });
    telaCompacta.addEventListener('change', acompanharRolagem);
    return () => {
      window.removeEventListener('scroll', acompanharRolagem);
      telaCompacta.removeEventListener('change', acompanharRolagem);
    };
  }, [menuAberto, ambientesAberto]);

  const fecharMenus = () => { setMenuAberto(false); setAmbientesAberto(false); };
  const navegarParaSecao = (evento: MouseEvent<HTMLAnchorElement>) => {
    if (evento.defaultPrevented || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    navegandoPorAncora.current = true;
    clearTimeout(fimDaAncora.current);
    fimDaAncora.current = setTimeout(() => { navegandoPorAncora.current = false; }, 6000);
    setNavbarRecolhida(false);
    fecharMenus();
  };
  const botaoAmbientes = (id: string) => (
    <button type="button" className={styles.notaAmbientesToggle} aria-expanded={ambientesAberto} aria-controls={id}
      onClick={(evento) => { gatilhoAmbientes.current = evento.currentTarget; setAmbientesAberto((valor) => !valor); }}
      onKeyDown={(evento) => {
        if (evento.key !== 'ArrowDown') return;
        evento.preventDefault();
        gatilhoAmbientes.current = evento.currentTarget;
        setAmbientesAberto(true);
        requestAnimationFrame(() => document.getElementById(id)?.querySelector('a')?.focus());
      }}>
      Ambientes <ChevronDown size={15} aria-hidden="true" />
    </button>
  );
  const listaAmbientes = (id: string) => ambientesAberto && (
    <div id={id} className={styles.notaAmbientesPanel}>
      <p className={styles.notaDropdownLabel}>ESCOLHA SEU AMBIENTE</p>
      {AMBIENTES.map(({ href, ambiente, nome, descricao, Icone }) => (
        <Link
          href={href}
          key={href}
          data-ambiente={ambiente}
          className={styles.notaAmbienteItem}
          prefetch={pathname !== '/'}
          target={pathname === '/' ? undefined : '_blank'}
          rel={pathname === '/' ? undefined : 'noopener noreferrer'}
          onPointerEnter={() => { if (pathname !== '/') router.prefetch(href); }}
          onFocus={() => { if (pathname !== '/') router.prefetch(href); }}
          onClick={fecharMenus}
        >
          <span className={styles.notaAmbienteIcon}><Icone size={21} weight="duotone" aria-hidden="true" /></span>
          <span className={styles.notaAmbienteCopy}><strong>{nome}</strong><small>{descricao}</small></span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
  const secoesMobile = SECOES.map(({ href, nome }) => (
    <a key={href} className={styles.notaMobileLink} href={pathname === '/' ? href : `/${href}`} onClick={navegarParaSecao}>
      {nome}<ArrowUpRight size={16} aria-hidden="true" />
    </a>
  ));

  return (
    <header
      ref={headerRef}
      onBlurCapture={(evento) => {
        if (evento.relatedTarget instanceof Node && !evento.currentTarget.contains(evento.relatedTarget)) fecharMenus();
      }}
      data-menu-aberto={menuAberto || ambientesAberto}
      className={`${styles.notaHeader} ${navbarRecolhida ? styles.notaHeaderHidden : ''}`}
    >
      <div className={styles.notaHeaderInner}>
        <Link href="/" aria-label="Nota A, página inicial" className={styles.notaBrand}>
          <NotaASimbolo className={styles.notaBrandSymbol} />
          <span>Nota A</span>
        </Link>

        <nav className={styles.notaNavigation} aria-label="Navegação principal">
          {SECOES.map(({ href, nome }) => <a key={href} className={styles.notaNavigationLink} href={pathname === '/' ? href : `/${href}`} onClick={navegarParaSecao}>{nome}</a>)}
          <div className={styles.notaAmbientesWrap}>
            {botaoAmbientes('nota-ambientes-desktop')}
            {listaAmbientes('nota-ambientes-desktop')}
          </div>
        </nav>

        <div className={styles.notaHeaderActions}>
          <Link className={styles.notaLogin} href="/login">Entrar</Link>
          <Link
            className={styles.notaSignup}
            href="/cadastro"
            prefetch={pathname !== '/'}
            target={pathname === '/' ? undefined : '_blank'}
            rel={pathname === '/' ? undefined : 'noopener noreferrer'}
            onPointerEnter={() => { if (pathname !== '/') router.prefetch('/cadastro'); }}
            onFocus={() => { if (pathname !== '/') router.prefetch('/cadastro'); }}
          >
            Criar conta <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          ref={menuToggleRef}
          className={styles.notaMenuToggle}
          type="button"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="nota-menu-mobile"
          onClick={() => { setMenuAberto((aberto) => !aberto); setAmbientesAberto(false); }}
        >
          <span />
          <span />
        </button>

        {menuAberto && (
          <nav id="nota-menu-mobile" className={styles.notaMobilePanel} aria-label="Menu principal">
            <div className={styles.notaMobileLinks}>
              {pathname !== '/' && secoesMobile}
              <div className={styles.notaMobileAmbientes}>
                {botaoAmbientes('nota-ambientes-mobile')}
                {listaAmbientes('nota-ambientes-mobile')}
              </div>
              {pathname === '/' && secoesMobile}
            </div>
            <div className={styles.notaMobileActions}>
              <Link className={styles.notaMobileLogin} href="/login" onClick={fecharMenus}>Entrar</Link>
              <Link
                className={styles.notaSignup}
                href="/cadastro"
                prefetch={pathname !== '/'}
                target={pathname === '/' ? undefined : '_blank'}
                rel={pathname === '/' ? undefined : 'noopener noreferrer'}
                onPointerEnter={() => { if (pathname !== '/') router.prefetch('/cadastro'); }}
                onFocus={() => { if (pathname !== '/') router.prefetch('/cadastro'); }}
                onClick={fecharMenus}
              >
                Criar conta <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
