import Link from 'next/link';
import { ArrowUpRight, Plus, ShieldCheck, FileText } from 'lucide-react';
import { CabecalhoAbertura } from './CabecalhoAbertura';
import { FormularioLead } from '../_landing/componentes/FormularioLead';
import { NotaASimbolo } from '@notaa/ui';
import { DADOS_JURIDICOS, juridicoCompleto } from '../../lib/publico/juridico';
import { BOTAO_HOME, FOCO, FORM_HOME } from '../_landing/componentes/estilos';
import { metadadosDaPagina } from '../../lib/publico/site';
import { FundoAbertura } from './FundosHome';
import { SequenciaAbertura } from './SequenciaAbertura';
import { MapaHome } from './MapaHome';
import styles from './home.module.css';
import { CartoesHome } from './CartoesHome';
import { RolagemLenis } from './RolagemLenis';
import { ConexoesHome } from './ConexoesHome';
import { FaqEstavel } from './FaqEstavel';
import { EfeitosRodape } from './EfeitosRodape';
import { DesenhoRolagem } from './DesenhoRolagem';

// A CSP com nonce exige HTML gerado por requisição.
export const dynamic = 'force-dynamic';

export const metadata = metadadosDaPagina({
  titulo: 'Nota A: um ambiente para cada papel',
  descricao:
    'O Nota A reúne o aluno que se prepara para o ENEM, o professor, a escola e, em breve, a faculdade. Um ambiente para cada papel, todos com a mesma base.',
  caminho: '/',
  imagem: 'home',
});

const AMBIENTES = [
  {
    href: '/aluno',
    nome: 'Aluno',
    texto: 'Trilhas, simulados e redação para o ENEM.',
    acao: 'Explorar estudos',
    corCaderno: 'Azul',
    descricao: 'Estude com trilhas, pratique com simulados e acompanhe uma estimativa experimental de desempenho.',
  },
  {
    href: '/professores',
    nome: 'Professor',
    texto: 'Suas turmas e cada avanço, mais perto.',
    acao: 'Conhecer o painel',
    corCaderno: 'Amarelo',
    descricao: 'Organize suas turmas e acompanhe o desempenho dos alunos em um painel.',
  },
  {
    href: '/escola',
    nome: 'Escola',
    texto: 'Frequência, médias e boletins em um só lugar.',
    acao: 'Ver gestão escolar',
    corCaderno: 'Branco',
    descricao: 'Gerencie boletins e frequência e importe as planilhas da secretaria.',
  },
  {
    href: '/faculdade',
    nome: 'Faculdade',
    texto: 'Um novo caminho de preparação para o ENADE.',
    acao: 'Ver o que vem aí',
    corCaderno: 'Rosa',
    descricao:
      'Conheça a proposta do módulo ENADE, em desenvolvimento e ainda sem data de lançamento.',
  },
];

const LARGURA = 'mx-auto w-full max-w-landing px-5 md:px-10';

const TITULO = 'font-display text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.08] tracking-tight';

