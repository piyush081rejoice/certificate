import type { Language } from '@/components/ui/LanguageSwitcher';

const LANG_CODE: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
};

const TTS_LANG: Record<Language, string> = {
  en: 'en',
  hi: 'hi',
  gu: 'gu',
};

/** Server audio playback speed (Google TTS has no speed param — use HTMLAudioElement) */
const AUDIO_PLAYBACK_RATE: Record<Language, number> = {
  en: 1.15,
  hi: 1.35,
  gu: 1.35,
};

/** Pause between chunks when text exceeds TTS length limit */
const CHUNK_GAP_MS = 50;

const SPEECH_RATE: Record<Language, number> = {
  en: 1.05,
  hi: 1.0,
  gu: 1.0,
};

/** Only used for browser word-by-word fallback */
const WORD_GAP_MS: Record<Language, number> = {
  en: 0,
  hi: 35,
  gu: 35,
};

const TTS_MAX_CHARS = 200;

let voicesCache: SpeechSynthesisVoice[] | null = null;
let voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;
let activeSession = 0;
let activeAudio: HTMLAudioElement | null = null;

function getSynth(): SpeechSynthesis | null {
  if (typeof window === 'undefined') return null;
  return window.speechSynthesis ?? null;
}

/** Load voices (Chrome loads them asynchronously). */
export function getSpeechVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = getSynth();
  if (!synth) return Promise.resolve([]);

  const existing = synth.getVoices();
  if (existing.length > 0) {
    voicesCache = existing;
    return Promise.resolve(existing);
  }

  if (voicesCache?.length) return Promise.resolve(voicesCache);

  if (!voicesPromise) {
    voicesPromise = new Promise((resolve) => {
      const finish = () => {
        voicesCache = synth.getVoices();
        resolve(voicesCache);
      };

      const onVoicesChanged = () => {
        synth.removeEventListener('voiceschanged', onVoicesChanged);
        finish();
      };

      synth.addEventListener('voiceschanged', onVoicesChanged);
      window.setTimeout(() => {
        synth.removeEventListener('voiceschanged', onVoicesChanged);
        finish();
      }, 600);
    });
  }

  return voicesPromise;
}

function voiceScore(voice: SpeechSynthesisVoice, lang: Language): number {
  const code = LANG_CODE[lang].toLowerCase();
  const l = voice.lang.toLowerCase();
  const name = voice.name.toLowerCase();
  let score = 0;

  if (l === code) score += 100;
  else if (l.startsWith(lang)) score += 85;
  else if (l.includes(lang)) score += 40;

  if (lang === 'gu' && (name.includes('gujarati') || name.includes('google gujarati'))) {
    score += 35;
  }
  if (lang === 'hi' && (name.includes('hindi') || name.includes('heera') || name.includes('google hindi'))) {
    score += 35;
  }
  if (/google|microsoft|natural|neural|online/i.test(name)) score += 15;
  if (voice.localService) score += 8;

  return score;
}

export function pickVoiceForLanguage(
  voices: SpeechSynthesisVoice[],
  lang: Language
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  const best = [...voices].sort((a, b) => voiceScore(b, lang) - voiceScore(a, lang))[0];
  return voiceScore(best, lang) >= 40 ? best : undefined;
}

