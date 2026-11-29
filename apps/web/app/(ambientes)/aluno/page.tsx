import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowDown,
  MoveUpRight,
  Sparkles,
  Route,
  PencilLine,
  ScanLine,
  Check,
  Plus,
} from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { PalcoAluno } from '../../_landing/componentes/Palcos';
import { FallbackAluno } from '../../_landing/fallbacks/FallbackAluno';
import { ExperienciaAluno, LaboratorioAluno } from './ExperienciaAluno';
import styles from './aluno.module.css';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A para alunos: seu ritmo, seu próximo capítulo',
  descricao:
    'Prepare-se para o ENEM com questões, simulados, trilhas de estudo e apoio à redação. Conheça o ambiente do aluno no Nota A.',
  caminho: '/aluno',
  imagem: 'aluno',
});

const JORNADA = [
  {
    numero: '01',
    nome: 'Comece com uma pergunta.',
    descricao:
      'Pratique com questões e perceba quais assuntos merecem mais atenção. Não precisa saber tudo para começar.',
    detalhe: 'Questões e simulados',
    Icone: ScanLine,
  },
  {
    numero: '02',
    nome: 'Encontre seu caminho.',
    descricao:
      'Use as trilhas para organizar o próximo passo. Quando disponível, o tutor com IA ajuda você a explorar seu raciocínio.',
    detalhe: 'Trilhas e tutor de estudo',
    Icone: Route,
  },
  {
    numero: '03',
    nome: 'Volte. Tente. Avance.',
    descricao:
      'Revise os temas, pratique a redação e acompanhe os resultados das suas atividades. Cada tentativa traz uma nova pista.',
    detalhe: 'Revisão e acompanhamento',
    Icone: PencilLine,
  },
];

export default function Aluno() {
  return (
    <ExperienciaAluno>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label="Nota A, página inicial">
          <NotaASimbolo />
          <span>Nota A</span>
          <small>ALUNO</small>
        </Link>
        <nav aria-label="Navegação da página Aluno">
          <a href="#como">Sua jornada</a>
          <a href="#ferramentas">Na prática</a>
          <a href="#nota">Seu progresso</a>
        </nav>
        <div className={styles.headerActions}>
          <Link href="/login">Entrar</Link>
          <Link href="/cadastro" className={styles.headerCta}>
            Criar conta <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="aluno-titulo">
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
                O próximo
                <br />
                capítulo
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
                <a href="#como" className={styles.textLink}>
                  Explorar primeiro <ArrowDown size={16} />
                </a>
              </div>
              <p className={styles.heroFootnote} data-reveal>
                Um espaço para tentar, aprender e tentar de novo.
              </p>
            </div>
            <div className={styles.heroVisual} data-aluno-stage>
              <span className={styles.orbit} aria-hidden="true" />
              <span className={styles.handwritten}>
                Tem um mundo
                <br />
                de possibilidades aqui.
              </span>
              <PalcoAluno fallback={<FallbackAluno />} className={styles.scene} />
              <div className={styles.visualLabel}>
                <span className={styles.labelIcon}>
                  <Sparkles size={22} />
                </span>
                <div>
                  <strong>Seu ponto de partida.</strong>
                  <span>O resto, a gente constrói estudando.</span>
                </div>
              </div>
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
            <svg className={styles.doodle} viewBox="0 0 300 130" aria-hidden="true">
              <path
                data-draw
                d="M10 54C70 4 235 30 201 84C177 123 96 113 116 75C145 21 236 42 282 72M262 47Q276 63 282 72Q264 76 252 90"
              />
            </svg>
          </div>
          <ol className={styles.journeySteps}>
            {JORNADA.map(({ numero, nome, descricao, detalhe, Icone }) => (
              <li key={numero} data-reveal>
                <div className={styles.stepTop}>
                  <span>{numero}</span>
                  <Icone size={28} strokeWidth={1.5} />
                </div>
                <h3>{nome}</h3>
                <p>{descricao}</p>
                <span className={styles.stepDetail}>
                  {detalhe}
                  <MoveUpRight size={17} />
                </span>
              </li>
            ))}
          </ol>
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
            <p className={styles.disclaimer} data-reveal>
              A estimativa de desempenho é experimental, ainda não calibrada e não substitui o
              resultado oficial do ENEM.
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
              Ilustração demonstrativa. Estes dados não pertencem a um aluno.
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
        <section className={styles.faq} aria-labelledby="aluno-duvidas">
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
                p: 'Preciso saber por onde começar?',
                r: 'Não. Você pode conhecer as questões, os simulados e as trilhas para escolher um ponto de partida. A ideia é usar suas tentativas para orientar as próximas revisões.',
              },
              {
                p: 'A estimativa é minha nota oficial do ENEM?',
                r: 'Não. A estimativa da plataforma é experimental e ainda não calibrada. Ela serve como referência de estudo e não garante nota, aprovação ou resultado oficial.',
              },
              {
                p: 'O que eu experimentei aqui já fica salvo?',
                r: 'Não. A atividade nesta página é apenas uma demonstração local. Para usar as ferramentas do ambiente do aluno e registrar atividades, crie sua conta ou entre com seu acesso.',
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
        <Link href="/" className={styles.logo}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <p>
          Tecnologia para aprender, ensinar
          <br />e acompanhar a educação.
        </p>
        <nav aria-label="Rodapé Aluno">
          <Link href="/">
            Página inicial <ArrowUpRight size={14} />
          </Link>
          <Link href="/professores">Professor</Link>
          <Link href="/escola">Escola</Link>
          <Link href="/faculdade">Faculdade · em desenvolvimento</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </nav>
        <span>© {new Date().getFullYear()} Nota A</span>
      </footer>
    </ExperienciaAluno>
  );
}
