import html2canvas from 'html2canvas';
import { A4, CSS_DPI, pxToMm } from './certificateLayout';
import { applyFontsToExportRoot } from './pdfFonts';
import { fixExportLayoutForCanvas } from './pdfExportFixes';
import { applyPdfTextMode } from './pdfTextMode';
import { fixPage2ClipLayout, measurePageForCapture } from './measurePage';

export interface PageCaptureResult {
  canvas: HTMLCanvasElement;
  cssWidthPx: number;
  cssHeightPx: number;
  captureScale: number;
  pdfWidthMm: number;
  pdfHeightMm: number;
}

/**
 * Rasterize one certificate page at 1:1 CSS layout pixels.
 * `captureScale` is only for output sharpness (DPI), not layout size.
 */
export async function captureCertificatePage(
  pageEl: HTMLElement,
  captureScale: number
): Promise<PageCaptureResult> {
  const { width: cssWidthPx, height: cssHeightPx } = measurePageForCapture(pageEl);

  /* windowWidth > 900px so @media (max-width: 900px) does not stack page-2 columns */
  const canvasWindowWidth = Math.max(cssWidthPx, 1100);

  const canvas = await html2canvas(pageEl, {
    scale: captureScale,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: cssWidthPx,
    height: cssHeightPx,
    windowWidth: canvasWindowWidth,
    windowHeight: cssHeightPx,
    scrollX: 0,
    scrollY: 0,
    x: 0,
    y: 0,
    onclone: (_clonedDoc, element) => {
      const page =
        element.classList.contains('bcf-page')
          ? element
          : element.closest<HTMLElement>('.bcf-page');
      const root =
        element.closest<HTMLElement>('.bcf-pdf-render') ??
        element.closest<HTMLElement>('.bcf-doc');

      if (root instanceof HTMLElement) {
        applyFontsToExportRoot(root);
        if (!root.classList.contains('bcf-pdf-text-mode')) {
          applyPdfTextMode(root);
        }
        fixExportLayoutForCanvas(root);
      }

      if (page instanceof HTMLElement) {
        fixPage2ClipLayout(page);
        page.style.overflow = 'visible';
        page.style.height = 'auto';
      }
    },
  });

  if (canvas.width < 10 || canvas.height < 10) {
    throw new Error('Page capture failed — empty canvas');
  }

  const pdfWidthMm = pxToMm(canvas.width / captureScale, CSS_DPI);
  const pdfHeightMm = pxToMm(canvas.height / captureScale, CSS_DPI);

  return {
    canvas,
    cssWidthPx,
    cssHeightPx,
    captureScale,
    pdfWidthMm,
    pdfHeightMm,
  };
}
