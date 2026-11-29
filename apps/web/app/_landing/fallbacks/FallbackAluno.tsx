import styles from '../../(ambientes)/aluno/aluno.module.css';
import { NotaASimbolo } from '@notaa/ui';

/** Matching vector/CSS notebook while WebGL loads, and for reduced motion. */
export function FallbackAluno() {
  return (
    <div className={styles.fallbackScene}>
      <div className={styles.fallbackBook}>
        <div className={styles.fallbackCover}>
          <span>
            <NotaASimbolo />
            Nota A
          </span>
          <strong>
            Sua próxima
            <br />
            descoberta.
          </strong>
          <small>UM CADERNO DE POSSIBILIDADES</small>
          <div aria-hidden="true">A&nbsp;&nbsp; B&nbsp;&nbsp; C&nbsp;&nbsp; D&nbsp;&nbsp; E</div>
          <p>QUESTÕES · TRILHAS · REDAÇÃO</p>
        </div>
      </div>
      <div className={styles.fallbackPen} />
    </div>
  );
}
