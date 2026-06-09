import { useState } from 'react';
import { doc, deleteDoc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../../firebase';
import styles from './LinkCard.module.css';

const BASE_URL = import.meta.env.VITE_APP_BASE_URL || window.location.origin;

export default function LinkCard({ link }) {
  const { id, originalUrl, code, clicks, createdAt } = link;
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const shortUrl = `${BASE_URL}/r/${code}`;

  async function handleCopy() {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleDelete() {
    if (!confirm('Deseja excluir este link permanentemente?')) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'links', id));
    } catch (err) {
      console.error('Erro ao excluir link:', err);
      setDeleting(false);
    }
  }

  function formatDate(timestamp) {
    if (!timestamp?.toDate) return '—';
    return timestamp.toDate().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  return (
    <article className={`${styles.card} ${deleting ? styles.deleting : ''}`}>
      {/* URL original */}
      <div className={styles.originalUrl} title={originalUrl}>
        <span className={styles.badge}>Original</span>
        <a href={originalUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          {originalUrl}
        </a>
      </div>

      {/* Link encurtado */}
      <div className={styles.shortUrl}>
        <span className={styles.badge} data-type="short">Encurtado</span>
        <a href={shortUrl} target="_blank" rel="noopener noreferrer" className={styles.linkAccent}>
          {shortUrl}
        </a>
      </div>

      {/* Metadados */}
      <div className={styles.meta}>
        <span className={styles.metaItem} title="Cliques">
          <span aria-hidden="true">👆</span> {clicks} {clicks === 1 ? 'clique' : 'cliques'}
        </span>
        <span className={styles.metaItem} title="Data de criação">
          <span aria-hidden="true">📅</span> {formatDate(createdAt)}
        </span>
      </div>

      {/* Ações */}
      <div className={styles.actions}>
        <button
          id={`btn-copy-${code}`}
          className={`${styles.actionBtn} ${copied ? styles.copied : ''}`}
          onClick={handleCopy}
          aria-label="Copiar link encurtado"
        >
          {copied ? '✓ Copiado!' : '📋 Copiar'}
        </button>
        <button
          id={`btn-delete-${code}`}
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={handleDelete}
          disabled={deleting}
          aria-label="Excluir link"
        >
          {deleting ? 'Excluindo...' : '🗑 Excluir'}
        </button>
      </div>
    </article>
  );
}
