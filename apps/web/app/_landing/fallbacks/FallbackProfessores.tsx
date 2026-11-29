import styles from '../../(ambientes)/professores/professor.module.css';

/** Yellow notebook remains visible while loading and when motion is reduced. */
export function FallbackProfessores() {
  return (
    <div className={styles.fallbackScene} aria-hidden="true">
      <div className={styles.fallbackBook}>
        <i />
        <span>NOTA A / PROFESSOR</span>
        <strong>
          Cada aluno,
          <br />
          um novo
          <br />
          caminho.
        </strong>
        <small>A · B · C · D · E</small>
      </div>
    </div>
  );
}
