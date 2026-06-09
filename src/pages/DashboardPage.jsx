import { useAuth } from '../hooks/useAuth';
import { useLinks } from '../hooks/useLinks';
import Navbar from '../components/shared/Navbar';
import ShortenForm from '../components/dashboard/ShortenForm';
import LinkList from '../components/dashboard/LinkList';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const { links, loading } = useLinks(user?.uid);

  return (
    <div className={styles.layout}>
      <Navbar user={user} />

      <main className={styles.main}>
        {/* Seção de encurtamento */}
        <section className={styles.shortenSection} aria-labelledby="shorten-heading">
          <h1 id="shorten-heading" className={styles.heading}>
            Encurtar novo link
          </h1>
          <ShortenForm userId={user?.uid} />
        </section>

        {/* Divisor */}
        <hr className={styles.divider} />

        {/* Lista em tempo real */}
        <section className={styles.listSection}>
          <LinkList links={links} loading={loading} />
        </section>
      </main>
    </div>
  );
}
