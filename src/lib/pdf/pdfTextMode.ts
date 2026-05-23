/**
 * PDF export: replace boxed *values* with plain text. Form layout/labels unchanged.
 */

function cellText(el: Element): string {
  return (el.textContent ?? '').replace(/\u00a0/g, ' ').trim();
}

function digitsFromContainer(container: HTMLElement): string {
  const cells = container.querySelectorAll('.bcf-digi-cell');
  if (cells.length > 0) {
    return Array.from(cells)
      .map((c) => cellText(c))
      .join('');
  }
  return cellText(container);
}

function formatAadhaar(raw: string): string {
  const d = raw.replace(/\D/g, '');
  if (d.length <= 4) return d;
  return d.match(/.{1,4}/g)?.join(' ') ?? d;
}

function makeValueSpan(text: string, kind: 'date' | 'time' | 'aadhaar' | 'mobile' | 'default'): HTMLSpanElement {
  const span = document.createElement('span');
  span.className = `bcf-pdf-value bcf-fill-text bcf-pdf-value--${kind}`;
  span.textContent = text;
  return span;
}

/** Date/time: 20-05-2026, 05:20 — keep am/pm row as-is */
function collapseDigiWrap(wrap: HTMLElement): void {
  let text = '';
  const keep: HTMLElement[] = [];
  let kind: 'date' | 'time' = wrap.classList.contains('bcf-digi-wrap--time') ? 'time' : 'date';

  for (const child of Array.from(wrap.children)) {
    if (!(child instanceof HTMLElement)) continue;
    if (child.classList.contains('bcf-digi-hint')) continue;
    if (child.classList.contains('bcf-digi-sep')) {
      text += cellText(child);
      continue;
    }
    if (child.classList.contains('bcf-digi')) {
      text += digitsFromContainer(child);
      continue;
    }
    if (child.classList.contains('bcf-digi-cell')) {
      text += cellText(child);
      continue;
    }
    if (child.classList.contains('bcf-chk-group')) {
      keep.push(child);
    }
  }

  const valueEl = text ? makeValueSpan(text, kind) : null;
  wrap.innerHTML = '';
  if (valueEl) wrap.appendChild(valueEl);
  keep.forEach((el) => wrap.appendChild(el));
}

function collapseDigiBlock(digi: HTMLElement): void {
  const raw = digitsFromContainer(digi);
  const isMobile = digi.classList.contains('bcf-digi-mobile');
  const text = isMobile ? raw : formatAadhaar(raw);
  const kind = isMobile ? 'mobile' : 'aadhaar';
  digi.replaceWith(makeValueSpan(text, kind));
}

/** Strip white box; keep dotted underline and original width classes */
function flattenFieldBox(box: HTMLElement): void {
  if (box.classList.contains('bcf-ref-line')) return;

  const valueEl = box.querySelector<HTMLElement>('.bcf-field-box__value');
  const text = valueEl ? cellText(valueEl) : cellText(box);

  box.classList.add('bcf-pdf-text-field');
  if (!text) {
    box.classList.add('bcf-pdf-text-empty');
    if (valueEl) valueEl.textContent = '\u00A0';
    return;
  }
  if (valueEl) valueEl.textContent = text;
}

function markCheckbox(chk: HTMLElement): void {
  const box = chk.querySelector<HTMLElement>('.bcf-chk-box');
  const label = chk.querySelector<HTMLElement>('.bcf-chk-label');
  const on = box?.classList.contains('bcf-chk-box--on') ?? false;

  if (label && on && !label.querySelector('.bcf-pdf-chk-mark')) {
    const mark = document.createElement('span');
    mark.className = 'bcf-pdf-chk-mark';
    mark.textContent = '✓ ';
    label.prepend(mark);
  }
  chk.classList.add(on ? 'bcf-pdf-chk-on' : 'bcf-pdf-chk-off');
}

export function applyPdfTextMode(root: HTMLElement): void {
  root.classList.add('bcf-pdf-text-mode');

  root.querySelectorAll<HTMLElement>('.bcf-digi-wrap').forEach(collapseDigiWrap);

  root.querySelectorAll<HTMLElement>('.bcf-digi').forEach((digi) => {
    if (digi.closest('.bcf-digi-wrap')) return;
    collapseDigiBlock(digi);
  });

  root.querySelectorAll<HTMLElement>('.bcf-field-box').forEach(flattenFieldBox);

  root.querySelectorAll<HTMLElement>('.bcf-chk').forEach(markCheckbox);
}
