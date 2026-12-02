'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-faculdade.module.css';

const IDEIAS = [
  {
    nome: 'Perguntar',
    linhas: ['eu olhasse', 'por outro', 'ângulo?'],
    detalhe: 'Toda descoberta começa com uma pergunta.',
  },
  {
    nome: 'Conectar',
    linhas: ['uma ideia', 'encontrasse', 'outra?'],
    detalhe: 'O que você aprende encontra novos sentidos.',
  },
  {
    nome: 'Aplicar',
    linhas: ['o que aprendi', 'ganhasse', 'o mundo?'],
    detalhe: 'Conhecimento também se constrói na prática.',
  },
] as const;

export function HeroFaculdade() {
  const [active, setActive] = useState(0);
  const ideia = IDEIAS[active]!;
  return (
    <section className={styles.hero} aria-labelledby="faculdade-titulo">
      <svg
        className={styles.background}
        data-fac-hero-flow
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1060-150C649 20 833 233 1190 204S1503 583 1152 664 923 987 1500 1000" />
        <path d="M1464 71C1139 61 1048 350 1295 370s290 326 68 475" />
      </svg>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span /> NOTA A / FACULDADE
          </p>
          <h1 id="faculdade-titulo">
            <span className={styles.mask}>
              <span data-fac-title>Aprender</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>abre</span>
            </span>
            <span className={styles.mask}>
              <span data-fac-title>
                <em>caminhos.</em>
              </span>
            </span>
          </h1>
          <p className={styles.description}>
            Da graduação para a vida. Estamos construindo uma proposta para conectar a preparação
            para o ENADE ao aprendizado ao longo do curso.
          </p>
          <div className={styles.actions} data-fac-intro>
            <a href="#proposta" className={styles.button}>
              Conhecer a proposta <ArrowUpRight size={19} />
            </a>
            <a href="#ideia" className={styles.secondary}>
              Explorar primeiro <ArrowDown size={16} />
            </a>
          </div>
          <p className={styles.copyNote}>O próximo passo também pode ser uma pergunta.</p>
        </div>
        <div className={styles.visual} data-fac-graphic>
          <span className={styles.handwritten}>A graduação é só o começo.</span>
          <svg
            className={styles.illustration}
            viewBox="0 0 620 570"
            role="img"
            aria-labelledby="faculdade-livro-titulo"
          >
            <title id="faculdade-livro-titulo">
              Livro aberto com ideias para continuar aprendendo. Explore as palavras nos botões
              abaixo.
            </title>
            <path
              className={styles.route}
              data-fac-ink
              pathLength="1"
              strokeDasharray="1"
              d="M23 303C-33 165 86 81 171 147s-11 134-66 79S112 47 277 63 473 169 560 94m-25-4 25 4-13 21"
            />
            <g className={styles.book} data-fac-piece>
              <path
                d="M58 263C157 232 246 243 310 282c64-39 153-50 252-19v221c-99-29-188-16-252 17-64-33-153-46-252-17Z"
                fill="var(--home-navy)"
              />
              <path
                d="M68 252C160 225 251 235 310 274c59-39 150-49 242-22v218c-98-22-183-12-242 22-59-34-144-44-242-22Z"
                fill="var(--home-lavender-end)"
              />
              <path
                d="M79 237C161 217 255 227 310 268v215c-66-38-147-46-231-27Z"
                fill="var(--home-white)"
              />
              <path
                d="M310 268c55-41 149-51 231-31v219c-84-19-165-11-231 27Z"
                fill="var(--home-white)"
              />
              <path d="M310 274v199" stroke="var(--line)" strokeWidth="1.5" />
              <path
                d="M90 447c75-16 148-10 205 22m30 0c57-32 130-38 205-22"
                stroke="var(--line)"
                fill="none"
              />
              <text x="108" y="285" className={styles.pageLabel}>
                CADERNO DE POSSIBILIDADES
              </text>
              <text x="104" y="362" className={styles.question}>
                E se…?
              </text>
              <path
                data-fac-ink
                pathLength="1"
                strokeDasharray="1"
                d="M104 386c58 11 122 3 177-8"
                stroke="var(--faculty-ink)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <text x="108" y="420" className={styles.pageLabel}>
                UMA PERGUNTA ABRE OUTRA.
              </text>
              <g key={active} className={styles.answer}>
                <text x="342" y="315" className={styles.answerText}>
                  {ideia.linhas.map((linha, i) => (
                    <tspan key={linha} x="342" dy={i === 0 ? 0 : 34}>
                      {linha}
                    </tspan>
                  ))}
                </text>
                <path
                  d="M350 412c39-23 99-25 143-16m-13-9 13 9-15 7"
                  fill="none"
                  stroke="var(--faculty-ink)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <path d="M294 478v40l16-11 16 11v-40l-16 9Z" fill="var(--faculty-ink)" />
            </g>
            <g className={styles.pencil} data-fac-piece>
              <path d="M141 174h17v123l-8.5 24L141 297Z" fill="var(--home-navy)" />
              <path d="M141 174q0-9 8.5-9t8.5 9v12h-17Z" fill="var(--home-lavender)" />
              <path d="M145 190v101" stroke="var(--home-white)" strokeWidth="2" opacity=".45" />
              <path d="m141 297 8.5 24 8.5-24Z" fill="var(--home-white)" />
              <path d="m146 312 3.5 9 3.5-9Z" fill="var(--home-navy)" />
            </g>
          </svg>
          <div className={styles.ideas} role="group" aria-label="Explore as ideias da Faculdade">
            {IDEIAS.map((item, i) => (
              <button
                key={item.nome}
                type="button"
                aria-pressed={active === i}
                aria-describedby="faculdade-hero-ideia"
                onClick={() => setActive(i)}
              >
                <span>0{i + 1}</span>
                {item.nome}
                <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
          <p className={styles.ideaCaption} id="faculdade-hero-ideia" aria-live="polite">
            {ideia.detalhe}
          </p>
        </div>
      </div>
      <div className={styles.bottom}>
        <a href="#projeto">
          <span /> MÓDULO ENADE EM DESENVOLVIMENTO <ArrowUpRight size={15} />
        </a>
        <p>Sem data de lançamento. Conheça a proposta.</p>
      </div>
    </section>
  );
}
