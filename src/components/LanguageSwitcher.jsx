import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext';
import { Globe } from 'lucide-react';

/**
 * LanguageSwitcher - Composant de changement de langue FR/EN
 * FWA Standard: Design minimaliste avec animation
 */
const LanguageSwitcher = ({ variant = 'default' }) => {
  const { lang, toggleLanguage, t } = useLanguage();

  if (variant === 'minimal') {
    return (
      <motion.button
        onClick={toggleLanguage}
        className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-zinc-500 hover:text-white transition-colors duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t('lang.switch')}
      >
        <span className={lang === 'fr' ? 'text-orange-600' : ''}>FR</span>
        <span className="text-zinc-700">/</span>
        <span className={lang === 'en' ? 'text-orange-600' : ''}>EN</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 border border-zinc-800 hover:border-orange-600 transition-colors duration-300 group"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={t('lang.switch')}
    >
      <Globe className="w-4 h-4 text-zinc-500 group-hover:text-orange-600 transition-colors" />
      <span className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-500 group-hover:text-white transition-colors">
        {lang === 'fr' ? 'FR' : 'EN'}
      </span>
    </motion.button>
  );
};

export default LanguageSwitcher;
