/** A4 certificate layout — single source for preview, export clone, and coordinate math. */

export const MM_PER_INCH = 25.4;
/** CSS reference pixel density (browser layout). */
export const CSS_DPI = 96;

export const A4 = {
  widthMm: 210,
  heightMm: 297,
  widthPx: Math.round((210 * CSS_DPI) / MM_PER_INCH),
  heightPx: Math.round((297 * CSS_DPI) / MM_PER_INCH),
} as const;

/** Matches birth-certificate-form.css --bcf-pad-page (same on every PDF page) */
export const PAGE_PAD = {
  topMm: 9,
  rightMm: 10,
  bottomMm: 8,
  leftMm: 12,
  css: '9mm 10mm 8mm 12mm',
} as const;

/** Design coordinate space = A4 at 96dpi (210mm layout). */
export const DESIGN_WIDTH_PX = A4.widthPx;
export const DESIGN_HEIGHT_PX = A4.heightPx;

export const TYPOGRAPHY = {
  fontFamily: "Arial, Helvetica, 'Noto Sans Gujarati', 'Nirmala UI', sans-serif",
  gujaratiFamily: "'Noto Sans Gujarati', 'Nirmala UI', sans-serif",
  fillSizePt: 11,
  fillWeight: 600,
  fillLineHeight: 1.25,
  labelSizePt: 9.5,
  digiSizePt: 10,
  /** Minimum readable size — avoid shrinking below this */
  minFillSizePt: 10.5,
  padX: 6,
  padBottom: 3,
  padY: 3,
} as const;

/** Field widths in design px (96dpi) */
export const FIELD_WIDTH_PX = {
  sm: 58,
  md: 100,
  lg: 150,
  xl: 220,
  email: 300,
  ref: 150,
} as const;

export const FIELD_HEIGHT_PX = 24;
export const FIELD_HEIGHT_MULTILINE_PX = 46;
export const DIGI_BOX_PX = 16;

const LINE_CLASS_WIDTH: Record<string, number | 'fill'> = {
  'bcf-line-sm': FIELD_WIDTH_PX.sm,
  'bcf-line-md': FIELD_WIDTH_PX.md,
  'bcf-line-lg': FIELD_WIDTH_PX.lg,
  'bcf-line-xl': FIELD_WIDTH_PX.xl,
  'bcf-line-fill': 'fill',
};

/** Scale design X to another render width (e.g. if preview width drifts). */
export function scaleX(x: number, fromWidth = DESIGN_WIDTH_PX, toWidth = A4.widthPx): number {
  return (x / fromWidth) * toWidth;
}

export function scaleY(y: number, fromHeight = DESIGN_HEIGHT_PX, toHeight = A4.heightPx): number {
  return (y / fromHeight) * toHeight;
}

export function mmToPx(mm: number, dpi: number = CSS_DPI): number {
  return Math.round((mm * dpi) / MM_PER_INCH);
}

export function pxToMm(px: number, dpi: number = CSS_DPI): number {
  return (px * MM_PER_INCH) / dpi;
}

export function resolveFieldWidthPx(
  lineClass = '',
  styleWidth?: string | number
): number | 'fill' | undefined {
  if (styleWidth != null) {
    if (typeof styleWidth === 'number') return styleWidth;
    if (styleWidth === '100%') return 'fill';
    const parsed = parseFloat(styleWidth);
    if (!Number.isNaN(parsed)) return parsed;
  }
  for (const token of lineClass.split(/\s+/)) {
    if (token in LINE_CLASS_WIDTH) return LINE_CLASS_WIDTH[token];
  }
  return FIELD_WIDTH_PX.md;
}

export function toCssWidth(value: number | 'fill' | undefined): string | number | undefined {
  if (value === 'fill') return '100%';
  if (value == null) return undefined;
  return value;
}
