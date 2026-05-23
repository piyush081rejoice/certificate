/** Legacy draft keys — cleared on submit/download; drafts are no longer saved */
export const BIRTH_CERTIFICATE_DRAFT_KEY = 'bnp-birth-certificate-draft';
export const DEATH_CERTIFICATE_DRAFT_KEY = 'bnp-death-certificate-draft';

export function clearCertificateFormDraft(storageKey: string) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(storageKey);
  } catch {
    // Ignore
  }
}
