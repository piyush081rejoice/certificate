'use client';
import React from 'react';
import VoiceButton from './VoiceButton';
import type { Language } from './LanguageSwitcher';
import { getFieldVoiceText } from '@/lib/speech/fieldVoice';

interface FormFieldProps {
  label: string;
  labelHi?: string;
  labelGu?: string;
  voiceEn?: string;
  voiceHi?: string;
  voiceGu?: string;
  language: Language;
  required?: boolean;
  optional?: boolean;
  error?: string;
  helper?: string;
  children: React.ReactNode;
  id?: string;
  /** Play field guidance when an input inside this field receives focus */
  voiceOnFocus?: boolean;
}

const labelMap: Record<Language, (en: string, hi?: string, gu?: string) => string> = {
  en: (en) => en,
  hi: (en, hi) => hi || en,
  gu: (en, hi, gu) => gu || en,
};

export default function FormField({
  label,
  labelHi,
  labelGu,
  voiceEn,
  voiceHi,
  voiceGu,
  language,
  required,
  optional,
  error,
  helper,
  children,
  id,
  voiceOnFocus = true,
}: FormFieldProps) {
  const displayLabel = labelMap[language](label, labelHi, labelGu);
  const voiceText = getFieldVoiceText(language, {
    voiceEn,
    voiceHi,
    voiceGu,
    label,
    labelHi,
    labelGu,
  });
  const voiceTextHi = voiceHi || `कृपया ${labelHi || label} भरें`;
  const voiceTextGu = voiceGu || `કૃપા કરીને ${labelGu || label} ભરો`;

  return (
    <div
      className="field-group"
      {...(voiceOnFocus ? { 'data-voice-text': voiceText } : {})}
    >
      <div className="field-label-row">
        <label htmlFor={id} className="form-label flex-1">
          {displayLabel}
          {required && <span className="text-danger ml-0.5">*</span>}
          {optional && (
            <span className="text-muted-foreground font-400 ml-1 text-xs normal-case">
              (optional)
            </span>
          )}
        </label>
        <VoiceButton
          text={voiceEn || `Please fill in the ${label} field`}
          textHi={voiceTextHi}
          textGu={voiceTextGu}
          language={language}
        />
      </div>
      {helper && <p className="helper-text">{helper}</p>}
      {children}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
