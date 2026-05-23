import type { RefObject } from 'react';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { isVoiceFocusTarget } from '@/lib/speech/fieldVoice';
import { speakGuidance } from '@/lib/speech/speakGuidance';

/** Attach focusin listener — speaks [data-voice-text] on the nearest .field-group ancestor. */
export function setupFormVoiceOnFocus(
  formRef: RefObject<HTMLFormElement | null>,
  language: Language
): () => void {
  const form = formRef.current;
  if (!form) return () => {};

  const onFocusIn = (event: FocusEvent) => {
    if (!isVoiceFocusTarget(event.target)) return;

    const group = (event.target as HTMLElement).closest<HTMLElement>('.field-group[data-voice-text]');
    if (!group) return;

    const text = group.dataset.voiceText?.trim();
    if (!text) return;

    void speakGuidance(text, language);
  };

  form.addEventListener('focusin', onFocusIn);
  return () => form.removeEventListener('focusin', onFocusIn);
}
