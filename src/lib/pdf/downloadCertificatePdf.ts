import { jsPDF } from 'jspdf';
import { A4, PAGE_PAD } from './certificateLayout';
import { captureCertificatePage } from './capturePage';
import { ensureCertificateFontsLoaded } from './pdfFonts';
import { fixExportLayoutForCanvas } from './pdfExportFixes';
import { applyPdfTextMode } from './pdfTextMode';
import { buildPageMetrics, logPdfCaptureMetrics } from './pdfDebug';

export interface DownloadPdfOptions {
  pageSelector?: string;
  /**
   * Sharpness multiplier only (2 = 192dpi raster from 96dpi layout).
   * Does NOT change layout coordinates.
   */
  captureScale?: number;
  /** @deprecated Use captureScale */
  scale?: number;
  /** Outline field boxes on export clone */
  debugFields?: boolean;
  /** Log coordinate / scaling metrics to console */
  debug?: boolean;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function prepareExportClone(source: HTMLElement, elementId: string, debugFields: boolean): HTMLElement {
  const clone = source.cloneNode(true) as HTMLElement;
  clone.id = `${elementId}-pdf-clone`;
  clone.classList.add('bcf-pdf-render');
  if (debugFields) {
    clone.classList.add('bcf-pdf-debug');
  }
  clone.style.margin = '0';
  clone.style.padding = '0';
  clone.style.boxSizing = 'border-box';
  clone.style.background = '#ffffff';

  const wrap = clone.querySelector<HTMLElement>('.bcf-doc-wrap');
  if (wrap) {
    wrap.style.margin = '0';
    wrap.style.padding = '0';
    wrap.style.background = '#ffffff';
  }

  return clone;
}

/** Same top/edge padding on every form page in the PDF */
function prepareExportPage(page: HTMLElement): void {
  page.style.margin = '0';
  page.style.marginTop = '0';
  page.style.marginBottom = '0';
  page.style.border = 'none';
  page.style.overflow = 'visible';
  page.style.boxSizing = 'border-box';
  page.style.width = '210mm';
  page.style.maxWidth = '210mm';
  page.style.minWidth = '210mm';
  page.style.padding = PAGE_PAD.css;
  page.style.paddingTop = `${PAGE_PAD.topMm}mm`;
  page.style.paddingBottom = `${PAGE_PAD.bottomMm + 4}mm`;

  const header = page.querySelector<HTMLElement>('.bcf-p1-header');
  if (header) {
    header.style.marginBottom = '8px';
    header.style.marginTop = '0';
  }
}

/** Full A4 width; height follows content (no side letterboxing). */
function pageDimensionsMm(capture: Awaited<ReturnType<typeof captureCertificatePage>>): {
  widthMm: number;
  heightMm: number;
} {
  const contentW = capture.pdfWidthMm;
  const contentH = capture.pdfHeightMm;
  if (contentW <= 0 || contentH <= 0) {
    return { widthMm: A4.widthMm, heightMm: A4.heightMm };
  }
  const widthMm = A4.widthMm;
  const heightMm = (contentH / contentW) * widthMm;
  return { widthMm, heightMm };
}

function addPageImageToPdf(
  pdf: jsPDF,
  capture: Awaited<ReturnType<typeof captureCertificatePage>>,
  isNewPage: boolean
): void {
  const imgData = capture.canvas.toDataURL('image/png', 1.0);
  const { widthMm, heightMm } = pageDimensionsMm(capture);

  if (isNewPage) {
    pdf.addPage([widthMm, heightMm], 'p');
  }

  pdf.addImage(imgData, 'PNG', 0, 0, widthMm, heightMm, undefined, 'FAST');
}

/**
 * Downloads PDF from an off-screen clone matching preview dimensions (210mm @ 96dpi).
 */
export async function downloadCertificatePdf(
  elementId: string,
  filename: string,
  options: DownloadPdfOptions = {}
): Promise<void> {
  const source = document.getElementById(elementId);
  if (!source) {
    throw new Error(`Certificate element #${elementId} not found`);
  }

  const pageSelector = options.pageSelector ?? '.bcf-page';
  const captureScale = options.captureScale ?? options.scale ?? 2;
  const debug = options.debug ?? process.env.NODE_ENV === 'development';

  const sandbox = document.createElement('div');
  sandbox.setAttribute('aria-hidden', 'true');
  sandbox.className = 'bcf-pdf-sandbox';
  Object.assign(sandbox.style, {
    position: 'fixed',
    left: '-12000px',
    top: '0',
    width: `${A4.widthPx}px`,
    overflow: 'visible',
    background: '#ffffff',
    zIndex: '-1',
    opacity: '1',
    pointerEvents: 'none',
    margin: '0',
    padding: '0',
  });

  const clone = prepareExportClone(source, elementId, options.debugFields ?? false);
  sandbox.appendChild(clone);
  document.body.appendChild(sandbox);

  try {
    await ensureCertificateFontsLoaded();
    await delay(300);

    const pages = Array.from(clone.querySelectorAll<HTMLElement>(pageSelector));
    if (pages.length === 0) {
      throw new Error('No certificate pages found to export');
    }

    pages.forEach(prepareExportPage);
    applyPdfTextMode(clone);
    fixExportLayoutForCanvas(clone);
    await delay(350);

    let pdf: jsPDF | null = null;

    for (let i = 0; i < pages.length; i++) {
      const capture = await captureCertificatePage(pages[i], captureScale);
      const { widthMm, heightMm } = pageDimensionsMm(capture);

      if (debug) {
        logPdfCaptureMetrics(
          buildPageMetrics(
            i,
            capture.cssWidthPx,
            capture.cssHeightPx,
            capture.canvas,
            capture.captureScale
          )
        );
      }

      if (pdf === null) {
        pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: [widthMm, heightMm],
          compress: true,
        });
        addPageImageToPdf(pdf, capture, false);
      } else {
        addPageImageToPdf(pdf, capture, true);
      }
    }

    if (!pdf) {
      throw new Error('PDF generation failed');
    }

    pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
  } finally {
    document.body.removeChild(sandbox);
  }
}
