import { NotaASimbolo } from '@notaa/ui';
import styles from './aluno.module.css';

export function CadernoAluno() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.notebook}>
        <div className={styles.notebookCover}>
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
    </div>
  );
}
