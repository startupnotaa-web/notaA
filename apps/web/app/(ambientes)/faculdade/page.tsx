import Link from 'next/link';
import { ArrowUpRight, Plus, ArrowRight } from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { HeroFaculdade } from './HeroFaculdade';
import { FaculdadeEditorial, PropostaFaculdade } from './FaculdadeEditorial';
import styles from './faculdade.module.css';
export const metadata = metadadosDaPagina({
  titulo: 'Nota A Faculdade — a formação continua',
  descricao:
    'Conheça a proposta da Nota A para o ensino superior. Módulo ENADE em desenvolvimento, sem data de lançamento.',
  caminho: '/faculdade',
  imagem: 'faculdade',
});
const CAMINHOS = [
  {
    n: '01',
    titulo: 'Preparar com direção.',
    texto:
      'Práticas e simulados voltados ao ensino superior, com conteúdo próprio para a preparação para o ENADE.',
    tags: ['Prática', 'ENADE'],
    palavra: 'Praticar.',
  },
  {
    n: '02',
    titulo: 'Entender o aprendizado.',
    texto:
      'Uma proposta de diagnóstico por área para reconhecer dificuldades e encontrar temas que merecem outra tentativa.',
    tags: ['Diagnóstico', 'Revisão'],
    palavra: 'Perceber.',
  },
  {
    n: '03',
    titulo: 'Acompanhar o percurso.',
    texto:
      'Informações por turma e por curso para apoiar a leitura da coordenação sobre o desenvolvimento da aprendizagem.',
    tags: ['Curso', 'Acompanhamento'],
    palavra: 'Continuar.',
  },
];
const PERGUNTAS = [
  [
    'Já posso usar o ambiente Faculdade?',
    'Ainda não. O módulo está em desenvolvimento e não tem data de lançamento. Tudo o que apresentamos aqui é uma proposta e pode mudar.',
  ],
  [
    'É a mesma preparação do ENEM?',
    'Não. A proposta é um ambiente próprio para o ensino superior e para o ENADE, com conteúdo e acompanhamento adequados a esse contexto.',
  ],
  [
    'Posso me inscrever em um piloto?',
    'As inscrições ainda não estão abertas. O escopo, o formato do piloto e a participação ainda estão em planejamento.',
  ],
  [
    'Existem dados reais nesta página?',
    'Não. Esta é uma apresentação da proposta. Não exibimos resultados reais de estudantes nem de instituições.',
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
          <a href="#proposta">A proposta</a>
          <a href="#olhares">Para quem</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <Link href="/" className={styles.headerAction}>
          Outros ambientes <ArrowUpRight size={16} />
        </Link>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <HeroFaculdade />
        <section id="ideia" className={styles.manifesto} aria-labelledby="ideia-titulo">
          <span className={styles.eyebrow}>UM MOMENTO NÃO DEFINE TODO O PERCURSO.</span>
          <h2
            id="ideia-titulo"
            aria-label="Uma prova é um momento. Aprender é um percurso."
            data-fac-reading
          >
            {'Uma prova é um momento. Aprender é um percurso.'.split(' ').map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </h2>
          <p>
            É com esse olhar que estamos pensando a Nota A para a graduação: conectar a preparação
            para o exame ao aprendizado que acontece durante o curso.
          </p>
        </section>
        <section id="proposta" className={styles.pathways} aria-labelledby="proposta-titulo">
          <div className={styles.sectionTop}>
            <p className={styles.eyebrow}>O QUE ESTAMOS PREPARANDO</p>
            <span>PROPOSTA EM DESENVOLVIMENTO</span>
          </div>
          <h2 id="proposta-titulo" data-fac-reveal>
            Três caminhos.
            <br />
            <em>Uma formação.</em>
          </h2>
          <div className={styles.pathList}>
            {CAMINHOS.map((item, i) => (
              <article key={item.n} className={styles.pathRow}>
                <div className={styles.wordArt} aria-hidden="true">
                  <span>{item.n}</span>
                  <strong>{item.palavra}</strong>
                  <svg viewBox="0 0 300 50">
                    <path
                      data-fac-path
                      pathLength="1"
                      strokeDasharray="1"
                      d={
                        i === 0
                          ? 'M8 38C64 2 125 2 168 27S241 48 290 10'
                          : i === 1
                            ? 'M9 28C80 3 255 3 282 24S182 50 91 32 167 0 268 11'
                            : 'M9 26H286m-20-17 20 17-20 17'
                      }
                    />
                  </svg>
                </div>
                <div className={styles.pathText}>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                  <ul aria-label="Temas da proposta">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.note}>
            As funções acima ainda estão no escopo planejado. Não estão disponíveis para uso.
          </p>
        </section>
        <section id="olhares" className={styles.audiences} aria-labelledby="olhares-titulo">
          <div className={styles.sectionTop}>
            <span className={styles.eyebrow}>QUEM APRENDE. QUEM ACOMPANHA.</span>
          </div>
          <div className={styles.audienceHeading}>
            <h2 id="olhares-titulo" data-fac-reveal>
              Dois olhares.
              <br />
              <em>O mesmo curso.</em>
            </h2>
            <p>
              O estudante precisa enxergar o próprio caminho. A coordenação precisa compreender o
              conjunto. A proposta considera os dois.
            </p>
          </div>
          <PropostaFaculdade />
        </section>
        <section id="projeto" className={styles.development} aria-labelledby="projeto-titulo">
          <div className={styles.developmentInner}>
            <span className={styles.eyebrow}>ONDE ESTAMOS AGORA</span>
            <h2 id="projeto-titulo" data-fac-reveal>
              Um capítulo
              <br />
              <em>em construção.</em>
            </h2>
            <div className={styles.developmentBody}>
              <p>
                Estamos definindo a proposta do ambiente Faculdade. Antes de abrir esse espaço, o
                escopo precisa ser desenvolvido e experimentado.
              </p>
              <div className={styles.developmentStatus}>
                <span>EM DESENVOLVIMENTO</span>
                <p>
                  Sem data de lançamento.
                  <br />
                  Sem inscrições abertas para o piloto.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="duvidas" className={styles.faq} aria-labelledby="duvidas-titulo">
          <span className={styles.eyebrow}>ANTES DO PRÓXIMO CAPÍTULO</span>
          <h2 id="duvidas-titulo" data-fac-reveal>
            Vamos esclarecer?
          </h2>
          <div className={styles.questions}>
            {PERGUNTAS.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={styles.closing} aria-labelledby="continuar-titulo">
          <div>
            <span className={styles.eyebrow}>ENQUANTO ESSE CAPÍTULO GANHA FORMA</span>
            <h2 id="continuar-titulo" data-fac-reveal>
              Encontre o seu
              <br />
              <em>ponto de partida.</em>
            </h2>
          </div>
          <nav aria-label="Conheça os outros ambientes">
            {[
              ['/aluno', 'Quero estudar', 'Aluno'],
              ['/professores', 'Quero ensinar', 'Professor'],
              ['/escola', 'Quero organizar', 'Escola'],
            ].map(([href, text, role]) => (
              <Link href={href!} key={href}>
                <span>
                  <small>{role}</small>
                  <strong>{text}</strong>
                </span>
                <ArrowUpRight size={23} />
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <span>Aprender. Ensinar. Transformar.</span>
        <nav aria-label="Rodapé Faculdade">
          <Link href="/">
            Início <ArrowRight size={13} />
          </Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </nav>
        <small>© {new Date().getFullYear()} Nota A</small>
      </footer>
    </FaculdadeEditorial>
  );
}
