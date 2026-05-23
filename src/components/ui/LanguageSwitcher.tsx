'use client';
import React from 'react';
import { Globe } from 'lucide-react';

export type Language = 'en' | 'hi' | 'gu';

interface LanguageSwitcherProps {
  value: Language;
  onChange: (lang: Language) => void;
}

const langs: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'hi', label: 'Hindi', native: 'हि' },
  { code: 'gu', label: 'Gujarati', native: 'ગુ' },
];

export default function LanguageSwitcher({ value, onChange }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-1.5 bg-muted rounded-full p-1">
      <Globe size={14} className="text-muted-foreground ml-1.5 flex-shrink-0" />
      {langs.map((lang) => (
        <button
          key={`lang-${lang.code}`}
          onClick={() => onChange(lang.code)}
          className={`lang-chip py-1 px-2.5 text-xs ${value === lang.code ? 'active' : ''}`}
          title={lang.label}
          aria-label={`Switch to ${lang.label}`}
        >
          {lang.native}
        </button>
      ))}
    </div>
  );
}
