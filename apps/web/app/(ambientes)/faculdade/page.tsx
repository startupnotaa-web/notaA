import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { PalcoFaculdade } from '../../_landing/componentes/Palcos';
import { FaculdadeEditorial, ArquivoFaculdade } from './FaculdadeEditorial';
import styles from './faculdade.module.css';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A Faculdade — o conhecimento continua',
  descricao:
    'Uma nova perspectiva para o ensino superior. Conheça a proposta do módulo ENADE da Nota A, em desenvolvimento e sem data de lançamento.',
  caminho: '/faculdade',
  imagem: 'faculdade',
});
const DUVIDAS = [
  [
    'Já posso usar o módulo Faculdade?',
    'Ainda não. O módulo está em desenvolvimento. As possibilidades desta página são propostas e podem mudar. Não há data de lançamento.',
  ],
  [
    'O conteúdo do ENEM será usado aqui?',
    'Não é essa a proposta. O ambiente Faculdade está sendo pensado para o ensino superior e a preparação para o ENADE, com conteúdo próprio.',
  ],
  [
    'Essas páginas são uma demonstração do sistema?',
    'Não. O arquivo interativo apresenta ideias para o módulo, sem dados reais, diagnósticos ou recursos acadêmicos em funcionamento.',
  ],
  [
    'Posso me inscrever no piloto?',
    'As inscrições para o piloto ainda não estão abertas. O escopo e a forma de participação ainda precisam ser definidos.',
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
        </Link>
        <span className={styles.edition}>
          FACULDADE
          <br />
          UMA NOVA PERSPECTIVA
        </span>
        <nav aria-label="Navegação Faculdade">
          <a href="#proposta">
            A proposta <ArrowUpRight size={14} />
          </a>
          <a href="#arquivo">
            Abra o arquivo <ArrowUpRight size={14} />
          </a>
        </nav>
        <Link href="/" className={styles.homeLink}>
          Voltar ao início <ArrowUpRight size={16} />
        </Link>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="faculdade-titulo">
          <div className={styles.heroTop}>
            <span>ENSINO SUPERIOR / NOTA A</span>
            <span className={styles.development}>
              <i /> EM DESENVOLVIMENTO
            </span>
          </div>
          <h1 id="faculdade-titulo">
            <span data-fac-mask>
              <span data-fac-line>O conhecimento</span>
            </span>
            <span data-fac-mask>
              <span data-fac-line>não cabe</span>
            </span>
            <span data-fac-mask>
              <span data-fac-line>
                na <em>prova.</em>
              </span>
            </span>
          </h1>
          <PalcoFaculdade
            className={styles.sculpture}
            fallback={
              <svg className={styles.paperFallback} viewBox="0 0 500 500" aria-hidden="true">
                <ellipse
                  cx="250"
                  cy="250"
                  rx="165"
                  ry="190"
                  fill="none"
                  stroke="var(--surface)"
                  strokeWidth="58"
                  transform="rotate(-28 250 250)"
                />
                <path
                  d="M105 290C125 450 360 470 408 265"
                  fill="none"
                  stroke="var(--home-lavender)"
                  strokeWidth="4"
                />
                <text
                  x="290"
                  y="115"
                  fill="var(--home-navy)"
                  fontSize="17"
                  transform="rotate(46 290 115)"
                >
                  APRENDER
                </text>
              </svg>
            }
          />
          <span className={styles.handwritten}>
            e continua
            <br />
            depois dela.
          </span>
          <div className={styles.heroBottom}>
            <a href="#proposta" className={styles.roundLink} aria-label="Conhecer a proposta">
              <ArrowDown size={24} />
            </a>
            <p>
              Uma formação não se resume ao último exame.
              <br />
              Estamos pensando no caminho inteiro.
            </p>
          </div>
        </section>
        <section id="proposta" className={styles.proposal} aria-labelledby="proposta-titulo">
          <div className={styles.marginNote}>
            <span>ABRINDO A CONVERSA</span>
            <span>01 — 03</span>
          </div>
          <div className={styles.proposalBody}>
            <p className={styles.intro}>
              Entre o que se aprende
              <br />e o que se leva para a vida.
            </p>
            <h2 id="proposta-titulo" data-fac-reveal>
              Há muito mais
              <br />
              para <em>conectar.</em>
            </h2>
            <div className={styles.proposalText}>
              <span className={styles.asterisk} aria-hidden="true">
                ✳
              </span>
              <div>
                <p>
                  A Nota A nasceu para aproximar estudo, ensino e acompanhamento. O ensino superior
                  é o próximo capítulo dessa ideia.
                </p>
                <p>
                  A proposta do módulo Faculdade é reunir preparação para o ENADE e acompanhamento
                  da aprendizagem por curso. Um projeto em construção, com espaço para estudantes e
                  coordenações.
                </p>
                <a href="#arquivo">
                  Veja o que estamos imaginando <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className={styles.kinetic} aria-hidden="true">
          <div data-fac-velocity>
            PENSAR. <em>QUESTIONAR.</em> AVANÇAR. <span>✳</span> PENSAR. <em>QUESTIONAR.</em>{' '}
            AVANÇAR.
          </div>
        </div>
        <section id="arquivo" className={styles.archive} aria-labelledby="arquivo-titulo">
          <div className={styles.archiveHeading}>
            <div>
              <span>ARQUIVO ABERTO / IDEIAS PARA O MÓDULO</span>
              <h2 id="arquivo-titulo">
                O que vem
                <br />
                <em>pela frente?</em>
              </h2>
            </div>
            <p>
              Quatro possibilidades em estudo.
              <br />
              Arraste as páginas para explorar.
            </p>
          </div>
          <ArquivoFaculdade />
        </section>
        <section className={styles.manifesto} aria-labelledby="manifesto-titulo">
          <p>UMA INTENÇÃO PARA O ENSINO SUPERIOR</p>
          <h2 id="manifesto-titulo">
            <span data-fac-reveal>Preparar para o exame.</span>
            <span data-fac-reveal>Olhar para o curso.</span>
            <strong data-fac-reveal>Continuar aprendendo.</strong>
          </h2>
          <div className={styles.manifestoFoot}>
            <span aria-hidden="true">↳</span>
            <p>
              O ENADE é um ponto desse percurso.
              <br />
              Nossa proposta é dar contexto ao que vem antes.
            </p>
          </div>
        </section>
        <section className={styles.status} aria-labelledby="status-titulo">
          <div>
            <span className={styles.statusLabel}>ONDE ESTAMOS</span>
            <h2 id="status-titulo">
              Ainda estamos
              <br />
              <em>escrevendo este capítulo.</em>
            </h2>
          </div>
          <div>
            <p>
              O módulo Faculdade ainda não está disponível. Não há data de lançamento nem inscrições
              abertas para o piloto.
            </p>
            <p>
              O próximo passo é aprofundar a proposta e definir o escopo. As ideias apresentadas
              podem mudar ao longo desse processo.
            </p>
            <span className={styles.statusStamp}>
              EM DESENVOLVIMENTO <span>↗</span>
            </span>
          </div>
        </section>
        <section className={styles.faq} aria-labelledby="duvidas-titulo">
          <div>
            <span>NOTAS DE RODAPÉ</span>
            <h2 id="duvidas-titulo">
              Antes de
              <br />
              virar a página.
            </h2>
          </div>
          <div>
            {DUVIDAS.map(([q, a]) => (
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
        <section className={styles.end} aria-labelledby="fim-titulo">
          <div className={styles.endTop}>
            <span>ESTA HISTÓRIA ESTÁ COMEÇANDO.</span>
            <Link href="/">
              Explore a Nota A <ArrowUpRight size={18} />
            </Link>
          </div>
          <h2 id="fim-titulo" data-fac-reveal>
            Continua<span>↗</span>
          </h2>
          <div className={styles.endBottom}>
            <p>
              Enquanto o próximo capítulo é escrito,
              <br />
              conheça os outros ambientes.
            </p>
            <nav aria-label="Outros ambientes">
              <Link href="/aluno">
                Aluno <ArrowUpRight size={17} />
              </Link>
              <Link href="/professores">
                Professor <ArrowUpRight size={17} />
              </Link>
              <Link href="/escola">
                Escola <ArrowUpRight size={17} />
              </Link>
            </nav>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <span>Faculdade / em desenvolvimento</span>
        <div>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
          <small>© {new Date().getFullYear()}</small>
        </div>
      </footer>
    </FaculdadeEditorial>
  );
}
