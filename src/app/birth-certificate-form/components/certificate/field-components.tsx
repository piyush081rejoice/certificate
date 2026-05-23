'use client';

import React, { useMemo } from 'react';
import {
  FIELD_HEIGHT_MULTILINE_PX,
  FIELD_HEIGHT_PX,
  FIELD_WIDTH_PX,
  TYPOGRAPHY,
  resolveFieldWidthPx,
  toCssWidth,
} from '@/lib/pdf/certificateLayout';
import { contentMaxWidthPx, wrapText } from '@/lib/pdf/textLayout';
import { digits, parseDateParts, parseTimeParts } from './certificate-utils';

/** Short boxes (PIN, ward) stay one line; longer values wrap inside their slot */
const FLEX_WRAP_MIN_CHARS = 14;
/** PIN / ward-style compact fields stay single-line only below this length */
const COMPACT_FIELD_MAX_CHARS = 12;

function isCompactField(className: string): boolean {
  return /\bbcf-line-sm\b/.test(className);
}

function useFlexibleWrap(text: string, multiline: boolean, className: string): boolean {
  if (!text) return false;
  if (multiline) return true;
  const long = text.length >= FLEX_WRAP_MIN_CHARS;
  if (isCompactField(className) && text.length <= COMPACT_FIELD_MAX_CHARS) return false;
  return long;
}

export function needsAddressWrap(value?: string, maxSingleLine = 14): boolean {
  return (value?.trim().length ?? 0) > maxSingleLine;
}

export function Line({
  value,
  className = '',
  style,
  multiline = false,
}: {
  value?: string;
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
}) {
  const text = (value ?? '').trim();
  const widthResolved = resolveFieldWidthPx(className, style?.width);
  const widthCss = toCssWidth(widthResolved);
  const numericWidth = typeof widthResolved === 'number' ? widthResolved : undefined;
  const flexibleWrap = useFlexibleWrap(text, multiline, className);
  const effectiveMultiline = multiline || flexibleWrap;

  const displayText = useMemo(() => {
    if (!text) return '\u00A0';
    if (multiline && numericWidth && !flexibleWrap) {
      return wrapText(text, {
        maxWidthPx: contentMaxWidthPx(numericWidth),
        fontSizePt: TYPOGRAPHY.fillSizePt,
        maxLines: 3,
      }).join('\n');
    }
    return text;
  }, [text, multiline, numericWidth, flexibleWrap]);

  const boxStyle: React.CSSProperties = {
    width: flexibleWrap ? '100%' : widthCss,
    maxWidth: flexibleWrap ? '100%' : undefined,
    minHeight: effectiveMultiline ? FIELD_HEIGHT_PX : undefined,
    height: effectiveMultiline ? 'auto' : FIELD_HEIGHT_PX,
    ...style,
  };

  return (
    <span
      className={`bcf-field-box bcf-line ${text ? 'bcf-line-filled' : ''} ${effectiveMultiline ? 'bcf-field-box--multiline' : ''} ${flexibleWrap ? 'bcf-line-wrap' : ''} ${className}`}
      style={boxStyle}
      data-field-w={numericWidth ?? undefined}
      data-field-h={effectiveMultiline ? undefined : FIELD_HEIGHT_PX}
    >
      <span
        className="bcf-field-box__value bcf-fill-text bcf-line-text"
        style={
          effectiveMultiline && displayText.includes('\n')
            ? { whiteSpace: 'pre-wrap' }
            : undefined
        }
      >
        {displayText}
      </span>
    </span>
  );
}

export function FieldPair({
  label,
  value,
  lineClass = '',
  lineStyle,
  multiline = false,
}: {
  label: React.ReactNode;
  value?: string;
  lineClass?: string;
  lineStyle?: React.CSSProperties;
  multiline?: boolean;
}) {
  return (
    <span className="bcf-field-pair">
      <span className="bcf-field-pair__label">
        {typeof label === 'string' ? <span className="bcf-lbl">{label}</span> : label}
      </span>
      <Line value={value} className={lineClass} style={lineStyle} multiline={multiline} />
    </span>
  );
}

export function DigiCell({ char }: { char: string }) {
  return (
    <span className={`bcf-digi-cell ${char ? 'bcf-digi-filled' : ''}`} aria-hidden={!char}>
      {char || '\u00A0'}
    </span>
  );
}

