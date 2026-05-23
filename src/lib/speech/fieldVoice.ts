import type { Language } from '@/components/ui/LanguageSwitcher';

export function getFieldVoiceText(
  language: Language,
  {
    voiceEn,
    voiceHi,
    voiceGu,
    label,
    labelHi,
    labelGu,
  }: {
    voiceEn?: string;
    voiceHi?: string;
    voiceGu?: string;
    label: string;
    labelHi?: string;
    labelGu?: string;
  }
): string {
  if (language === 'hi') {
    return voiceHi || `कृपया ${labelHi || label} भरें`;
  }
  if (language === 'gu') {
    return voiceGu || `કૃપા કરીને ${labelGu || label} ભરો`;
  }
  return voiceEn || `Please fill in the ${label} field`;
}

export function isVoiceFocusTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest('.voice-button')) return false;
  if (el.matches('input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled])')) {
    return true;
  }
  return false;
}
