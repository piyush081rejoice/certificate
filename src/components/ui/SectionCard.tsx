'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionCardProps {
  title: string;
  titleHi?: string;
  titleGu?: string;
  language?: 'en' | 'hi' | 'gu';
  icon?: React.ReactNode;
  sectionNumber?: number;
  children: React.ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export default function SectionCard({
  title,
  titleHi,
  titleGu,
  language = 'en',
  icon,
  sectionNumber,
  children,
  defaultOpen = true,
  collapsible = false,
}: SectionCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  const displayTitle =
    language === 'hi' && titleHi ? titleHi : language === 'gu' && titleGu ? titleGu : title;

  return (
    <div className="section-card mb-4 shadow-card">
      <div
        className={`section-title ${collapsible ? 'cursor-pointer select-none' : ''}`}
        onClick={collapsible ? () => setOpen(!open) : undefined}
        role={collapsible ? 'button' : undefined}
        aria-expanded={collapsible ? open : undefined}
      >
        <div className="flex items-center gap-2 flex-1">
          {sectionNumber && (
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-700 flex items-center justify-center flex-shrink-0">
              {sectionNumber}
            </span>
          )}
          {icon && <span className="text-primary">{icon}</span>}
          <span>{displayTitle}</span>
        </div>
        {collapsible && (
          <span className="text-muted-foreground">
            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        )}
      </div>
      {open && <div className="animate-fade-in">{children}</div>}
    </div>
  );
}
