export type CertificateFormData = Record<string, string | boolean | undefined>;

export interface CertificateFormDraft {
  data: CertificateFormData;
  currentStep: number;
  completedSteps: number[];
  savedAt: number;
}

const SAVE_DEBOUNCE_MS = 400;

function isDraftEmpty(data: CertificateFormData): boolean {
  return Object.values(data).every(
    (value) => value === undefined || value === '' || value === false
  );
}

export function loadCertificateFormDraft(storageKey: string): CertificateFormDraft | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as CertificateFormDraft;
    if (!parsed?.data || typeof parsed.currentStep !== 'number') return null;
    if (isDraftEmpty(parsed.data)) return null;

    return {
      data: parsed.data,
      currentStep: parsed.currentStep,
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
      savedAt: parsed.savedAt ?? Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveCertificateFormDraft(storageKey: string, draft: Omit<CertificateFormDraft, 'savedAt'>) {
  if (typeof window === 'undefined') return;

  try {
    if (isDraftEmpty(draft.data)) {
      localStorage.removeItem(storageKey);
      return;
    }

    const payload: CertificateFormDraft = {
      ...draft,
      savedAt: Date.now(),
    };
    localStorage.setItem(storageKey, JSON.stringify(payload));
  } catch {
    // Ignore quota / private mode errors
  }
}

export function clearCertificateFormDraft(storageKey: string) {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Ignore
  }
}

export const BIRTH_CERTIFICATE_DRAFT_KEY = 'bnp-birth-certificate-draft';
export const DEATH_CERTIFICATE_DRAFT_KEY = 'bnp-death-certificate-draft';

export function createDebouncedDraftSaver(storageKey: string) {
  let timer: ReturnType<typeof setTimeout> | null = null;

  return (draft: Omit<CertificateFormDraft, 'savedAt'>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      saveCertificateFormDraft(storageKey, draft);
      timer = null;
    }, SAVE_DEBOUNCE_MS);
  };
}
