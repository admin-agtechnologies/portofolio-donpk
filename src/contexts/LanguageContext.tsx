// src/contexts/LanguageContext.tsx
"use client";

import { createContext, useState, useEffect, ReactNode } from 'react';

// Définir les langues possibles
export type Locale = 'fr' | 'en';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

// Créer le contexte avec une valeur par défaut
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Créer le "Provider" qui enveloppera notre application
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  const [locale, setLocaleState] = useState<Locale>('en'); // Anglais par défaut au premier chargement

  useEffect(() => {
    try {
      const saved = localStorage.getItem('locale') as Locale | null;
      if (saved && ['fr', 'en'].includes(saved)) {
        setLocaleState(saved);
      }
    } catch {
      // localStorage might be unavailable or throw; fall back to default
    }
    setMounted(true);
  }, []);

  // Fonction pour changer la langue et la sauvegarder
  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
  };

  if (!mounted) {
    return null; // Avoid hydration mismatch
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
};