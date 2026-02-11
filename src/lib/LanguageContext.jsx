import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations, detectLanguage } from './translations';

const LanguageContext = createContext();

/**
 * LanguageProvider - Gestion de la langue FR/EN
 * 
 * Features:
 * - Détection automatique par IP
 * - Persistance dans localStorage
 * - Switcher manuel
 * - FWA Standard
 */
export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('fr');
  const [countryCode, setCountryCode] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Détecte le pays via l'IP
   */
  const detectCountry = useCallback(async () => {
    try {
      // Essayer de récupérer depuis localStorage d'abord
      const savedLang = localStorage.getItem('supermotion-lang');
      if (savedLang) {
        setLang(savedLang);
        setIsLoading(false);
        return;
      }

      // Sinon détecter par IP
      const response = await fetch('https://ipapi.co/json/');
      if (response.ok) {
        const data = await response.json();
        setCountryCode(data.country_code);
        const detectedLang = detectLanguage(data.country_code);
        setLang(detectedLang);
        localStorage.setItem('supermotion-lang', detectedLang);
      } else {
        // Fallback sur le navigateur
        const browserLang = navigator.language || navigator.userLanguage;
        const detectedLang = browserLang.startsWith('fr') ? 'fr' : 'en';
        setLang(detectedLang);
        localStorage.setItem('supermotion-lang', detectedLang);
      }
    } catch (error) {
      console.error('[LanguageContext] Error detecting country:', error);
      // Fallback sur le navigateur
      const browserLang = navigator.language || navigator.userLanguage;
      const detectedLang = browserLang.startsWith('fr') ? 'fr' : 'en';
      setLang(detectedLang);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    detectCountry();
  }, [detectCountry]);

  /**
   * Change la langue manuellement
   */
  const setLanguage = useCallback((newLang) => {
    setLang(newLang);
    localStorage.setItem('supermotion-lang', newLang);
    // Mettre à jour l'attribut lang du HTML
    document.documentElement.lang = newLang;
  }, []);

  /**
   * Toggle entre FR et EN
   */
  const toggleLanguage = useCallback(() => {
    const newLang = lang === 'fr' ? 'en' : 'fr';
    setLanguage(newLang);
  }, [lang, setLanguage]);

  /**
   * Récupère une traduction
   */
  const t = useCallback(
    (key) => {
      const keys = key.split('.');
      let value = translations[lang];
      
      for (const k of keys) {
        if (value && typeof value === 'object') {
          value = value[k];
        } else {
          return key; // Fallback sur la clé si traduction manquante
        }
      }
      
      return value || key;
    },
    [lang]
  );

  const value = {
    lang,
    countryCode,
    isLoading,
    setLanguage,
    toggleLanguage,
    t,
    isFrench: lang === 'fr',
    isEnglish: lang === 'en',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * Hook pour utiliser le contexte de langue
 */
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
