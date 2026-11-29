'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { NotaASimbolo } from '@notaa/ui';
import styles from './home.module.css';

const AMBIENTES = [
  { href: '/aluno', nome: 'Aluno' },
  { href: '/professores', nome: 'Professor' },
  { href: '/escola', nome: 'Escola' },
  { href: '/faculdade', nome: 'Faculdade' },
];

export function CabecalhoAbertura() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [navbarRecolhida, setNavbarRecolhida] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ultimaPosicao = window.scrollY;
    let deslocamentoAcumulado = 0;

    function acompanharRolagem() {
      const posicaoAtual = window.scrollY;
      const deslocamento = posicaoAtual - ultimaPosicao;

      if (menuAberto || posicaoAtual < 96 || headerRef.current?.contains(document.activeElement)) {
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
    return () => window.removeEventListener('scroll', acompanharRolagem);
  }, [menuAberto]);

  return (
    <header
      ref={headerRef}
      data-menu-aberto={menuAberto}
      className={`${styles.notaHeader} ${navbarRecolhida ? styles.notaHeaderHidden : ''}`}
    >
      <div className={styles.notaHeaderInner}>
        <Link href="/" aria-label="Nota A, página inicial" className={styles.notaBrand}>
          <NotaASimbolo className={styles.notaBrandSymbol} />
          <span>Nota A</span>
        </Link>

        <nav className={styles.notaNavigation} aria-label="Ambientes do Nota A">
          {AMBIENTES.map(({ href, nome }) => (
            <Link key={href} className={styles.notaNavigationLink} href={href}>
              {nome}
            </Link>
          ))}
        </nav>

        <div className={styles.notaHeaderActions}>
          <Link className={styles.notaLogin} href="/login">Entrar</Link>
          <Link className={styles.notaSignup} href="/cadastro">Criar conta</Link>
        </div>

        <button
          className={styles.notaMenuToggle}
          type="button"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="nota-menu-mobile"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span />
          <span />
        </button>

        {menuAberto && (
          <nav id="nota-menu-mobile" className={styles.notaMobilePanel} aria-label="Menu principal">
            {AMBIENTES.map(({ href, nome }) => (
              <Link key={href} className={styles.notaMobileLink} href={href} onClick={() => setMenuAberto(false)}>
                {nome}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <div className={styles.notaMobileActions}>
              <Link className={styles.notaMobileLogin} href="/login" onClick={() => setMenuAberto(false)}>Entrar</Link>
              <Link className={styles.notaSignup} href="/cadastro" onClick={() => setMenuAberto(false)}>Criar conta</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
