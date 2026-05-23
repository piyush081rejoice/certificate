'use client';
import React, { useState, useCallback, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { toast } from 'sonner';
import type { Language } from './LanguageSwitcher';
import {
  speakGuidance,
  cancelSpeech,
  preloadSpeechVoices,
} from '@/lib/speech/speakGuidance';

interface VoiceButtonProps {
  text: string;
  textHi?: string;
  textGu?: string;
  language: Language;
  size?: number;
}

export default function VoiceButton({
  text,
  textHi,
  textGu,
  language,
  size = 16,
}: VoiceButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    preloadSpeechVoices();
  }, []);

  const getTextForLang = useCallback(() => {
    if (language === 'hi' && textHi) return textHi;
    if (language === 'gu' && textGu) return textGu;
    return text;
  }, [text, textHi, textGu, language]);

  const speak = useCallback(async () => {
    if (speaking) {
      cancelSpeech();
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    try {
      const ok = await speakGuidance(getTextForLang(), language);
      if (!ok) {
        toast.error(
          language === 'hi'
            ? 'आवाज़ चल नहीं सकी — कृपया वॉल्यूम जाँचें'
            : language === 'gu'
              ? 'અવાજ ચાલી શક્યો નહીં — કૃપા કરીને વોલ્યુમ તપાસો'
              : 'Could not play voice — check your volume'
        );
      }
    } finally {
      setSpeaking(false);
    }
  }, [speaking, getTextForLang, language]);

  return (
    <button
      type="button"
      onClick={() => void speak()}
      className={`voice-button ${speaking ? 'speaking' : ''}`}
      title={speaking ? 'Stop voice guidance' : 'Hear field guidance'}
      aria-label={speaking ? 'Stop speaking' : 'Read field guidance aloud'}
    >
      {speaking ? <VolumeX size={size} /> : <Volume2 size={size} />}
    </button>
  );
}