function CaixaHome() {
  return (
    <div className={styles.footerPackageImage}>
      <div className={styles.footerPackageFace}>
        <div className={styles.footerPackageBrand}>
          <NotaASimbolo className={styles.footerPackageSymbol} />
          <span>Nota A</span>
        </div>
        <strong>Seu ritmo. Seu ENEM.</strong>
        <span className={styles.footerPackageSubtitle}>Trilhas, simulados e redação</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div data-pencil-page data-theme="light" className="relative min-h-screen overflow-x-clip bg-surface font-text text-ink">
      <RolagemLenis />
      <DesenhoRolagem />
      <div className={styles.homeIntro} aria-hidden="true">
        <svg className={styles.homeIntroRibbon} viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path
            d="M-75 -140C-41 65 22 523 135 542C251 560 229 71 355 77C478 83 410 820 523 900C650 988 638 409 773 425C884 438 866 968 1010 1125"
            pathLength="1"
          />
        </svg>
        <div className={styles.homeIntroMark}>
          <NotaASimbolo className="h-auto w-full" />
        </div>
      </div>
      <div>
        <CabecalhoAbertura />
        <main id="conteudo" tabIndex={-1}>
          <section id="sobre" className={styles.clubHero}>
            <div className={styles.clubHeroContainer}>
              <div className={styles.clubHeroInner}>
                <div className={styles.clubHeroContent}>
                  <div className={styles.clubHeroCopy}>
                    <h1 className={styles.clubHeroTitle}>
                      <span>Aprenda.</span>
                      <span>Ensine.</span>
                      <span>Transforme.</span>
                    </h1>
                    <p className={styles.clubHeroParagraph}>
                      Preparação para o ENEM, acompanhamento de turmas e gestão acadêmica
                      em uma plataforma.
                    </p>
                  </div>
                  <Link className={styles.clubHeroAction} href="#ambientes">
                    <span className={styles.clubButtonTextWrap}>
                      <span className={styles.clubButtonBg} />
                      <span className={styles.clubButtonTextOuter}>
                        <span className={styles.clubButtonText}>Escolha seu ambiente</span>
                      </span>
                    </span>
                    <span className={styles.clubButtonIconWrap}>
                      <span className={styles.clubButtonBg} />
                      <span className={styles.clubButtonIconOuter}>
                        <svg viewBox="0 0 14 13" aria-hidden="true">
                          <path d="M13.58 5.66v.845l-5.994 5.66-1.71-2.063a61.427 61.427 0 0 1 4.265-2.988l-.02-.078c-1.828.196-4.107.294-6.387.294H0V4.835h3.734c2.28 0 4.56.098 6.387.294l.02-.059a67.638 67.638 0 0 1-4.265-3.006L7.586 0l5.994 5.66Z" fill="currentColor" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className={styles.clubHeroTextWrap}>
              <div className={styles.clubHeroTextOuter}>
                <p className={styles.clubHeroNote}>Seu próximo passo<br />começa aqui.</p>
              </div>
            </div>
            <FundoAbertura className={styles.clubHeroBackdrop} />
            <SequenciaAbertura
              className={styles.clubHeroSequence}
              elementClassName={styles.clubHeroSequenceElement}
              canvasClassName={styles.clubHeroSequenceCanvas}
            />
          </section>

          <section aria-labelledby="manifesto" className={styles.ribbonSection}>
            <svg
              className={styles.scrollRibbon}
              viewBox="0 0 1440 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="home-scroll-ribbon" x1="0%" y1="0%" x2="100%" y2="76%">
                  <stop stopColor="var(--primary-hover)" />
                  <stop offset=".52" stopColor="var(--brand-blue)" />
                  <stop offset="1" stopColor="var(--brand-blue)" />
                </linearGradient>
              </defs>
              <path
                d="M-500 122C-250 104 257 9 388 67C491 113 521 196 483 290C415 452 259 519 144 474C35 431 68 308 198 245C348 169 621 176 822 265C962 326 1027 443 1130 451C1235 459 1328 369 1420 422C1600 451 1740 468 1900 447C2040 429 2300 447 2600 447"
                pathLength="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <p className={styles.ribbonCallout}>Seu próximo passo começa aqui.</p>
            <div className={`${LARGURA} ${styles.ribbonContent}`}>
              <h2 id="manifesto" className={TITULO}>
                De quem aprende
                <br />
                <span className="text-primary">para quem ensina</span>
                <br />e quem transforma.
              </h2>
              <p className="border-l border-primary pl-5 text-lead text-ink-muted">
                Cada ambiente reúne as ferramentas de que você precisa no dia a dia.
              </p>
            </div>
          </section>

          <ConexoesHome />

          <section id="ambientes" aria-labelledby="como-titulo" className={styles.guide}>
            <div className={LARGURA}>
              <div id="como-funciona" className={styles.guidePanel}>
                <div className={styles.guideBackdrop} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className={styles.guideIntro}>
                  <h2 id="como-titulo" className={TITULO}>
                    Encontre seu ambiente
                  </h2>
                  <p>Conheça os recursos para alunos, professores e escolas. O módulo Faculdade está em desenvolvimento.</p>
                </div>
                <CartoesHome>
                  {AMBIENTES.map(({ href, nome, descricao, corCaderno }, indice) => (
                    <Link key={href} href={href} className={`${styles.guideCard} ${FOCO}`}>
                      <div className={styles.guideCover}>
                        <span className={styles.guideBrand}>Nota A</span>
                        <span className={styles.guideEdition}>
                          Caderno {indice + 1} · {corCaderno}
                        </span>
                      </div>
                      <h3>{nome}</h3>
                      <p>{descricao}</p>
                      <span className={styles.guideAction}>
                        Ver ambiente <ArrowUpRight size={18} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </CartoesHome>
              </div>
            </div>
          </section>

          <section id="base" aria-labelledby="bas" className={styles.impact}>
            <svg
              className={styles.wave}
              viewBox="0 0 1440 70"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 0H1440C1210 0 1080 5 880 8S410 3 305 12 100 28 0 56Z" />
            </svg>
            <svg
              className={`${styles.wave} ${styles.bottomWave}`}
              viewBox="0 0 1440 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 30C96 82 127 108 222 69S356 0 421 10C552 32 735 100 869 100S1216 69 1440 15V100H0Z" />
            </svg>
            <div className={`${LARGURA} ${styles.impactGrid}`}>
              <div className={styles.impactIntro}>
                <p className={styles.eyebrow}>Nossa proposta</p>
                <h2 id="bas">
                  Conectar quem aprende a <span>quem ensina.</span>
                </h2>
                <a href="#contato" className={`${styles.impactLink} ${FOCO}`}>
                  Tecnologia para apoiar o estudo, o ensino e a gestão acadêmica.
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
              <div className={styles.impactStats}>
                <MapaHome />
                <dl className={styles.impactFigures}>
                  <div>
                    <dt>Preparação para o ENEM</dt>
                    <dd>Estudar</dd>
                  </div>
                  <div>
                    <dt>Acompanhamento das turmas</dt>
                    <dd>Ensinar</dd>
                  </div>
                  <div>
                    <dt>Gestão acadêmica</dt>
                    <dd>Organizar</dd>
                  </div>
                </dl>
                <p className={styles.impactNote}>Uma proposta para aproximar alunos, professores e escolas.</p>
              </div>
            </div>
          </section>

          <section id="perguntas" aria-labelledby="perguntas-titulo" className={styles.faqSection}>
            <svg
              className={`${styles.scrollRibbon} ${styles.faqScrollRibbon}`}
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M1800 34C1640 40 1381 48 1331 92C1261 156 1294 285 1194 278C1108 272 1150 71 1057 67C979 64 968 131 867 144C711 164 535 50 300 47C112 45 112 215 -400 159"
                pathLength="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <svg
              className={styles.faqBackdrop}
              viewBox="0 0 1440 640"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <path d="M-158 607C-31 576 -7 294 98 272C213 248 310 396 431 387C575 375 669 168 823 224C958 273 829 437 960 507C1096 579 1232 437 1459 490" />
            </svg>
            <div className={LARGURA}>
              <h2 id="perguntas-titulo" className="font-display">
                Perguntas frequentes
              </h2>
              <FaqEstavel>
                <details name="notaa-perguntas">
                  <summary className={FOCO}>Qual ambiente do Nota A é para mim?<Plus className={styles.faqIcon} aria-hidden="true" /></summary>
                  <p>
                    Escolha Aluno para estudar para o ENEM, Professor para acompanhar turmas ou
                    Escola para a gestão acadêmica. O módulo Faculdade, voltado ao ENADE, está
                    em desenvolvimento e ainda não está disponível.
                  </p>
                </details>
                <details name="notaa-perguntas">
                  <summary className={FOCO}>Posso estudar para o ENEM pelo Nota A?<Plus className={styles.faqIcon} aria-hidden="true" /></summary>
                  <p>
                    Sim. No <Link href="/aluno">ambiente do aluno</Link> você encontra trilhas de
                    estudo e simulados. A estimativa de desempenho é experimental, ainda não
                    calibrada e não substitui o resultado oficial do ENEM.
                  </p>
                </details>
                <details name="notaa-perguntas">
                  <summary className={FOCO}>Como conhecer o Nota A para minha escola?<Plus className={styles.faqIcon} aria-hidden="true" /></summary>
                  <p>
                    Explore os recursos do <Link href="/escola">ambiente da escola</Link> e
                    conheça a proposta de gestão acadêmica. O contato online está em preparação.
                  </p>
                </details>
              </FaqEstavel>
              <a href="#ambientes" className={`${styles.faqAction} ${BOTAO_HOME.primario} gap-2`}>
                Explorar ambientes <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </section>
        </main>
      </div>

      <div className={styles.footerShell} data-notaa-footer-shell>
      <div className={styles.footerTransition}>
        <div className={styles.footerCurve} aria-hidden="true" />
      </div>

      <footer data-notaa-footer className={styles.footer}>
        <EfeitosRodape />
        <div className={`${LARGURA} ${styles.footerFeature}`}>
          <div className={styles.footerFeatureCopy}>
            <Link
              href="/"
              className={`${styles.footerLogo} ${FOCO}`}
              aria-label="Nota A, página inicial"
            >
              <NotaASimbolo className="h-8 w-auto" /> Nota A
            </Link>
            <h2>Seu próximo capítulo começa aqui.</h2>
            <div className={styles.footerShortcuts}>
              <Link href="/cadastro" className={`${styles.footerCreate} ${FOCO}`}>
                Criar conta <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <p className={styles.footerAccess}>
                Já tem uma conta? <Link href="/login" className={FOCO}>Entrar</Link>
              </p>
            </div>
            <a href="#ambientes" className={`${styles.footerDiscover} ${FOCO}`}>
              Conhecer os ambientes <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <section id="contato" aria-labelledby="con" className={styles.footerFeatureContact}>
            <h2 id="con">Conheça o projeto.</h2>
            <p>Explore a proposta do Nota A e os recursos de cada ambiente.</p>
            <FormularioLead
              origem="contato"
              botao="Quero conhecer"
              consentimento="Autorizo o Nota A a usar meu nome e e-mail para responder a este pedido, como descrito na"
              sucesso={{
                titulo: 'Pedido recebido',
                texto: 'Vamos responder por e-mail com o ambiente indicado para você.',
              }}
              estilo={FORM_HOME}
              campos={[
                { nome: 'nome', rotulo: 'Seu nome', tipo: 'text', autoComplete: 'name' },
                { nome: 'email', rotulo: 'Seu e-mail', tipo: 'email', autoComplete: 'email' },
                {
                  nome: 'perfil',
                  rotulo: 'Eu sou',
                  tipo: 'select',
                  opcoes: [
                    { valor: 'aluno', rotulo: 'Aluno que estuda para o ENEM' },
                    { valor: 'professor', rotulo: 'Professor com aulas próprias' },
                    { valor: 'gestor', rotulo: 'Gestor de escola ou instituição' },
                    { valor: 'faculdade', rotulo: 'Tenho interesse no módulo Faculdade' },
                  ],
                },
              ]}
            />
          </section>
        </div>
        <div className={styles.footerBar}>
          <div className={`${LARGURA} ${styles.footerGrid}`}>
            <div className={styles.footerBarLeft}>
            <div className={styles.footerSignature}>
              <Link href="/" className={`${styles.footerSignatureLogo} ${FOCO}`} aria-label="Nota A, página inicial">
                <NotaASimbolo className="h-auto w-8" /> Nota A
              </Link>
              <p>Tecnologia para aprender, ensinar e acompanhar a educação.</p>
            </div>
            <nav aria-label="Rodapé" className={styles.footerNav}>
              <a href="#ambientes" className={FOCO}>
                Soluções
              </a>
              <a href="#sobre" className={FOCO}>
                Sobre
              </a>
              <a href="#base" className={FOCO}>
                Proposta
              </a>
              <a href="#perguntas" className={FOCO}>
                Perguntas frequentes
              </a>
              <a href="#contato" className={FOCO}>
                Saiba mais
              </a>
            </nav>
            </div>
            <div className={styles.legal}>
              <p>© 2026 Nota A. Todos os direitos reservados.</p>
              {juridicoCompleto() && (
                <p>
                  {DADOS_JURIDICOS.razaoSocial}, CNPJ {DADOS_JURIDICOS.cnpj}.
                </p>
              )}
              <div className={styles.footerLegalLinks}>
                <Link href="/privacidade" className={FOCO}>
                  <ShieldCheck size={17} strokeWidth={1.6} aria-hidden="true" /> Privacidade
                </Link>
                <Link href="/termos" className={FOCO}>
                  <FileText size={17} strokeWidth={1.6} aria-hidden="true" /> Termos de uso
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footerPackageVisual} aria-hidden="true">
          <div className={styles.footerPackagePosition}>
            <CaixaHome />
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