export function Chk({ on, gu, en }: { on?: boolean; gu: string; en?: string }) {
  return (
    <span className="bcf-chk">
      <span className={`bcf-chk-box ${on ? 'bcf-chk-box--on' : ''}`} aria-checked={on}>
        {on ? '✓' : ''}
      </span>
      <span className="bcf-chk-label bcf-lbl-gu">
        {gu}
        {en ? ` / ${en}` : ''}
      </span>
    </span>
  );
}

export function ChkEn({ on, label }: { on?: boolean; label: string }) {
  return (
    <span className="bcf-chk">
      <span className={`bcf-chk-box ${on ? 'bcf-chk-box--on' : ''}`} aria-checked={on}>
        {on ? '✓' : ''}
      </span>
      <span className="bcf-chk-label">{label}</span>
    </span>
  );
}

export function Digi({ chars }: { chars: string[] }) {
  return (
    <span className="bcf-digi">
      {chars.map((c, i) => (
        <DigiCell key={i} char={c} />
      ))}
    </span>
  );
}

export function DateDigi({ value }: { value?: string }) {
  const { d, m, y } = parseDateParts(value);
  return (
    <span className="bcf-digi-wrap">
      <span className="bcf-digi-hint">D D</span>
      <Digi chars={[d[0] || '', d[1] || '']} />
      <span className="bcf-digi-sep">-</span>
      <span className="bcf-digi-hint">M M</span>
      <Digi chars={[m[0] || '', m[1] || '']} />
      <span className="bcf-digi-sep">-</span>
      <span className="bcf-digi-hint">Y Y Y Y</span>
      {y.map((c, i) => (
        <DigiCell key={`y${i}`} char={c} />
      ))}
    </span>
  );
}

export function TimeDigi({ value }: { value?: string }) {
  const { h, m, am, pm } = parseTimeParts(value);
  return (
    <span className="bcf-digi-wrap bcf-digi-wrap--time">
      <span className="bcf-digi-hint">H H</span>
      <Digi chars={[h[0] || '', h[1] || '']} />
      <span className="bcf-digi-sep">:</span>
      <span className="bcf-digi-hint">M M</span>
      <Digi chars={[m[0] || '', m[1] || '']} />
      <span className="bcf-chk-group bcf-chk-group--inline">
        <Chk on={am} gu="am" />
        <Chk on={pm} gu="pm" />
      </span>
    </span>
  );
}

export function Aadhaar({ value }: { value?: string }) {
  const d = digits(value, 12);
  return (
    <span className="bcf-digi bcf-digi-aadhaar">
      {d.map((c, i) => (
        <DigiCell key={i} char={c} />
      ))}
    </span>
  );
}

export function Mobile({ value }: { value?: string }) {
  const d = digits(value, 10);
  return (
    <span className="bcf-digi bcf-digi-mobile">
      {d.map((c, i) => (
        <DigiCell key={i} char={c} />
      ))}
    </span>
  );
}

export function EmailLine({ value }: { value?: string }) {
  const text = (value ?? '').trim();
  return (
    <span
      className={`bcf-field-box bcf-email-line ${text ? 'bcf-line-filled' : ''}`}
      style={{ width: FIELD_WIDTH_PX.email, height: FIELD_HEIGHT_PX }}
    >
      <span className="bcf-field-box__value bcf-fill-text bcf-email-val">{text || '\u00A0'}</span>
    </span>
  );
}

export function NameFields({
  first,
  middle,
  last,
}: {
  first?: string;
  middle?: string;
  last?: string;
}) {
  return (
    <div className="bcf-name-row">
      <div className="bcf-name-cell">
        <span className="bcf-name-lbl">First Name</span>
        <Line value={first} className="bcf-line-fill" style={{ width: '100%' }} />
      </div>
      <div className="bcf-name-cell">
        <span className="bcf-name-lbl">Middle Name</span>
        <Line value={middle} className="bcf-line-fill" style={{ width: '100%' }} />
      </div>
      <div className="bcf-name-cell">
        <span className="bcf-name-lbl">Last Name</span>
        <Line value={last} className="bcf-line-fill" style={{ width: '100%' }} />
      </div>
    </div>
  );
}
