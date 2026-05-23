import { A4 } from './certificateLayout';

/** Extra pixels so descenders / last row are not clipped by html2canvas */
const CAPTURE_BUFFER_PX = 40;

/**
 * Page 2 uses flex stretch — columns clip overflow. Use flex-start for export.
 */
export function fixPage2ClipLayout(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('.bcf-page-2').forEach((page) => {
    page.style.overflow = 'visible';
    page.style.height = 'auto';
    page.style.minHeight = '0';

    const layout = page.querySelector<HTMLElement>('.bcf-p2-layout');
    if (layout) {
      layout.style.display = 'flex';
      layout.style.flexDirection = 'row';
      layout.style.flexWrap = 'nowrap';
      layout.style.alignItems = 'flex-start';
      layout.style.overflow = 'visible';
      layout.style.height = 'auto';
    }

    const remarks = page.querySelector<HTMLElement>('.bcf-remarks-col');
    if (remarks) {
      remarks.style.width = '24mm';
      remarks.style.minWidth = '24mm';
      remarks.style.flex = '0 0 24mm';
    }

    const columns = page.querySelector<HTMLElement>('.bcf-p2-columns');
    if (columns) {
      columns.style.display = 'flex';
      columns.style.flexDirection = 'row';
      columns.style.flexWrap = 'nowrap';
      columns.style.flex = '1 1 auto';
      columns.style.minWidth = '0';
    }

    page.querySelectorAll<HTMLElement>('.bcf-p2-col').forEach((col) => {
      col.style.flex = '1 1 0';
      col.style.minWidth = '0';
      col.style.width = 'auto';
      col.style.maxWidth = 'none';
    });

    const colGu = page.querySelector<HTMLElement>('.bcf-p2-col-gu');
    if (colGu) {
      colGu.style.borderRight = '1px solid #000';
      colGu.style.borderBottom = 'none';
    }

    page.querySelectorAll<HTMLElement>(
      '.bcf-p2-pair-row, .bcf-death-p2-bilingual-row, .bcf-death-p2-sync-row'
    ).forEach((row) => {
      row.style.display = 'grid';
      row.style.gridTemplateColumns = '1fr 1fr';
    });

    page
      .querySelectorAll<HTMLElement>(
        '.bcf-p2-columns, .bcf-p2-col, .bcf-death-p2-sync-cell, .bcf-death-p2-bi-cell, .bcf-remarks-col, .bcf-p2-field, .bcf-p2-field-body, .bcf-p2-footer, .bcf-p2-sign, .bcf-row-field'
      )
      .forEach((el) => {
        el.style.overflow = 'visible';
        el.style.height = 'auto';
        el.style.minHeight = '0';
      });
  });
}

/**
 * Full scrollable height (not offsetHeight) so html2canvas does not crop the bottom.
 */
export function measurePageForCapture(pageEl: HTMLElement): { width: number; height: number } {
  pageEl.style.overflow = 'visible';
  pageEl.style.height = 'auto';
  pageEl.style.minHeight = '0';

  fixPage2ClipLayout(pageEl);

  const rect = pageEl.getBoundingClientRect();
  const width = Math.round(rect.width) || A4.widthPx;
  const pageTop = rect.top;

  let maxBottom = 0;
  const track = (el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.height > 0) {
      maxBottom = Math.max(maxBottom, r.bottom - pageTop);
    }
  };

  track(pageEl);
  pageEl.querySelectorAll<HTMLElement>('.bcf-p2-field, .bcf-section, .bcf-declare, .bcf-sign-row, .bcf-p2-footer').forEach(track);

  const height = Math.ceil(
    Math.max(pageEl.scrollHeight, pageEl.offsetHeight, maxBottom, rect.height) + CAPTURE_BUFFER_PX
  );

  return { width, height };
}
