import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowDown,
  Layers3,
  ShieldCheck,
  FileSpreadsheet,
  UsersRound,
  Plus,
  Check,
  MoveUpRight,
} from 'lucide-react';
import { NotaASimbolo } from '@notaa/ui';
import { metadadosDaPagina } from '../../../lib/publico/site';
import { PalcoEscola } from '../../_landing/componentes/Palcos';
import { EscolaConectada, RotinaEscola, LaboratorioMedia } from './EscolaConectada';
import styles from './escola.module.css';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A para escolas: uma escola inteira, conectada',
  descricao:
    'Organize turmas, regras de avaliação, importações e boletins no ambiente da instituição. Explore a proposta do Nota A para a gestão escolar.',
  caminho: '/escola',
  imagem: 'escola',
});
const FAQ = [
  [
    'Esta página mostra dados de uma escola real?',
    'Não. A maquete, os registros e a simulação são ilustrativos. Nenhuma interação desta página altera dados de uma instituição.',
  ],
  [
    'Posso configurar a regra da minha instituição?',
    'O ambiente acadêmico permite configurar períodos, escala de notas, pesos, arredondamento, recuperação e critérios de aprovação. A configuração precisa ser conferida pela instituição.',
  ],
  [
    'E as planilhas que a secretaria já utiliza?',
    'O fluxo de importação aceita CSV e XLSX, com associação de colunas e revisão dos registros antes da confirmação.',
  ],
  [
    'Todos têm o mesmo acesso?',
    'Não. O acesso depende do perfil e dos vínculos com a instituição. A equipe responsável organiza as turmas e os vínculos de professores.',
  ],
];
export default function Escola() {
  return (
    <EscolaConectada>
      <a className={styles.skip} href="#conteudo">
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Nota A, página inicial">
          <NotaASimbolo />
          <span>Nota A</span>
          <small>ESCOLA</small>
        </Link>
        <nav aria-label="Navegação Escola">
          <a href="#rotina">A rotina</a>
          <a href="#regra">Suas regras</a>
          <a href="#conexoes">Quem participa</a>
        </nav>
        <Link className={styles.headerAccess} href="/login">
          Acessar <ArrowUpRight size={16} />
        </Link>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <div className={styles.dark}>
          <section className={styles.hero} aria-labelledby="escola-titulo">
            <div className={styles.heroIntro}>
              <p className={styles.eyebrow}>
                <span /> NOTA A PARA INSTITUIÇÕES
              </p>
              <span className={styles.heroIndex}>ORGANIZAR PARA FAZER ACONTECER.</span>
            </div>
            <h1 id="escola-titulo" data-school-title>
              Uma escola inteira.
              <br />
              <span>Na mesma direção.</span>
            </h1>
            <div className={styles.heroBottom}>
              <p>
                Quando a gestão se conecta,
                <br />a educação ganha espaço.
              </p>
              <div>
                <p>
                  Turmas, regras de avaliação e informações acadêmicas organizadas. Uma base comum
                  para quem faz a escola acontecer.
                </p>
                <a href="#rotina" className={styles.lightButton}>
                  Explore a sua escola <ArrowDown size={18} />
                </a>
              </div>
            </div>
            <div className={styles.campus}>
              <span className={styles.campusLabel}>UMA VISÃO DO CONJUNTO</span>
              <PalcoEscola
                className={styles.scene}
                fallback={
                  <div className={styles.campusFallback} aria-hidden="true">
                    <div />
                    <div />
                    <div />
                    <div />
                    <div />
                  </div>
                }
              />
              <div className={`${styles.campusTag} ${styles.tagA}`}>
                <UsersRound size={17} />
                <span>
                  Pessoas conectadas<small>VÍNCULOS E TURMAS</small>
                </span>
              </div>
              <div className={`${styles.campusTag} ${styles.tagB}`}>
                <Layers3 size={17} />
                <span>
                  Uma base organizada<small>REGRAS E INFORMAÇÕES</small>
                </span>
              </div>
              <p className={styles.campusNote}>
                Maquete conceitual interativa · mova o cursor para explorar
              </p>
            </div>
            <div className={styles.heroFoot}>
              <span>DO PRIMEIRO CADASTRO AO BOLETIM.</span>
              <span>
                Menos dispersão. Mais clareza. <MoveUpRight size={15} />
              </span>
            </div>
          </section>
        </div>
        <div className={styles.white}>
          <section id="rotina" className={styles.routine} aria-labelledby="rotina-titulo">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>01 / CADA ETAPA ENCONTRA SEU LUGAR</p>
                <h2 id="rotina-titulo" data-school-reveal>
                  A rotina é complexa.
                  <br />
                  <span>A visão pode ser simples.</span>
                </h2>
              </div>
              <p>
                Explore quatro partes da organização acadêmica. Informações que se encontram ao
                longo do ano letivo.
              </p>
            </div>
            <RotinaEscola />
          </section>
          <section id="regra" className={styles.ruleSection} aria-labelledby="regra-titulo">
            <div className={styles.ruleCopy}>
              <p className={styles.eyebrow}>02 / A REGRA É DA SUA ESCOLA</p>
              <h2 id="regra-titulo" data-school-reveal>
                O cálculo aparece.
                <br />
                <span>A regra também.</span>
              </h2>
              <p>
                Pesos, períodos e critérios precisam estar claros para a equipe. A tecnologia
                organiza o cálculo; a instituição define e confere suas regras.
              </p>
              <div className={styles.rulePrinciple}>
                <ShieldCheck size={23} />
                <p>
                  Critérios explícitos.
                  <br />
                  <strong>Resultados que podem ser conferidos.</strong>
                </p>
              </div>
              <p className={styles.smallNote}>
                Ao lado, uma média ponderada simplificada. O ambiente acadêmico possui sua própria
                configuração e motor de cálculo.
              </p>
            </div>
            <LaboratorioMedia />
          </section>
          <section id="conexoes" className={styles.people} aria-labelledby="pessoas-titulo">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>03 / CADA PESSOA, SEU PAPEL</p>
                <h2 id="pessoas-titulo" data-school-reveal>
                  A mesma escola.
                  <br />
                  <span>Olhares que se completam.</span>
                </h2>
              </div>
              <p>
                Uma comunidade não precisa de acessos iguais. Precisa de informações disponíveis
                para a pessoa certa.
              </p>
            </div>
            <div className={styles.peopleGrid}>
              {[
                {
                  n: '01',
                  title: 'Gestão',
                  text: 'Organiza a base acadêmica, configura períodos e regras e acompanha as informações da instituição.',
                  icon: Layers3,
                },
                {
                  n: '02',
                  title: 'Professores',
                  text: 'Acessam suas turmas e acompanham os alunos conforme os vínculos e as permissões do perfil.',
                  icon: UsersRound,
                },
                {
                  n: '03',
                  title: 'Alunos e responsáveis',
                  text: 'Consultam as informações disponibilizadas no ambiente, de acordo com seu acesso e seus vínculos.',
                  icon: FileSpreadsheet,
                },
              ].map(({ n, title, text, icon: Icon }) => (
                <article key={n} data-school-reveal>
                  <div>
                    <span>{n}</span>
                    <Icon size={26} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className={styles.permission}>
                    <Check size={13} /> Acesso conforme o perfil
                  </span>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.pathway} aria-labelledby="caminho-titulo">
            <div>
              <p className={styles.eyebrow}>UMA BASE BEM PREPARADA</p>
              <h2 id="caminho-titulo" data-school-reveal>
                Organização começa
                <br />
                antes do primeiro clique.
              </h2>
            </div>
            <ol>
              {[
                ['Defina a base', 'Confira períodos, disciplinas e critérios de avaliação.'],
                ['Organize os vínculos', 'Reúna alunos, professores e turmas da instituição.'],
                ['Confira os registros', 'Revise os dados importados e valide a configuração.'],
                ['Acompanhe a rotina', 'Use as informações acadêmicas ao longo do ano.'],
              ].map(([title, text], i) => (
                <li key={title} data-school-reveal>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <ArrowUpRight size={20} />
                </li>
              ))}
            </ol>
          </section>
          <section className={styles.faq} aria-labelledby="faq-titulo">
            <div>
              <p className={styles.eyebrow}>PARA DEIXAR CLARO</p>
              <h2 id="faq-titulo">
                Antes de
                <br />
                <span>começar.</span>
              </h2>
            </div>
            <div>
              {FAQ.map(([q, a]) => (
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
          <section className={styles.closing}>
            <div className={styles.closingGraphic} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div>
              <p className={styles.eyebrow}>UMA NOVA PERSPECTIVA PARA A GESTÃO</p>
              <h2 data-school-reveal>
                Mais organização.
                <br />
                Mais espaço para educar.
              </h2>
              <Link href="/cadastro" className={styles.lightButton}>
                Conhecer os acessos <ArrowUpRight size={19} />
              </Link>
              <Link className={styles.closingLogin} href="/login">
                Minha instituição já tem acesso →
              </Link>
            </div>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <NotaASimbolo />
          <span>Nota A</span>
        </Link>
        <p>Aprender. Ensinar. Organizar.</p>
        <nav aria-label="Rodapé Escola">
          <Link href="/">Início</Link>
          <Link href="/aluno">Aluno</Link>
          <Link href="/professores">Professor</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de uso</Link>
        </nav>
        <small>© {new Date().getFullYear()} Nota A</small>
      </footer>
    </EscolaConectada>
  );
}
