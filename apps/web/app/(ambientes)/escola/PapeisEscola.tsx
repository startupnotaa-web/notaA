'use client';

import { useEffect, useRef, useState } from 'react';
import { carregarAnimacoesEscola } from './EscolaConectada';
import styles from './papeis-escola.module.css';

function useEntradaPapeis() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let revision = 0;
    let context: { revert: () => void } | undefined;
    const start = () => {
      const current = ++revision;
      context?.revert();
      context = undefined;
      if (reduced.matches) return;
      carregarAnimacoesEscola()
        .then((gsap) => {
          if (disposed || reduced.matches || current !== revision) return;
          context = gsap.context(() => {
            gsap.from(el.querySelectorAll('[data-body-paper]'), {
              y: 26,
              opacity: 0,
              duration: 1,
              stagger: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
          }, el);
        })
        .catch(() => {});
    };
    start();
    reduced.addEventListener('change', start);
    return () => {
      disposed = true;
      revision++;
      context?.revert();
      reduced.removeEventListener('change', start);
    };
  }, []);
  return root;
}

const DOCUMENTOS = [
  {
    nome: 'Turmas',
    titulo: 'Um lugar para cada turma.',
    linhas: ['2º A · Manhã', '2º B · Tarde', '3º A · Manhã'],
    detalhe: 'As turmas se organizam por período letivo e turno.',
  },
  {
    nome: 'Disciplinas',
    titulo: 'Cada área, seu espaço.',
    linhas: ['Português', 'Matemática', 'História'],
    detalhe: 'As disciplinas compõem a base acadêmica da instituição.',
  },
  {
    nome: 'Professores',
    titulo: 'Quem ensina, por perto.',
    linhas: ['Professor ↔ Disciplina', 'Disciplina ↔ Turma', 'Turma ↔ Período'],
    detalhe: 'Os vínculos conectam cada professor às suas turmas.',
  },
] as const;

