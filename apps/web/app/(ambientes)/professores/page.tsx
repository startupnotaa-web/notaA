import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight, ArrowDown, ArrowRight, Plus, Check } from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { PalcoProfessores } from '../../_landing/componentes/Palcos';
import { FallbackProfessores } from '../../_landing/fallbacks/FallbackProfessores';
import { EstudioProfessor, PainelDemonstrativo } from './EstudioProfessor';
import styles from './professor.module.css';
export const metadata = metadadosDaPagina({
  titulo: 'Nota A Professor — seu olhar faz a diferença',
  descricao:
    'Um espaço para organizar turmas e acompanhar cada aluno. Explore o ambiente do professor da Nota A e uma demonstração com dados fictícios.',
  caminho: '/professores',
  imagem: 'professores',
});
const FAQ = [
  [
    'Posso usar sem estar vinculado a uma escola?',
    'Sim. O professor independente pode organizar suas próprias turmas e acompanhar os alunos vinculados a elas.',
  ],
  [
    'O painel decide o que devo ensinar?',
    'Não. Os indicadores apoiam seu acompanhamento. A interpretação e as decisões pedagógicas continuam com você.',
  ],
  [
    'Os alunos da demonstração são reais?',
    'Não. Nomes, turmas e indicadores são fictícios. As interações desta página não são salvas no painel.',
  ],
  [
    'Como acesso as turmas da minha escola?',
    'A instituição precisa vincular seu perfil às turmas em que você leciona. Após entrar, você acessa o que estiver disponível para o seu perfil.',
  ],
];
export default function Professores() {
  return (
    <EstudioProfessor>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Nota A, página inicial">
          <NotaASimbolo />
          <span>Nota A</span>
          <small>PROFESSOR</small>
        </Link>
        <nav aria-label="Navegação Professor">
          <a href="#caminhos">O seu olhar</a>
          <a href="#painel">Explore o painel</a>
          <a href="#contextos">Seu espaço</a>
        </nav>
        <div className={styles.access}>
          <Link href="/login">Entrar</Link>
          <Link href="/cadastro" className={styles.smallButton} data-prof-hover>
            Começar <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="professor-titulo">
          <span className={styles.heroLabel}>NOTA A PARA QUEM ENSINA.</span>
          <h1 id="professor-titulo">
            <span className={styles.titleMask}>
              <span data-prof-title>Seu olhar</span>
            </span>
            <span className={styles.titleMask}>
              <span data-prof-title>
                <em>faz a</em>
              </span>
            </span>
            <span className={styles.titleMask}>
              <span data-prof-title>
                diferença.
                <span className={styles.titleStar} aria-hidden="true">
                  ✳
                </span>
              </span>
            </span>
          </h1>
          <div className={styles.heroOrbit} aria-hidden="true">
            <span>✳</span>
          </div>
          <PalcoProfessores className={styles.scene} fallback={<FallbackProfessores />} />
          <div className={styles.heroCopy}>
            <p>
              Um lugar para organizar suas turmas, entender o percurso de cada aluno e pensar no
              próximo passo.
            </p>
            <div>
              <Link href="/cadastro" className={styles.button} data-prof-hover>
                Começar a ensinar <ArrowUpRight size={19} />
              </Link>
              <a href="#painel" className={styles.inlineLink}>
                Explorar primeiro <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <span className={styles.handwritten}>
            Cada aluno,
            <br />
            um novo caminho.
          </span>
          <div className={styles.heroTicker} aria-hidden="true">
            <span data-prof-marquee>ENSINAR É ABRIR CAMINHOS. ✳ ENSINAR É ABRIR CAMINHOS. ✳</span>
          </div>
          <div className={styles.heroFoot}>
            <a href="#caminhos">
              <ArrowDown size={17} /> ACOMPANHE ESSA IDEIA
            </a>
            <span>NOTA A / CADERNO DO PROFESSOR</span>
          </div>
        </section>
        <section className={styles.reading} aria-labelledby="professor-ideia">
          <p>O QUE NOS MOVE</p>
          <h2 id="professor-ideia" data-prof-reading>
            <span>Uma</span> <span>turma</span> <span>não</span> <span>é</span> <span>um</span>{' '}
            <span>número.</span> <span>É</span> <span>um</span> <span>mundo</span> <span>de</span>{' '}
            <span>possibilidades.</span>
          </h2>
          <div>
            <span>01 — UM NOVO JEITO DE ACOMPANHAR</span>
            <p>Conhecer o conjunto. Perceber os detalhes. Escolher o próximo passo.</p>
          </div>
        </section>
        <section
          id="caminhos"
          className={styles.journey}
          aria-label="Três formas de acompanhar a aprendizagem"
        >
          <div className={styles.journeyHeading}>
            <span>SEU OLHAR, EM TRÊS TEMPOS</span>
            <h2>
              Do todo
              <br />
              <em>ao detalhe.</em>
            </h2>
            <p>Informação para apoiar quem está sempre procurando um novo jeito de ensinar.</p>
          </div>
          <div className={styles.journeyViewport}>
            <div className={styles.journeyTrack}>
              <article className={styles.journeyPanel} data-prof-layer>
                <div className={styles.journeyCopy} data-prof-reveal>
                  <span>01 / O CONJUNTO</span>
                  <h2>
                    Antes de tudo,
                    <br />
                    uma <em>turma.</em>
                  </h2>
                  <p>
                    Reúna os alunos e consulte o panorama das atividades. Um ponto de partida para
                    perceber o que a turma está vivendo.
                  </p>
                  <span className={styles.scrollPrompt}>
                    CONTINUE EXPLORANDO <ArrowRight size={17} />
                  </span>
                </div>
                <div className={styles.classArt} data-prof-parallax aria-hidden="true">
                  <div className={styles.classArtTitle}>PRESENTES NA MESMA HISTÓRIA.</div>
                  <div>
                    {['Ana', 'Bruno', 'Clara', 'Davi', 'Eva', 'Felipe'].map((name, i) => (
                      <span key={name} style={{ '--i': i } as CSSProperties}>
                        <b>{name.slice(0, 1)}</b>
                        {name}
                      </span>
                    ))}
                  </div>
                  <svg viewBox="0 0 440 80">
                    <path data-prof-draw d="M8 25C100 90 345 75 427 12M403 13L431 8L427 37" />
                  </svg>
                  <p>Cada nome importa.</p>
                </div>
              </article>
              <article
                className={`${styles.journeyPanel} ${styles.individualPanel}`}
                data-prof-layer
              >
                <div className={styles.journeyCopy} data-prof-reveal>
                  <span>02 / O DETALHE</span>
                  <h2>
                    De perto,
                    <br />
                    <em>uma pessoa.</em>
                  </h2>
                  <p>
                    Consulte o acompanhamento individual: desempenho por área, temas de dificuldade
                    e redações. Os detalhes ajudam a formular novas perguntas.
                  </p>
                  <span className={styles.scrollPrompt}>
                    CADA ALUNO IMPORTA <ArrowRight size={17} />
                  </span>
                </div>
                <div className={styles.individualArt} data-prof-parallax aria-hidden="true">
                  <span>OLHAR INDIVIDUAL</span>
                  <strong>Bruno.</strong>
                  <div>
                    {['Linguagens', 'Humanas', 'Natureza', 'Matemática'].map((name, i) => (
                      <div key={name}>
                        <span>{name}</span>
                        <i style={{ '--bar': `${[76, 65, 58, 43][i]}%` } as CSSProperties} />
                      </div>
                    ))}
                  </div>
                  <p>O que merece uma nova explicação?</p>
                  <small>COMPOSIÇÃO ILUSTRATIVA / DADOS FICTÍCIOS</small>
                </div>
              </article>
              <article className={`${styles.journeyPanel} ${styles.nextPanel}`} data-prof-layer>
                <div className={styles.journeyCopy} data-prof-reveal>
                  <span>03 / O PRÓXIMO PASSO</span>
                  <h2>
                    Outra tentativa.
                    <br />
                    <em>Um novo jeito.</em>
                  </h2>
                  <p>
                    Os resultados ajudam a identificar o que pode ser retomado. A leitura da turma e
                    a escolha de como ensinar continuam sendo suas.
                  </p>
                  <a className={styles.storyLink} href="#painel">
                    Agora explore o painel <ArrowDown size={20} />
                  </a>
                </div>
                <div className={styles.ideaArt} data-prof-parallax aria-hidden="true">
                  <span>↗</span>
                  <p>
                    Rever.
                    <br />
                    Explicar.
                    <br />
                    <em>Tentar de novo.</em>
                  </p>
                  <svg viewBox="0 0 500 70">
                    <path data-prof-draw d="M8 46C145 6 351 64 486 18M16 60C162 25 344 71 477 31" />
                  </svg>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="painel" className={styles.demoSection} aria-labelledby="painel-titulo">
          <div className={styles.demoHeading}>
            <div>
              <span>ABRA O SEU ESPAÇO</span>
              <h2 id="painel-titulo" data-prof-reveal>
                Menos abas.
                <br />
                <em>Mais contexto.</em>
              </h2>
            </div>
            <p>
              Troque a turma. Selecione uma pessoa. Explore os indicadores. Uma demonstração para
              experimentar, sem cadastro.
            </p>
          </div>
          <div className={styles.dashboardReveal} data-prof-dashboard>
            <PainelDemonstrativo />
          </div>
          <p className={styles.demoNote}>
            Dados fictícios. A demonstração não salva alterações nem substitui o ambiente
            autenticado.
          </p>
        </section>
        <section className={styles.teacherStatement}>
          <span aria-hidden="true">✳</span>
          <h2 data-prof-reveal>
            A ferramenta organiza.
            <br />
            <em>O professor transforma.</em>
          </h2>
          <p>
            Mais informação para apoiar o seu olhar.
            <br />A decisão pedagógica continua com você.
          </p>
        </section>
        <section id="contextos" className={styles.contexts} aria-labelledby="contextos-titulo">
          <div className={styles.contextHeading}>
            <span>O SEU JEITO DE ENSINAR</span>
            <h2 id="contextos-titulo" data-prof-reveal>
              Dentro da escola.
              <br />
              <em>Ou no seu próprio caminho.</em>
            </h2>
          </div>
          <div className={styles.contextGrid}>
            <article data-prof-reveal>
              <span>PROFESSOR INDEPENDENTE</span>
              <h3>
                Você organiza.
                <br />A turma acontece.
              </h3>
              <p>Para aulas particulares, cursos e grupos de estudo.</p>
              <ul>
                <li>
                  <Check size={16} />
                  Crie suas turmas.
                </li>
                <li>
                  <Check size={16} />
                  Compartilhe códigos de convite.
                </li>
                <li>
                  <Check size={16} />
                  Acompanhe os alunos vinculados.
                </li>
              </ul>
              <Link href="/cadastro">
                Criar meu acesso <ArrowUpRight size={22} />
              </Link>
            </article>
            <article data-prof-reveal>
              <span>PROFESSOR DE UMA INSTITUIÇÃO</span>
              <h3>
                Parte da escola.
                <br />
                Perto de cada aluno.
              </h3>
              <p>Para quem leciona em uma instituição que usa a Nota A.</p>
              <ul>
                <li>
                  <Check size={16} />
                  Acesse as turmas vinculadas ao seu perfil.
                </li>
                <li>
                  <Check size={16} />
                  Consulte o acompanhamento dos alunos.
                </li>
                <li>
                  <Check size={16} />
                  Atue conforme suas permissões.
                </li>
              </ul>
              <Link href="/login">
                Acessar meu ambiente <ArrowUpRight size={22} />
              </Link>
            </article>
          </div>
          <p className={styles.contextNote}>
            Na instituição, a equipe responsável organiza as turmas e os vínculos dos professores.
          </p>
        </section>
        <section className={styles.faq} aria-labelledby="professor-duvidas">
          <h2 id="professor-duvidas">
            Uma última
            <br />
            <em>pergunta?</em>
          </h2>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={styles.closing}>
          <span>SEU PRÓXIMO CAPÍTULO COMEÇA COM UMA TURMA.</span>
          <h2 data-prof-reveal>
            Bora ensinar<span aria-hidden="true">?</span>
          </h2>
          <div>
            <Link href="/cadastro" className={styles.button} data-prof-hover>
              Criar meu acesso <ArrowUpRight size={20} />
            </Link>
            <Link href="/login" className={styles.inlineLink}>
              Já tenho uma conta <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.closingDoodle} aria-hidden="true">
            ↗
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <span>Para quem abre caminhos.</span>
        <nav aria-label="Rodapé Professor">
          <Link href="/">Início</Link>
          <Link href="/aluno">Aluno</Link>
          <Link href="/escola">Escola</Link>
          <Link href="/faculdade">Faculdade</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </nav>
        <small>© {new Date().getFullYear()} Nota A</small>
      </footer>
    </EstudioProfessor>
  );
}
