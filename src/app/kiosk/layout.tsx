import React from 'react';
import KioskLayout from '@/components/KioskLayout';

export default function KioskRootLayout({ children }: { children: React.ReactNode }) {
  return <KioskLayout>{children}</KioskLayout>;
}
