import { TYPOGRAPHY } from './certificateLayout';

let measureCanvas: HTMLCanvasElement | null = null;

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!measureCanvas) measureCanvas = document.createElement('canvas');
  return measureCanvas.getContext('2d');
}

export function ptToPx(pt: number, dpi = 96): number {
  return (pt * dpi) / 72;
}

export function measureTextWidth(
  text: string,
  fontSizePt: number = TYPOGRAPHY.fillSizePt,
  fontWeight: number | string = TYPOGRAPHY.fillWeight,
  fontFamily: string = TYPOGRAPHY.fontFamily
): number {
  const ctx = getMeasureContext();
  if (!ctx) return text.length * fontSizePt * 0.55;
  const px = ptToPx(fontSizePt);
  ctx.font = `${fontWeight} ${px}px ${fontFamily}`;
  return ctx.measureText(text).width;
}

export interface WrapTextOptions {
  maxWidthPx: number;
  fontSizePt?: number;
  fontFamily?: string;
  fontWeight?: number | string;
  maxLines?: number;
}

/**
 * Word-wrap text to fit a max width (design px). Returns lines for multiline fields.
 */
export function wrapText(
  text: string,
  {
    maxWidthPx,
    fontSizePt = TYPOGRAPHY.fillSizePt,
    fontFamily = TYPOGRAPHY.fontFamily,
    fontWeight = TYPOGRAPHY.fillWeight,
    maxLines = 4,
  }: WrapTextOptions
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [''];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  const fits = (line: string) =>
    measureTextWidth(line, fontSizePt, fontWeight, fontFamily) <= maxWidthPx;

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (fits(candidate)) {
      current = candidate;
      continue;
    }
    if (current) {
      lines.push(current);
      current = word;
    } else {
      // Single word wider than box — break by characters
      let chunk = '';
      for (const ch of word) {
        const next = chunk + ch;
        if (fits(next)) chunk = next;
        else {
          if (chunk) lines.push(chunk);
          chunk = ch;
        }
      }
      current = chunk;
    }
    if (lines.length >= maxLines) break;
  }

  if (current && lines.length < maxLines) lines.push(current);

  if (lines.length > maxLines) {
    const last = lines[maxLines - 1];
    let ellipsized = last;
    while (ellipsized.length > 0 && !fits(`${ellipsized}…`)) {
      ellipsized = ellipsized.slice(0, -1);
    }
    lines[maxLines - 1] = `${ellipsized}…`;
    return lines.slice(0, maxLines);
  }

  return lines.length ? lines : [''];
}

/**
 * Shrink font only down to minPt; prefer ellipsis over aggressive scaling.
 */
export function fitFontSizeToWidth(
  text: string,
  maxWidthPx: number,
  basePt: number = TYPOGRAPHY.fillSizePt,
  minPt: number = TYPOGRAPHY.minFillSizePt
): number {
  if (!text.trim() || maxWidthPx <= 0) return basePt;
  let size = basePt;
  while (size > minPt && measureTextWidth(text, size) > maxWidthPx) {
    size -= 0.25;
  }
  return Math.max(minPt, size);
}

export function contentMaxWidthPx(
  fieldWidthPx: number,
  padX: number = TYPOGRAPHY.padX
): number {
  return Math.max(8, fieldWidthPx - padX * 2);
}
