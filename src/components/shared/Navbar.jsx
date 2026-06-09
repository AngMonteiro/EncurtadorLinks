import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import styles from './Navbar.module.css';

export default function Navbar({ user }) {
  async function handleLogout() {
    await signOut(auth);
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>🔗</span>
        <span className={styles.title}>LinkCurto</span>
      </div>
      <div className={styles.actions}>
        {user?.email && (
          <span className={styles.email}>{user.email}</span>
        )}
        <button
          id="btn-logout"
          className={styles.logoutBtn}
          onClick={handleLogout}
          aria-label="Sair da conta"
        >
          Sair
        </button>
      </div>
    </nav>
  );
}
