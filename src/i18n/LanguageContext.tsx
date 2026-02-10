import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Language, Translations } from './types.ts';
import { Language as LanguageValues } from './types.ts';
import { es } from './es.ts';
import { en } from './en.ts';

interface LanguageContextValue {
  language: Language;
  translations: Translations;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const translationMap: Record<Language, Translations> = {
  [LanguageValues.ES]: es,
  [LanguageValues.EN]: en,
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(LanguageValues.ES);

  const translations = translationMap[language];

  return (
    <LanguageContext value={{ language, translations, setLanguage }}>
      {children}
    </LanguageContext>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (context === null) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