/** Split long guidance into API-sized chunks (prefer breaking at spaces-[200] limit). */
function splitIntoTtsChunks(text: string, maxLen = TTS_MAX_CHARS - 10): string[] {
  if (text.length <= maxLen) return [text];

  const chunks: string[] = [];
  let rest = text.trim();

  while (rest.length > maxLen) {
    let cut = rest.lastIndexOf(' ', maxLen);
    if (cut < maxLen * 0.5) cut = maxLen;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  return chunks;
}

/** Split guidance into speakable word chunks (browser fallback only). */
export function splitIntoSpeakableWords(text: string): string[] {
  return text
    .trim()
    .split(/[\s,;:.?!\u0964\u0965()]+/)
    .map((w) => w.replace(/^['"“”]+|['"“”]+$/g, ''))
    .filter((w) => w.length > 0);
}

function stopActiveAudio(): void {
  if (!activeAudio) return;
  activeAudio.pause();
  activeAudio.src = '';
  activeAudio = null;
}

export function cancelSpeech(): void {
  activeSession += 1;
  getSynth()?.cancel();
  stopActiveAudio();
}

function speakOnceBrowser(
  text: string,
  lang: Language,
  voice: SpeechSynthesisVoice | undefined,
  rate: number
): Promise<void> {
  return new Promise((resolve, reject) => {
    const synth = getSynth();
    if (!synth) {
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_CODE[lang];
    if (voice) utterance.voice = voice;
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      window.clearInterval(keepAlive);
      resolve();
    };

    utterance.onerror = (event) => {
      window.clearInterval(keepAlive);
      const err = event.error;
      if (err === 'interrupted' || err === 'canceled') {
        resolve();
        return;
      }
      reject(new Error('speech error'));
    };

    // Chrome bug: keep synthesis alive during long utterances
    const keepAlive = window.setInterval(() => {
      if (!synth.speaking) {
        window.clearInterval(keepAlive);
        return;
      }
      synth.pause();
      synth.resume();
    }, 8000);

    synth.speak(utterance);
  });
}

function playAudioBlob(blob: Blob, session: number, playbackRate: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (session !== activeSession) {
      resolve(false);
      return;
    }

    stopActiveAudio();
    const objectUrl = URL.createObjectURL(blob);
    const audio = new Audio(objectUrl);
    audio.playbackRate = playbackRate;
    activeAudio = audio;

    const cleanup = () => {
      URL.revokeObjectURL(objectUrl);
      if (activeAudio === audio) activeAudio = null;
    };

    audio.onended = () => {
      cleanup();
      resolve(true);
    };
    audio.onerror = () => {
      cleanup();
      resolve(false);
    };

    void audio.play().then(
      () => {},
      () => {
        cleanup();
        resolve(false);
      }
    );
  });
}

/** Server TTS via /api/tts — works when OS has no Gujarati voice installed. */
async function speakViaServer(
  text: string,
  lang: Language,
  session: number,
  playbackRate: number
): Promise<boolean> {
  try {
    const res = await fetch(
      `/api/tts?lang=${TTS_LANG[lang]}&text=${encodeURIComponent(text)}`,
      { cache: 'no-store' }
    );
    if (!res.ok) return false;
    const blob = await res.blob();
    if (!blob.size) return false;
    return playAudioBlob(blob, session, playbackRate);
  } catch {
    return false;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function speakWithBrowser(
  text: string,
  lang: Language,
  session: number,
  wordByWord: boolean
): Promise<void> {
  const synth = getSynth();
  if (!synth) return;

  synth.cancel();
  await delay(40);

  const voices = await getSpeechVoices();
  const voice = pickVoiceForLanguage(voices, lang);
  const rate = SPEECH_RATE[lang];
  const wordGap = WORD_GAP_MS[lang];
  const parts = wordByWord ? splitIntoSpeakableWords(text) : [text];

  for (let i = 0; i < parts.length; i++) {
    if (session !== activeSession) return;
    try {
      await speakOnceBrowser(parts[i], lang, voice, rate);
    } catch {
      if (session !== activeSession) return;
    }
    if (wordByWord && i < parts.length - 1 && session === activeSession) {
      await delay(wordGap);
    }
  }
}

/**
 * Speak field guidance.
 * Gujarati & Hindi use server TTS (reliable on Windows); English uses browser speech.
 */
export async function speakGuidance(text: string, lang: Language): Promise<boolean> {
  const trimmed = text.trim();
  if (!trimmed) return false;

  const session = activeSession + 1;
  activeSession = session;

  getSynth()?.cancel();
  stopActiveAudio();
  await delay(40);

  if (lang === 'gu' || lang === 'hi') {
    const chunks = splitIntoTtsChunks(trimmed);
    const playbackRate = AUDIO_PLAYBACK_RATE[lang];
    let anyPlayed = false;

    for (let i = 0; i < chunks.length; i++) {
      if (session !== activeSession) return anyPlayed;

      const played = await speakViaServer(chunks[i], lang, session, playbackRate);
      if (played) {
        anyPlayed = true;
      } else if (session === activeSession) {
        try {
          const voices = await getSpeechVoices();
          const voice = pickVoiceForLanguage(voices, lang);
          await speakOnceBrowser(chunks[i], lang, voice, SPEECH_RATE[lang]);
          anyPlayed = true;
        } catch {
          /* try next chunk */
        }
      }

      if (i < chunks.length - 1 && session === activeSession) {
        await delay(CHUNK_GAP_MS);
      }
    }

    if (!anyPlayed && session === activeSession) {
      await speakWithBrowser(trimmed, lang, session, false);
      return true;
    }
    return anyPlayed;
  }

  await speakWithBrowser(trimmed, lang, session, false);
  return true;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined';
}

/** Warm up voice list on app load (Chrome loads voices asynchronously). */
export function preloadSpeechVoices(): void {
  void getSpeechVoices();
}
