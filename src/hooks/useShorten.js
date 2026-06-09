import { useState } from 'react';
import { collection, addDoc, query, where, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Gera um código curto único de 6 caracteres alfanuméricos e salva no Firestore.
 * @returns {{ shorten: Function, loading: boolean, error: string|null }}
 */
export function useShorten() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Gera string aleatória base36 de 6 chars (a-z + 0-9).
   * @returns {string}
   */
  function generateCode() {
    return Math.random().toString(36).slice(2, 8);
  }

  /**
   * Verifica se o código já existe no Firestore.
   * @param {string} code
   * @returns {Promise<boolean>}
   */
  async function isCodeTaken(code) {
    const q = query(collection(db, 'links'), where('code', '==', code));
    const snap = await getDocs(q);
    return !snap.empty;
  }

  /**
   * Gera código único com retry em caso de colisão.
   * @returns {Promise<string>}
   */
  async function generateUniqueCode() {
    let code = generateCode();
    let attempts = 0;
    while (await isCodeTaken(code) && attempts < 10) {
      code = generateCode();
      attempts++;
    }
    return code;
  }

  /**
   * Encurta a URL e salva no Firestore vinculando ao userId.
   * @param {string} originalUrl - URL original a ser encurtada
   * @param {string} userId - UID do usuário autenticado
   */
  async function shorten(originalUrl, userId) {
    setLoading(true);
    setError(null);

    try {
      const code = await generateUniqueCode();
      await addDoc(collection(db, 'links'), {
        userId,
        originalUrl,
        code,
        clicks: 0,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error('useShorten error:', err);
      setError('Não foi possível encurtar o link. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return { shorten, loading, error };
}
