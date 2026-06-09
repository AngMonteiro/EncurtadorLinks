import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/auth/LoginForm';
import GoogleButton from '../components/auth/GoogleButton';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) navigate('/', { replace: true });
  }, [user, loading, navigate]);

  if (loading) return <LoadingSpinner />;

  return (
    <main className={styles.page}>
      {/* Decoração de fundo */}
      <div className={styles.bgGlow} aria-hidden="true" />

      <div className={styles.card}>
        {/* Cabeçalho */}
        <header className={styles.header}>
          <div className={styles.logoMark} aria-hidden="true">🔗</div>
          <h1 className={styles.title}>LinkCurto</h1>
          <p className={styles.subtitle}>Encurte links. Acompanhe cliques.</p>
        </header>

        {/* Formulário Google */}
        <section aria-label="Login com Google">
          <GoogleButton />
        </section>

        {/* Divisor */}
        <div className={styles.divider} role="separator">
          <span>ou entre com e-mail</span>
        </div>

        {/* Formulário e-mail/senha */}
        <section aria-label="Login com e-mail e senha">
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
