import LinkCard from './LinkCard';
import LoadingSpinner from '../shared/LoadingSpinner';
import styles from './LinkList.module.css';

export default function LinkList({ links, loading }) {
  if (loading) return <LoadingSpinner fullscreen={false} />;

  if (links.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon} aria-hidden="true">🔗</span>
        <p className={styles.emptyText}>Nenhum link encurtado ainda.</p>
        <p className={styles.emptyHint}>Cole uma URL acima e clique em "Encurtar".</p>
      </div>
    );
  }

  return (
    <section aria-label="Seus links encurtados">
      <h2 className={styles.heading}>
        Seus Links
        <span className={styles.count}>{links.length}</span>
      </h2>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </section>
  );
}
