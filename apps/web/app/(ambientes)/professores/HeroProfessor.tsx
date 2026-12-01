import { ArrowDown, ArrowUpRight } from 'lucide-react';
import styles from './hero-professor.module.css';

export function HeroProfessor() {
  return (
    <section className={styles.hero} aria-labelledby="professor-titulo">
      <svg
        className={styles.background}
        viewBox="0 0 1440 950"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1040-120C640 40 1270 280 960 530S970 1050 1560 830V-120Z" />
        <path d="M1490 600C1310 380 1050 560 1130 840S1430 1020 1520 910" />
      </svg>
      <div className={styles.composition}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span />
            NOTA A PARA QUEM ENSINA.
          </p>
          <h1 id="professor-titulo">
            <span className={styles.mask}>
              <span data-prof-title>Seu olhar.</span>
            </span>
            <span className={styles.mask}>
              <span data-prof-title>Novos</span>
            </span>
            <span className={styles.mask}>
              <span data-prof-title>
                <em>caminhos.</em>
              </span>
            </span>
          </h1>
          <p className={styles.description} data-prof-reveal>
            Uma turma inteira. Um percurso de cada vez. Organize suas turmas e acompanhe cada aluno
            com mais contexto.
          </p>
          <div className={styles.actions} data-prof-reveal>
            <a href="/cadastro" className={styles.primary}>
              Começar a ensinar <ArrowUpRight size={20} />
            </a>
            <a href="#painel" className={styles.secondary}>
              Explorar primeiro <ArrowDown size={16} />
            </a>
          </div>
          <p className={styles.footnote}>A ferramenta organiza. Você transforma.</p>
        </div>
        <div className={styles.visual} data-prof-hero-panel>
          <span className={styles.handwritten}>
            Cada tentativa
            <br />
            traz uma pista.
          </span>
          <svg
            className={styles.activity}
            viewBox="0 0 580 620"
            role="img"
            aria-labelledby="atividade-professor-titulo"
          >
            <title id="atividade-professor-titulo">
              Ilustração de uma folha de atividades com respostas e anotações do professor
            </title>
            <ellipse
              cx="302"
              cy="331"
              rx="235"
              ry="248"
              fill="none"
              stroke="var(--home-navy)"
              strokeWidth="1"
              opacity=".25"
            />
            <path
              d="M69 416C-17 360 30 161 164 162S535 475 493 507 418 498 425 456"
              fill="none"
              stroke="var(--surface)"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <g className={styles.paper}>
              <path
                d="M118 97H443Q466 97 466 120V484L398 552H141Q118 552 118 529Z"
                fill="var(--surface)"
              />
              <path d="M398 552V505Q398 484 419 484H466" fill="var(--home-lavender)" />
              <path d="M158 98V552" stroke="var(--home-lavender)" strokeWidth="1.5" />
              {[164, 232, 300, 368, 436].map((y) => (
                <circle key={y} cx="137" cy={y} r="5" fill="var(--enem-yellow)" />
              ))}
              <text x="183" y="151" className={styles.paperKicker}>
                UM NOVO JEITO DE OLHAR
              </text>
              <text x="181" y="193" className={styles.paperTitle}>
                Toda resposta
              </text>
              <text x="181" y="225" className={styles.paperTitle}>
                conta uma história.
              </text>
              <path d="M182 251H423" stroke="var(--home-navy)" strokeWidth="1" opacity=".2" />
              {[292, 350, 408].map((y, i) => (
                <g key={y}>
                  <text x="181" y={y + 5} className={styles.questionNumber}>
                    0{i + 1}
                  </text>
                  {['A', 'B', 'C', 'D'].map((letter, j) => (
                    <g key={letter}>
                      <circle
                        cx={235 + j * 52}
                        cy={y}
                        r="15"
                        fill="none"
                        stroke="var(--home-navy)"
                        strokeWidth="1"
                        opacity=".4"
                      />
                      <text
                        x={235 + j * 52}
                        y={y + 5}
                        textAnchor="middle"
                        className={styles.answerLetter}
                      >
                        {letter}
                      </text>
                    </g>
                  ))}
                </g>
              ))}
              <g
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  data-prof-hero-ink
                  pathLength="1"
                  strokeDasharray="1"
                  d="M279 280C308 263 317 310 288 311S268 278 298 276"
                />
                <path
                  data-prof-hero-ink
                  pathLength="1"
                  strokeDasharray="1"
                  d="m325 347 11 10 19-25"
                />
                <path
                  data-prof-hero-ink
                  pathLength="1"
                  strokeDasharray="1"
                  d="M216 408C215 384 259 386 256 413S216 436 215 411"
                />
              </g>
              <path
                data-prof-hero-ink
                pathLength="1"
                strokeDasharray="1"
                d="M181 471C224 455 284 459 338 466"
                stroke="var(--home-navy)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <text x="183" y="504" className={styles.paperNote}>
                E se tentarmos de outro jeito?
              </text>
            </g>
            <g className={styles.pencil} transform="translate(478 240) rotate(25)">
              <path d="M-10 0H10V154L0 186-10 154Z" fill="var(--home-navy)" />
              <path d="M-10 0A10 10 0 0 1 10 0V18H-10Z" fill="var(--home-lavender)" />
              <path d="M-3 24V150" stroke="var(--surface)" strokeWidth="2" opacity=".5" />
              <path d="m-10 154 10 32 10-32" fill="var(--surface)" />
              <path d="m-3 176 3 10 3-10Z" fill="var(--home-navy)" />
            </g>
            <g className={styles.spark} stroke="var(--home-navy)" strokeWidth="3">
              <path d="M84 64v64M52 96h64M61 73l46 46m-46 0 46-46" />
            </g>
          </svg>
          <span className={styles.visualFoot}>PERCEBER O TODO. ACOLHER OS DETALHES.</span>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>PARA ENSINAR DO SEU JEITO.</span>
        <a href="#caminhos">
          Um novo olhar começa aqui <ArrowDown size={17} />
        </a>
      </div>
    </section>
  );
}
