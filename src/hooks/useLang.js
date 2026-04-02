import { useState } from 'react';
import fr from '../i18n/fr.js';
import en from '../i18n/en.js';

export function useLang() {
  const [lang, setLang] = useState('fr');
  const t = lang === 'fr' ? fr : en;
  const toggleLang = () => setLang(l => l === 'fr' ? 'en' : 'fr');
  return { lang, t, toggleLang };
}
