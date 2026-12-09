import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Route,
  PencilLine,
  ScanLine,
  Check,
  Plus,
} from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { CabecalhoAbertura } from '../../(public)/CabecalhoAbertura';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { CadernoAluno } from './CadernoAluno';
import { ExperienciaAluno, LaboratorioAluno } from './ExperienciaAluno';
import { AberturaAmbiente } from '../AberturaAmbiente';
import styles from './aluno.module.css';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A para alunos: seu ritmo, seu próximo capítulo',
  descricao:
    'Prepare-se para o ENEM com questões, simulados, trilhas de estudo e apoio à redação. Conheça o ambiente do aluno no Nota A.',
  caminho: '/aluno',
});

const JORNADA = [
  {
    numero: '01',
    nome: 'Comece com uma pergunta.',
    descricao:
      'Escolha uma área no quiz e confira o retorno a cada resposta.',
    exemplo: 'Um exemplo de prática seria calcular o preço de um produto com 30% de desconto.',
    Icone: ScanLine,
  },
  {
    numero: '02',
    nome: 'Organize o que revisar.',
    descricao:
      'Ao gerar a primeira trilha, o Nota A pode usar suas dificuldades e respostas anteriores para sugerir o que estudar.',
    exemplo: 'Se porcentagem apareceu entre seus erros, o tema pode entrar na trilha.',
    Icone: Route,
  },
  {
    numero: '03',
    nome: 'Revise suas respostas.',
    descricao:
      'Ao terminar um simulado, abra o relatório e compare suas respostas com o gabarito.',
    exemplo: 'Veja o que marcou numa questão de Matemática e confira a alternativa correta.',
    Icone: PencilLine,
  },
];

