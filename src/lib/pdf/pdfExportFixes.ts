import { DIGI_BOX_PX } from './certificateLayout';
import { fixPage2ClipLayout } from './measurePage';

/**
 * html2canvas layout fixes. In text mode only stabilizes alignment — does not change form spacing.
 */
export function fixExportLayoutForCanvas(root: HTMLElement): void {
  if (root.classList.contains('bcf-pdf-text-mode')) {
    root.querySelectorAll<HTMLElement>('.bcf-pdf-value').forEach((el) => {
      el.style.display = 'inline-block';
      el.style.verticalAlign = 'middle';
    });

    root.querySelectorAll<HTMLElement>('.bcf-field-box.bcf-pdf-text-field').forEach((box) => {
      box.style.display = box.classList.contains('bcf-line-fill') ? 'block' : 'inline-block';
      box.style.verticalAlign = 'bottom';
      box.style.position = 'relative';
    });

    root.querySelectorAll<HTMLElement>('.bcf-field-box__value').forEach((val) => {
      val.style.position = 'static';
      val.style.display = 'block';
      val.style.transform = 'none';
    });

    root.querySelectorAll<HTMLElement>('.bcf-name-row').forEach((row) => {
      row.style.display = 'grid';
      row.style.gridTemplateColumns = '1fr 1fr 1fr';
      row.style.gap = '10px 18px';
    });

    root.querySelectorAll<HTMLElement>('.bcf-name-cell').forEach((cell) => {
      cell.style.display = 'flex';
      cell.style.flexDirection = 'column';
    });

    root.querySelectorAll<HTMLElement>('.bcf-row').forEach((row) => {
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.alignItems = 'flex-end';
      row.style.width = '100%';
    });

    root.querySelectorAll<HTMLElement>('.bcf-banner, .bcf-title-block').forEach((el) => {
      el.style.width = '100%';
      el.style.boxSizing = 'border-box';
    });

    root.querySelectorAll<HTMLElement>('.bcf-addr-line').forEach((line) => {
      line.style.width = '100%';
      line.style.display = 'flex';
      line.style.flexWrap = 'wrap';
      line.style.alignItems = 'flex-start';
    });

    root.querySelectorAll<HTMLElement>('.bcf-addr-line .bcf-field-pair').forEach((pair) => {
      pair.style.flex = '1 1 150px';
      pair.style.minWidth = '0';
      pair.style.maxWidth = '100%';
      pair.style.display = 'inline-flex';
      pair.style.alignItems = 'flex-start';
    });

    root.querySelectorAll<HTMLElement>('.bcf-addr-line .bcf-field-box').forEach((box) => {
      box.style.flex = '1 1 auto';
      box.style.width = '100%';
      box.style.display = 'block';
    });

    root.querySelectorAll<HTMLElement>('.bcf-email-line.bcf-pdf-text-field').forEach((box) => {
      box.style.flex = '1 1 100%';
      box.style.width = '100%';
      box.style.display = 'block';
    });

    root.querySelectorAll<HTMLElement>('.bcf-date-time-row').forEach((row) => {
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.alignItems = 'center';
      row.style.gap = '10px 14px';
    });

    root.querySelectorAll<HTMLElement>('.bcf-field-pair').forEach((pair) => {
      pair.style.display = 'inline-flex';
      pair.style.alignItems = 'flex-end';
    });

    root.querySelectorAll<HTMLElement>('.bcf-chk').forEach((chk) => {
      chk.style.display = 'inline-flex';
      chk.style.alignItems = 'center';
    });

    root.querySelectorAll<HTMLElement>('.bcf-chk-group').forEach((group) => {
      group.style.display = 'flex';
      group.style.flexWrap = 'wrap';
      group.style.alignItems = 'center';
    });

    root.querySelectorAll<HTMLElement>('.bcf-chk-group--inline').forEach((group) => {
      group.style.display = 'inline-flex';
      group.style.alignItems = 'center';
    });

    fixPage2ClipLayout(root);

    root.querySelectorAll<HTMLElement>('.bcf-page-2 .bcf-p2-layout').forEach((layout) => {
      layout.style.display = 'flex';
      layout.style.flexDirection = 'row';
      layout.style.flexWrap = 'nowrap';
    });

    root.querySelectorAll<HTMLElement>('.bcf-page-2 .bcf-p2-columns').forEach((cols) => {
      cols.style.display = 'flex';
      cols.style.flexDirection = 'row';
      cols.style.flexWrap = 'nowrap';
    });

    root.querySelectorAll<HTMLElement>('.bcf-page-2 .bcf-p2-col').forEach((col) => {
      col.style.flex = '1 1 0';
      col.style.minWidth = '0';
    });

    root.querySelectorAll<HTMLElement>('.bcf-p2-field-body .bcf-row-field').forEach((row) => {
      row.style.display = 'flex';
      row.style.flexWrap = 'wrap';
      row.style.alignItems = 'flex-end';
      row.style.overflow = 'visible';
    });

    return;
  }

  const digiLine = `${DIGI_BOX_PX}px`;

  root.querySelectorAll<HTMLElement>('.bcf-digi-cell').forEach((cell) => {
    cell.style.display = 'inline-block';
    cell.style.width = digiLine;
    cell.style.height = digiLine;
    cell.style.minWidth = digiLine;
    cell.style.minHeight = digiLine;
    cell.style.lineHeight = digiLine;
    cell.style.textAlign = 'center';
    cell.style.verticalAlign = 'middle';
    cell.style.padding = '0';
    cell.style.margin = '0 2px 0 0';
    cell.style.boxSizing = 'border-box';
    cell.style.position = 'static';
    cell.style.transform = 'none';
    cell.style.overflow = 'hidden';
    cell.style.fontFamily = 'Arial, Helvetica, sans-serif';
  });

  root.querySelectorAll<HTMLElement>('.bcf-digi').forEach((row) => {
    row.style.display = 'inline-block';
    row.style.verticalAlign = 'middle';
    row.style.lineHeight = digiLine;
    row.style.position = 'static';
    row.style.transform = 'none';
    row.style.whiteSpace = 'nowrap';
  });

  root.querySelectorAll<HTMLElement>('.bcf-digi-wrap').forEach((wrap) => {
    wrap.style.display = 'inline-block';
    wrap.style.verticalAlign = 'middle';
    wrap.style.lineHeight = digiLine;
    wrap.style.position = 'static';
  });

  root.querySelectorAll<HTMLElement>('.bcf-addr-line').forEach((line) => {
    line.style.width = '100%';
    line.style.display = 'flex';
    line.style.flexWrap = 'wrap';
    line.style.alignItems = 'flex-start';
  });

  root.querySelectorAll<HTMLElement>('.bcf-addr-line .bcf-field-pair').forEach((pair) => {
    pair.style.flex = '1 1 150px';
    pair.style.minWidth = '0';
    pair.style.maxWidth = '100%';
    pair.style.display = 'inline-flex';
    pair.style.alignItems = 'flex-start';
  });

  root.querySelectorAll<HTMLElement>('.bcf-addr-line .bcf-field-pair .bcf-field-box').forEach(
    (box) => {
      if (box.classList.contains('bcf-line-sm')) {
        box.style.flex = '0 1 auto';
        box.style.width = 'auto';
      } else {
        box.style.flex = '1 1 auto';
        box.style.width = '100%';
        box.style.maxWidth = '100%';
      }
      box.style.display = 'block';
      box.style.boxSizing = 'border-box';
    }
  );

  root.querySelectorAll<HTMLElement>('.bcf-field-box').forEach((box) => {
    const wrap = box.classList.contains('bcf-line-wrap');
    box.style.display = wrap ? 'block' : 'inline-block';
    box.style.overflow = wrap ? 'hidden' : 'visible';
    box.style.position = 'relative';
    box.style.verticalAlign = wrap ? 'top' : 'bottom';
    if (wrap) {
      box.style.height = 'auto';
      box.style.minHeight = '24px';
      box.style.width = '100%';
      box.style.maxWidth = '100%';
    }
  });

  root.querySelectorAll<HTMLElement>('.bcf-field-box__value').forEach((val) => {
    const wrapBox = val.closest('.bcf-line-wrap');
    val.style.position = 'static';
    val.style.display = 'block';
    val.style.transform = 'none';
    val.style.lineHeight = '1.35';
    val.style.padding = '1px 0 3px';
    val.style.overflow = wrapBox ? 'visible' : 'visible';
    val.style.maxHeight = 'none';
    if (wrapBox) {
      val.style.whiteSpace = 'pre-wrap';
      val.style.wordBreak = 'break-word';
      val.style.maxWidth = '100%';
    }
  });

  root.querySelectorAll<HTMLElement>('.bcf-chk-box').forEach((box) => {
    box.style.display = 'inline-block';
    box.style.textAlign = 'center';
    box.style.lineHeight = '11px';
    box.style.paddingTop = '1px';
    box.style.position = 'static';
    box.style.transform = 'none';
  });

  root.querySelectorAll<HTMLElement>('.bcf-row').forEach((row) => {
    row.style.display = 'flex';
    row.style.flexWrap = 'wrap';
    row.style.alignItems = 'flex-start';
    row.style.width = '100%';
  });
}
