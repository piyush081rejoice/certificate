/** Ensure certificate fonts (incl. Gujarati) are loaded before raster capture. */

const GUJARATI_STACK = "'Noto Sans Gujarati', 'Nirmala UI', sans-serif";
const LATIN_STACK = 'Arial, Helvetica, sans-serif';

export async function ensureCertificateFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts?.load) return;

  const loads = [
    document.fonts.load(`400 11pt ${LATIN_STACK}`),
    document.fonts.load(`600 11pt ${LATIN_STACK}`),
    document.fonts.load(`400 11pt ${GUJARATI_STACK}`),
    document.fonts.load(`600 11pt ${GUJARATI_STACK}`),
    document.fonts.load(`700 11pt ${GUJARATI_STACK}`),
    document.fonts.load(`400 9pt ${LATIN_STACK}`),
  ];

  await Promise.allSettled(loads);
  if (document.fonts.ready) {
    await document.fonts.ready;
  }
}

/** Apply font stacks on cloned export DOM (html2canvas font fidelity). */
export function applyFontsToExportRoot(root: HTMLElement): void {
  root.style.fontFamily = `Arial, Helvetica, 'Noto Sans Gujarati', 'Nirmala UI', sans-serif`;
  root.querySelectorAll<HTMLElement>('.bcf-lbl-gu, .bcf-addr-gu-block, .bcf-p2-col-gu').forEach((el) => {
    el.style.fontFamily = "'Noto Sans Gujarati', 'Nirmala UI', sans-serif";
  });
  root.querySelectorAll<HTMLElement>('.bcf-fill-text, .bcf-field-box__value').forEach((el) => {
    el.style.fontFamily = `Arial, Helvetica, 'Noto Sans Gujarati', 'Nirmala UI', sans-serif`;
  });
}
