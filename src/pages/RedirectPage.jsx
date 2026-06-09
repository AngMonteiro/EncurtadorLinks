import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, query, where, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import styles from './RedirectPage.module.css';

export default function RedirectPage() {
  const { code } = useParams();
  const [status, setStatus] = useState('loading'); // 'loading' | 'notfound' | 'error'

  useEffect(() => {
    async function redirect() {
      try {
        // Busca pelo campo "code" na coleção "links"
        const q = query(collection(db, 'links'), where('code', '==', code));
        const snapshot = await getDocs(q);

        if (snapshot.empty) {
          setStatus('notfound');
          return;
        }

        const linkDoc = snapshot.docs[0];
        const { originalUrl } = linkDoc.data();

        // Incrementa contador atomicamente (sem autenticação, permitido pelas rules)
        await updateDoc(doc(db, 'links', linkDoc.id), {
          clicks: increment(1),
        });

        // Garante que a URL tenha o protocolo para evitar redirecionamento relativo (que causaria 404)
        let destinationUrl = originalUrl;
        if (!/^https?:\/\//i.test(destinationUrl)) {
          destinationUrl = `https://${destinationUrl}`;
        }

        // Redireciona para a URL original
        window.location.href = destinationUrl;
      } catch (err) {
        console.error('Erro no redirecionamento:', err);
        setStatus('error');
      }
    }

    redirect();
  }, [code]);

  if (status === 'loading') {
    return (
      <main className={styles.page}>
        <div className={styles.spinner} aria-hidden="true" />
        <p className={styles.message}>Redirecionando...</p>
      </main>
    );
  }

  if (status === 'notfound') {
    return (
      <main className={styles.page}>
        <span className={styles.icon} aria-hidden="true">🔍</span>
        <h1 className={styles.title}>Link não encontrado</h1>
        <p className={styles.message}>
          O código <strong>/{code}</strong> não existe ou foi excluído.
        </p>
        <a href="/" className={styles.backLink}>← Ir para o início</a>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <span className={styles.icon} aria-hidden="true">⚠️</span>
      <h1 className={styles.title}>Erro ao redirecionar</h1>
      <p className={styles.message}>Tente novamente em instantes.</p>
      <a href="/" className={styles.backLink}>← Ir para o início</a>
    </main>
  );
}
