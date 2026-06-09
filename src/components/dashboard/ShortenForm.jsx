import { useState } from 'react';
import { useShorten } from '../../hooks/useShorten';
import styles from './ShortenForm.module.css';

export default function ShortenForm({ userId }) {
  const [url, setUrl] = useState('');
  const { shorten, loading, error } = useShorten();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim()) return;

    await shorten(url.trim(), userId);
    setUrl('');
  }

  return (
    <form id="shorten-form" className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <input
          id="url-input"
          type="url"
          className={styles.input}
          placeholder="Cole a URL longa aqui... https://exemplo.com/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          autoComplete="off"
        />
        <button
          id="btn-shorten"
          type="submit"
          className={styles.btn}
          disabled={loading || !url.trim()}
        >
          {loading ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : (
            '✂ Encurtar'
          )}
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">{error}</p>
      )}
    </form>
  );
}
