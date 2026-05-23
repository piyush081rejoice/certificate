'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { preloadSpeechVoices } from '@/lib/speech/speakGuidance';

const STORAGE_KEY = 'bnp-language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored === 'en' || stored === 'hi' || stored === 'gu') {
      setLanguageState(stored);
    }
    preloadSpeechVoices();
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'gu' ? 'gu' : lang === 'hi' ? 'hi' : 'en';
  }, []);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}

/** Optional hook when provider may be absent (e.g. server components) */
export function useLanguageOptional(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  return ctx ?? { language: 'en', setLanguage: () => {} };
}
