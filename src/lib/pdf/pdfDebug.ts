import { A4, CSS_DPI, pxToMm } from './certificateLayout';

export interface PageCaptureMetrics {
  pageIndex: number;
  cssWidthPx: number;
  cssHeightPx: number;
  canvasWidthPx: number;
  canvasHeightPx: number;
  captureScale: number;
  pdfWidthMm: number;
  pdfHeightMm: number;
  aspectCss: number;
  aspectCanvas: number;
  aspectPdf: number;
}

export function logPdfCaptureMetrics(metrics: PageCaptureMetrics): void {
  const ratioDrift =
    Math.abs(metrics.aspectCanvas - metrics.aspectCss) > 0.02 ? '⚠️ aspect drift' : 'ok';
  console.group(`[PDF Export] Page ${metrics.pageIndex + 1} (${ratioDrift})`);
  console.table({
    'CSS size (px)': `${metrics.cssWidthPx} × ${metrics.cssHeightPx}`,
    'Canvas (px)': `${metrics.canvasWidthPx} × ${metrics.canvasHeightPx}`,
    'Capture scale': metrics.captureScale,
    'PDF size (mm)': `${metrics.pdfWidthMm.toFixed(2)} × ${metrics.pdfHeightMm.toFixed(2)}`,
    'A4 target (mm)': `${A4.widthMm} × ${A4.heightMm}`,
    'CSS aspect': metrics.aspectCss.toFixed(4),
    'Canvas aspect': metrics.aspectCanvas.toFixed(4),
    'PDF aspect': metrics.aspectPdf.toFixed(4),
    'CSS DPI basis': CSS_DPI,
  });
  console.groupEnd();
}

export function buildPageMetrics(
  pageIndex: number,
  cssWidthPx: number,
  cssHeightPx: number,
  canvas: HTMLCanvasElement,
  captureScale: number
): PageCaptureMetrics {
  const pdfWidthMm = pxToMm(canvas.width / captureScale);
  const pdfHeightMm = pxToMm(canvas.height / captureScale);
  return {
    pageIndex,
    cssWidthPx,
    cssHeightPx,
    canvasWidthPx: canvas.width,
    canvasHeightPx: canvas.height,
    captureScale,
    pdfWidthMm,
    pdfHeightMm,
    aspectCss: cssWidthPx / cssHeightPx,
    aspectCanvas: canvas.width / canvas.height,
    aspectPdf: pdfWidthMm / pdfHeightMm,
  };
}
