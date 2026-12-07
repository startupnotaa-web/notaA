import type { ReactNode } from 'react';
import styles from './ambientes.module.css';

export default function LayoutAmbientes({ children }: { children: ReactNode }) {
  return <div className={styles.paginas}>{children}</div>;
}
