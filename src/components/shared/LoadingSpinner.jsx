import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ fullscreen = true }) {
  return (
    <div className={fullscreen ? styles.fullscreen : styles.inline}>
      <div className={styles.spinner} role="status" aria-label="Carregando...">
        <div className={styles.ring} />
      </div>
    </div>
  );
}
