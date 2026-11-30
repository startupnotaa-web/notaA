import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Plus, Check } from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { FaculdadeEditorial, PropostaFaculdade } from './FaculdadeEditorial';
import styles from './faculdade.module.css';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A Faculdade — a formação continua',
  descricao:
    'Conheça o próximo capítulo da Nota A para o ensino superior. Módulo ENADE em desenvolvimento, com preparação e acompanhamento por curso no escopo planejado.',
  caminho: '/faculdade',
  imagem: 'faculdade',
});
const IDEIAS = [
  {
    n: '01',
    title: 'Estudar com direção.',
    text: 'Simulados e práticas com conteúdo próprio para o ensino superior e preparação para o ENADE.',
    detail: 'Preparação para o exame',
  },
  {
    n: '02',
    title: 'Entender o percurso.',
    text: 'Um diagnóstico por área para ajudar o estudante a perceber o que merece ser retomado.',
    detail: 'Acompanhamento da aprendizagem',
  },
  {
    n: '03',
    title: 'Olhar para o curso.',
    text: 'Informações por turma e por área para apoiar as conversas da coordenação sobre a formação.',
    detail: 'Contexto para a coordenação',
  },
  {
    n: '04',
    title: 'Continuar evoluindo.',
    text: 'Acompanhar o aprendizado durante a graduação, para além do momento que antecede a prova.',
    detail: 'Evolução ao longo do curso',
  },
];
const QUESTIONS = [
  [
    'Já posso usar o módulo Faculdade?',
    'Ainda não. O ambiente está em desenvolvimento, sem data de lançamento. As funções apresentadas são propostas e podem mudar.',
  ],
  [
    'A preparação será a mesma do ENEM?',
    'Não. A proposta é criar um ambiente próprio para o ensino superior e para o ENADE, com conteúdo e acompanhamento adequados a esse contexto.',
  ],
  [
    'Posso participar de um piloto?',
    'As inscrições ainda não estão abertas. O piloto, o escopo e a forma de participação ainda estão em planejamento.',
  ],
  [
    'Esta página mostra dados de estudantes?',
    'Não. Aqui apresentamos a proposta do módulo. Não há dados reais de estudantes, diagnósticos nem resultados de instituições.',
  ],
];
export default function Faculdade() {
  return (
    <FaculdadeEditorial>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Nota A, página inicial">
          <NotaASimbolo />
          <span>Nota A</span>
          <small>FACULDADE</small>
        </Link>
        <nav aria-label="Navegação Faculdade">
          <a href="#possibilidades">O que vem aí</a>
          <a href="#proposta">A proposta</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <Link className={styles.headerAction} href="/">
          Outros ambientes <ArrowUpRight size={16} />
        </Link>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="faculdade-titulo">
          <div>
            <p className={styles.eyebrow}>NOTA A PARA O ENSINO SUPERIOR</p>
            <h1 id="faculdade-titulo">
              <span className={styles.titleMask}>
                <span data-fac-title>A formação</span>
              </span>
              <span className={styles.titleMask}>
                <span data-fac-title>
                  continua<span aria-hidden="true">.</span>
                </span>
              </span>
            </h1>
            <p className={styles.heroDescription}>
              Um novo capítulo para quem estuda e para quem acompanha a graduação. Preparação para o
              ENADE e aprendizagem ao longo do curso: essa é a nossa proposta.
            </p>
            <div className={styles.heroActions}>
              <a href="#possibilidades" className={styles.button} data-fac-hover>
                Conhecer o que vem aí <ArrowDown size={18} />
              </a>
              <a href="#projeto" className={styles.textLink}>
                Em que fase estamos <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <aside className={styles.notebook} aria-label="Resumo do projeto Faculdade">
            <div className={styles.notebookTop}>
              <NotaASimbolo />
              <span>Nota A</span>
              <small>ENSINO SUPERIOR</small>
            </div>
            <div className={styles.notebookBody}>
              <span>FACULDADE</span>
              <h2>
                Um curso.
                <br />
                Muitos caminhos.
              </h2>
              <p>O próximo passo é continuar aprendendo.</p>
            </div>
            <ul>
              <li>
                <Check size={16} /> Preparação para o ENADE
              </li>
              <li>
                <Check size={16} /> Acompanhamento por curso
              </li>
            </ul>
            <div className={styles.notebookFoot}>
              <span>Em desenvolvimento</span>
              <small>Sem data de lançamento</small>
            </div>
          </aside>
          <div className={styles.heroFoot}>
            <span>APRENDER NÃO TERMINA NA FORMATURA.</span>
            <a href="#possibilidades" aria-label="Continuar para as possibilidades">
              <ArrowDown size={20} />
            </a>
          </div>
        </section>
        <section
          id="possibilidades"
          className={styles.possibilities}
          aria-labelledby="possibilidades-titulo"
        >
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>O QUE ESTAMOS IMAGINANDO</p>
              <h2 id="possibilidades-titulo" data-fac-reveal>
                Mais contexto para estudar.
                <br />
                <em>Mais caminhos para seguir.</em>
              </h2>
            </div>
            <p>
              Quatro possibilidades para o módulo Faculdade. Todas ainda fazem parte do
              planejamento.
            </p>
          </div>
          <div className={styles.ideas}>
            {IDEIAS.map((item) => (
              <article key={item.n} data-fac-reveal>
                <span className={styles.ideaNumber}>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className={styles.ideaDetail}>{item.detail}</span>
              </article>
            ))}
          </div>
        </section>
        <section id="proposta" className={styles.proposal} aria-labelledby="proposta-titulo">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>DOIS OLHARES, A MESMA FORMAÇÃO</p>
              <h2 id="proposta-titulo" data-fac-reveal>
                Para quem aprende.
                <br />
                <em>Para quem acompanha.</em>
              </h2>
            </div>
            <p>
              A proposta considera o estudante e a coordenação. Explore o que está sendo pensado
              para cada um.
            </p>
          </div>
          <PropostaFaculdade />
        </section>
        <section id="projeto" className={styles.project} aria-labelledby="projeto-titulo">
          <div>
            <span className={styles.status}>Em desenvolvimento</span>
            <h2 id="projeto-titulo" data-fac-reveal>
              Um passo
              <br />
              <em>de cada vez.</em>
            </h2>
          </div>
          <div>
            <p>
              Estamos construindo a proposta do ambiente Faculdade. O escopo ainda precisa ser
              definido e experimentado antes de abrir esse próximo capítulo.
            </p>
            <p>
              Não há data de lançamento nem inscrições abertas para o piloto. As ideias desta página
              podem mudar durante o desenvolvimento.
            </p>
            <span className={styles.projectNote}>
              Por enquanto, conheça a proposta e explore os outros ambientes da Nota A.
            </span>
          </div>
        </section>
        <section id="duvidas" className={styles.faq} aria-labelledby="duvidas-titulo">
          <h2 id="duvidas-titulo">
            Ficou alguma
            <br />
            <em>pergunta?</em>
          </h2>
          <div>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={20} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={styles.closing} aria-labelledby="proximo-titulo">
          <p className={styles.eyebrow}>CADA ETAPA ABRE OUTRA POSSIBILIDADE.</p>
          <h2 id="proximo-titulo" data-fac-reveal>
            Seu próximo capítulo
            <br />
            também passa por aqui.
          </h2>
          <div>
            <Link href="/" className={styles.button} data-fac-hover>
              Conhecer a Nota A <ArrowUpRight size={19} />
            </Link>
            <span>
              Enquanto o módulo Faculdade ganha forma,
              <br />
              encontre o ambiente para o seu momento.
            </span>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <span>Aprender. Ensinar. Continuar.</span>
        <nav aria-label="Rodapé Faculdade">
          <Link href="/aluno">Aluno</Link>
          <Link href="/professores">Professor</Link>
          <Link href="/escola">Escola</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </nav>
        <small>© {new Date().getFullYear()} Nota A</small>
      </footer>
    </FaculdadeEditorial>
  );
}