export function PastaAcademica() {
  const root = useEntradaPapeis();
  const [aberta, setAberta] = useState(false);
  const [folha, setFolha] = useState(1);
  return (
    <div ref={root} className={styles.archive}>
      <span className={styles.eyebrow}>
        ESTRUTURA ACADÊMICA <small>EXEMPLO</small>
      </span>
      <div className={styles.folder} data-open={aberta} data-body-paper>
        <div className={styles.folderBack}>
          <span>BASE DA INSTITUIÇÃO</span>
        </div>
        <button
          type="button"
          className={styles.folderCover}
          aria-expanded={aberta}
          aria-controls="escola-documentos-pasta"
          aria-label={aberta ? 'Fechar pasta acadêmica' : 'Abrir pasta acadêmica'}
          onClick={() => setAberta(!aberta)}
        >
          <span>NOTA A / ESCOLA</span>
          <strong>
            Uma base.
            <br />
            Muitas conexões.
          </strong>
          <span className={styles.coverAction}>
            {aberta ? 'Fechar pasta −' : 'Explorar a pasta +'}
          </span>
        </button>
        <div className={styles.documents} id="escola-documentos-pasta" inert={!aberta}>
          {DOCUMENTOS.map((doc, i) => (
            <button
              key={doc.nome}
              type="button"
              className={styles.document}
              data-index={i}
              data-selected={folha === i}
              aria-pressed={folha === i}
              aria-label={`Explorar documento ${doc.nome}`}
              aria-describedby={`escola-documento-exemplo-${i}`}
              onClick={() => setFolha(i)}
            >
              <span className={styles.documentLabel}>
                0{i + 1} / {doc.nome}
              </span>
              <strong>{doc.titulo}</strong>
              <span id={`escola-documento-exemplo-${i}`}>
                {doc.linhas.map((linha) => (
                  <span key={linha} className={styles.documentLine}>
                    {linha}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.archiveNote} aria-live="polite">
        <strong>{aberta ? DOCUMENTOS[folha]!.nome : 'Tudo começa com uma base comum.'}</strong>
        <p>
          {aberta
            ? DOCUMENTOS[folha]!.detalhe
            : 'Abra a pasta para explorar turmas, disciplinas e vínculos.'}
        </p>
      </div>
    </div>
  );
}

const ETAPAS = [
  {
    titulo: 'Defina a base',
    texto: 'Confira períodos, disciplinas e critérios de avaliação.',
    tag: 'PERÍODO LETIVO',
    rabisco: 'Um começo bem preparado.',
  },
  {
    titulo: 'Organize os vínculos',
    texto: 'Reúna alunos, professores e turmas da instituição.',
    tag: 'PESSOAS E TURMAS',
    rabisco: 'Ninguém aprende sozinho.',
  },
  {
    titulo: 'Confira os registros',
    texto: 'Revise os dados importados e valide a configuração.',
    tag: 'REVISÃO DOS DADOS',
    rabisco: 'Cada detalhe conta.',
  },
  {
    titulo: 'Acompanhe a rotina',
    texto: 'Use as informações acadêmicas ao longo do ano.',
    tag: 'AO LONGO DO ANO',
    rabisco: 'Uma escola em movimento.',
  },
] as const;

export function PreparacaoEscola() {
  const root = useEntradaPapeis();
  const [etapa, setEtapa] = useState(0);
  return (
    <section className={styles.preparation} aria-labelledby="caminho-titulo">
      <div className={styles.preparationCopy}>
        <p className={styles.eyebrow}>UMA BASE BEM PREPARADA</p>
        <h2 id="caminho-titulo" className={styles.heading} data-school-reveal>
          Organização começa
          <br />
          antes do primeiro clique.
        </h2>
        <p className={styles.intro}>
          Uma escola inteira se prepara em muitas etapas. Explore os lembretes desse caminho.
        </p>
        <div className={styles.currentNote} aria-live="polite">
          <span>0{etapa + 1} / PREPARAR PARA COMEÇAR</span>
          <h3>{ETAPAS[etapa]!.titulo}</h3>
          <p>{ETAPAS[etapa]!.texto}</p>
        </div>
      </div>
      <div ref={root} className={styles.boardWrap}>
        <div className={styles.board}>
          <span className={styles.thread} aria-hidden="true" />
          <ol className={styles.papers} aria-label="Etapas de preparação da escola">
            {ETAPAS.map((item, i) => (
              <li key={item.titulo} data-position={i} data-front={etapa === i}>
                <button
                  type="button"
                  className={styles.paper}
                  data-body-paper
                  aria-pressed={etapa === i}
                  aria-label={`Explorar etapa ${i + 1}: ${item.titulo}`}
                  onClick={() => setEtapa(i)}
                >
                  <span className={i % 2 ? styles.tape : styles.pin} aria-hidden="true" />
                  <span className={styles.paperLabel}>
                    0{i + 1} / {item.tag}
                  </span>
                  <strong>{item.titulo}</strong>
                  <span className={styles.marks} aria-hidden="true">
                    {i === 0 ? (
                      <span className={styles.calendar}>
                        {Array.from({ length: 21 }, (_, n) => (
                          <i key={n} data-circled={n === 9 || n === 15}>
                            {n + 1}
                          </i>
                        ))}
                      </span>
                    ) : i === 1 ? (
                      <span className={styles.links}>
                        Professor <b>↔</b> Turma
                        <br />
                        Turma <b>↔</b> Alunos
                      </span>
                    ) : i === 2 ? (
                      <span className={styles.review}>
                        ✓ Colunas associadas
                        <br />✓ Dados revisados
                        <br />✓ Configuração conferida
                      </span>
                    ) : (
                      <span className={styles.progress}>
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                  </span>
                  <span className={styles.handwritten}>{item.rabisco}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className={styles.boardHint}>Selecione um lembrete para explorar cada etapa.</p>
      </div>
    </section>
  );
}
