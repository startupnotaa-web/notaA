import { NotaASimbolo } from '@notaa/ui';
import styles from './home.module.css';

export function ArteAberturaHome({ exibirFita = true }: { exibirFita?: boolean }) {
  return (
    <>
      {exibirFita && (
        <svg className={styles.homeIntroRibbon} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M-75 -140C-41 65 22 523 135 542C251 560 229 71 355 77C478 83 410 820 523 900C650 988 638 409 773 425C884 438 866 968 1010 1125"
            pathLength="1"
          />
        </svg>
      )}
      <div className={styles.homeIntroMark} aria-hidden="true">
        <NotaASimbolo className="h-auto w-full" />
      </div>
    </>
  );
}