export default function Aluno() {
  return (
    <ExperienciaAluno>
      <AberturaAmbiente ambiente="aluno" />
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <CabecalhoAbertura />
      <main id="conteudo" tabIndex={-1}>
        <section id="inicio-aluno" className={styles.hero} aria-labelledby="aluno-titulo">
          <svg
            className={styles.heroWaves}
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M820 -100C570 130 1160 210 930 490S760 1050 1560 780V-100Z" />
            <path d="M1540 70C1070 20 1170 510 1450 420S1700 600 1500 1000" />
          </svg>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow} data-reveal>
                <span /> PARA QUEM ESTÁ SÓ COMEÇANDO. E CONTINUANDO.
              </p>
              <h1 id="aluno-titulo" data-hero-title>
                <span>O próximo</span>
                <br />
                <span>capítulo</span>
                <br />
                <em>é seu.</em>
              </h1>
              <p className={styles.heroDescription} data-reveal>
                O ENEM é um caminho. Questões, redação e trilhas de estudo para você dar o próximo
                passo, no seu ritmo.
              </p>
              <div className={styles.heroActions} data-reveal>
                <Link href="/cadastro" className={styles.primary}>
                  Começar minha jornada <ArrowUpRight size={21} />
                </Link>
                <a href="#aluno-tab-0" className={styles.textLink}>
                  Testar uma questão <ArrowDown size={16} />
                </a>
              </div>
            </div>
            <div className={styles.heroVisual} data-aluno-stage>
              <span className={styles.orbit} aria-hidden="true" />
              <span className={styles.handwritten}>
                Tem um mundo
                <br />
                de possibilidades aqui.
              </span>
              <CadernoAluno />
              <span className={styles.heroStar} aria-hidden="true">
                ✳
              </span>
            </div>
          </div>
          <div className={styles.heroBottom}>
            <span>MENOS “POR ONDE EU COMEÇO?”</span>
            <ArrowDown size={18} />
            <span>MAIS “AGORA EU ENTENDI.”</span>
          </div>
        </section>
        <section id="como" className={styles.journey} aria-labelledby="jornada-titulo">
          <div className={styles.journeyIntro}>
            <p className={styles.eyebrow} data-reveal>
              01 / UM PASSO DE CADA VEZ
            </p>
            <h2 id="jornada-titulo" data-reveal>
              Não é sobre
              <br />
              saber tudo.
              <br />
              <span>É sobre seguir.</span>
            </h2>
            <p data-reveal>
              Da primeira dúvida à próxima descoberta, o Nota A ajuda você a organizar o estudo.
            </p>
          </div>
          <div className={styles.journeyTimeline}>
            <svg
              className={styles.journeyTrace}
              viewBox="0 0 34 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                data-draw-once
                pathLength={1}
                d="M31 6C10 10 9 46 14 79S23 136 13 166C5 189 4 217 22 216C34 215 29 194 17 199C7 203 10 230 15 250S18 306 11 329C2 355 10 385 30 392M24 385L30 392L22 396"
              />
            </svg>
            <ol className={styles.journeySteps}>
              {JORNADA.map(({ numero, nome, descricao, exemplo, Icone }) => (
                <li key={numero} data-reveal>
                  <div className={styles.stepTop} aria-hidden="true">
                    <span>{numero}</span>
                    <Icone size={28} strokeWidth={1.5} />
                  </div>
                  <h3>{nome}</h3>
                  <p>{descricao}</p>
                  <p className={styles.stepExample}>{exemplo}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="ferramentas" className={styles.tools} aria-labelledby="ferramentas-titulo">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow} data-reveal>
                02 / DO “E SE?” AO “ENTENDI!”
              </p>
              <h2 id="ferramentas-titulo" data-reveal>
                Aprender é<br />
                <span>colocar em prática.</span>
              </h2>
            </div>
            <p data-reveal>
              Uma questão, um rascunho, uma ideia de cada vez. Experimente uma pequena amostra do
              jeito Nota A de estudar.
            </p>
          </div>
          <LaboratorioAluno />
        </section>
        <section id="nota" className={styles.progressSection} aria-labelledby="progresso-titulo">
          <div className={styles.progressCopy}>
            <p className={styles.eyebrow} data-reveal>
              03 / OLHE PARA O SEU CAMINHO
            </p>
            <h2 id="progresso-titulo" data-reveal>
              O importante
              <br />é perceber
              <br />
              <span>o seu avanço.</span>
            </h2>
            <p data-reveal>
              Veja os resultados das atividades e identifique assuntos para retomar. Use o
              acompanhamento para decidir o que estudar depois.
            </p>
            <Link href="/cadastro" className={styles.lightLink}>
              Conhecer meu ambiente <ArrowUpRight size={19} />
            </Link>
          </div>
          <div className={styles.progressCard} data-reveal>
            <div className={styles.cardTop}>
              <span>SEU ESTUDO, EM PERSPECTIVA</span>
              <span className={styles.exampleBadge}>Dados de exemplo</span>
            </div>
            <h3>Cada tentativa conta.</h3>
            <p>Um exemplo de como visualizar suas atividades.</p>
            <div
              className={styles.chart}
              role="img"
              aria-label="Ilustração de evolução do estudo com dados fictícios, sem previsão de resultado"
            >
              <svg viewBox="0 0 500 180">
                <path className={styles.chartGrid} d="M0 30H500M0 90H500M0 150H500" />
                <path
                  data-draw
                  className={styles.chartLine}
                  d="M8 149C51 156 56 108 100 120S162 68 205 91S267 107 300 66S350 85 390 41S458 62 492 16"
                />
                <circle cx="492" cy="16" r="6" />
              </svg>
              <div>
                <span>PRIMEIRAS TENTATIVAS</span>
                <span>NOVAS DESCOBERTAS</span>
              </div>
            </div>
            <ul className={styles.areaList}>
              {[
                { nome: 'Linguagens', valor: 72 },
                { nome: 'Ciências humanas', valor: 64 },
                { nome: 'Ciências da natureza', valor: 48 },
                { nome: 'Matemática', valor: 55 },
              ].map(({ nome, valor }) => (
                <li key={nome}>
                  <span>{nome}</span>
                  <meter
                    min="0"
                    max="100"
                    value={valor}
                    aria-label={`${nome}: ${valor}% em dados de exemplo`}
                  />
                  <strong>{valor}%</strong>
                </li>
              ))}
            </ul>
            <p className={styles.chartNote}>
              A estimativa do Nota A é experimental, ainda não calibrada e não substitui a nota
              oficial do ENEM.
            </p>
          </div>
        </section>
        <section id="jogo" className={styles.rhythm} aria-labelledby="ritmo-titulo">
          <div>
            <p className={styles.eyebrow} data-reveal>
              SEU RITMO TAMBÉM IMPORTA
            </p>
            <h2 id="ritmo-titulo" data-reveal>
              Um pouco hoje.
              <br />
              <span>Um novo olhar amanhã.</span>
            </h2>
          </div>
          <div className={styles.rhythmItems}>
            {[
              {
                titulo: 'Reconheça o esforço.',
                texto: 'Pontos de experiência ajudam a visualizar suas atividades de estudo.',
              },
              {
                titulo: 'Encontre sua constância.',
                texto:
                  'Acompanhe sua sequência de estudo e construa uma rotina possível para você.',
              },
              {
                titulo: 'Dê espaço à dúvida.',
                texto:
                  'O tutor usa perguntas para ajudar a explorar o raciocínio. As respostas de IA podem conter erros.',
              },
            ].map((item) => (
              <article key={item.titulo} data-reveal>
                <Check size={20} />
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="duvidas" className={styles.faq} aria-labelledby="aluno-duvidas">
          <div>
            <p className={styles.eyebrow}>ANTES DO PRIMEIRO PASSO</p>
            <h2 id="aluno-duvidas">
              Ficou alguma
              <br />
              <span>pergunta?</span>
            </h2>
          </div>
          <div>
            {[
              {
                p: 'Posso testar sem criar conta?',
                r: 'Sim. Você pode explorar a demonstração desta página sem cadastro. Para usar o ambiente do aluno e guardar suas atividades, crie uma conta ou entre.',
              },
              {
                p: 'O que posso estudar para o ENEM?',
                r: 'Você pode praticar com o quiz por área, fazer simulados e treinar redação. As trilhas sugerem uma sequência de estudo para orientar suas revisões.',
              },
              {
                p: 'Como acompanho meu progresso?',
                r: 'No ambiente do aluno, consulte o desempenho por área e os relatórios dos simulados. Eles ajudam a identificar o que vale revisar.',
              },
            ].map(({ p, r }) => (
              <details key={p}>
                <summary>
                  {p}
                  <Plus size={20} />
                </summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="comecar" className={styles.finalCta} aria-labelledby="aluno-comecar">
          <span className={styles.ctaSpark} aria-hidden="true">
            ✳
          </span>
          <p className={styles.eyebrow} data-reveal>
            O PRÓXIMO PASSO NÃO PRECISA SER GRANDE.
          </p>
          <h2 id="aluno-comecar" data-reveal>
            Só precisa
            <br />
            <span>ser seu.</span>
          </h2>
          <Link href="/cadastro" className={styles.primary}>
            Criar minha conta <ArrowUpRight size={22} />
          </Link>
          <p>
            Já começou sua jornada? <Link href="/login">Entre por aqui.</Link>
          </p>
          <span className={styles.ctaNote}>
            A gente se encontra
            <br />
            no próximo capítulo.
          </span>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.logo} aria-label="Nota A, página inicial">
              <NotaASimbolo />
              <span>Nota A</span>
            </Link>
            <p>Questões, trilhas e redação para estudar para o ENEM no seu ritmo.</p>
          </div>
          <nav className={styles.footerGroup} aria-labelledby="aluno-footer-pagina">
            <h2 id="aluno-footer-pagina">Nesta página</h2>
            <a href="#como">Jornada de estudo</a>
            <a href="#ferramentas">Demonstração</a>
            <a href="#nota">Acompanhamento</a>
            <a href="#duvidas">Perguntas frequentes</a>
          </nav>
          <nav className={styles.footerGroup} aria-labelledby="aluno-footer-ambientes">
            <h2 id="aluno-footer-ambientes">Outros ambientes</h2>
            <Link href="/professores">Professor</Link>
            <Link href="/escola">Escola</Link>
            <Link href="/faculdade">Faculdade</Link>
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Nota A · Feito pela SH1FT</p>
          <nav aria-label="Informações legais">
            <Link href="/privacidade">Privacidade</Link>
            <Link href="/termos">Termos de uso</Link>
          </nav>
          <a className={styles.footerTopLink} href="#inicio-aluno">
            Voltar ao topo <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </ExperienciaAluno>
  );
}
