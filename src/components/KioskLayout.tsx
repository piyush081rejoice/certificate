'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Maximize2, Minimize2, Home, Heart, FileText, LogOut } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { useKioskInactivity } from '@/hooks/useKioskInactivity';

const kioskNav: Record<string, { home: string; birth: string; death: string; exit: string }> = {
  en: {
    home: 'Kiosk Home',
    birth: 'Birth Certificate',
    death: 'Death Certificate',
    exit: 'Exit Kiosk Mode',
  },
  hi: {
    home: 'कियोस्क होम',
    birth: 'जन्म प्रमाण पत्र',
    death: 'मृत्यु प्रमाण पत्र',
    exit: 'कियोस्क मोड बंद करें',
  },
  gu: {
    home: 'કિયોસ્ક હોમ',
    birth: 'જન્મ પ્રમાણ પત્ર',
    death: 'મૃત્યુ પ્રમાણ પત્ર',
    exit: 'કિયોસ્ક મોડ બંધ કરો',
  },
};

function KioskLayoutInner({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const [fullscreen, setFullscreen] = useState(false);
  const labels = kioskNav[language];

  useKioskInactivity(120_000, true);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
      setFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setFullscreen(false);
    }
  }, []);

  const exitKioskMode = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        /* ignore */
      }
    }
    router.push('/');
  }, [router]);

  useEffect(() => {
    const onFsChange = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  return (
    <div className="kiosk-mode min-h-screen flex flex-col bg-background">
      <header className="govt-header-stripe text-white px-4 py-4 shadow-md">
        <div className="max-w-screen-xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link href="/kiosk" className="flex items-center gap-3">
            <AppLogo size={48} />
            <div>
              <div className="text-2xl font-800">BNP Kiosk</div>
              <div className="text-blue-200 text-sm">
                Bardoli Nagarpalika — Touch Service
              </div>
            </div>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher value={language} onChange={setLanguage} />
            <button
              type="button"
              onClick={exitKioskMode}
              className="btn-secondary text-base py-3 px-4 gap-2 border-white/30"
              aria-label={labels.exit}
            >
              <LogOut size={20} />
              {labels.exit}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="btn-secondary text-base py-3 px-4 gap-2"
              aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {fullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
              {fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </div>
        <nav className="max-w-screen-xl mx-auto mt-4 flex flex-wrap gap-2">
          <Link href="/kiosk" className="btn-secondary py-3 px-5 gap-2 text-base">
            <Home size={20} />
            {labels.home}
          </Link>
          <Link href="/kiosk/birth-certificate" className="btn-primary py-3 px-5 gap-2 text-base">
            <Heart size={20} />
            {labels.birth}
          </Link>
          <Link
            href="/kiosk/death-certificate"
            className="btn-primary py-3 px-5 gap-2 text-base bg-slate-700 hover:bg-slate-800"
          >
            <FileText size={20} />
            {labels.death}
          </Link>
        </nav>
      </header>
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 py-6">{children}</main>
      <footer className="border-t border-border py-4 text-center text-sm text-muted-foreground">
        Tap anywhere to stay active · Session resets after 2 minutes of inactivity
      </footer>
    </div>
  );
}

export default function KioskLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <KioskLayoutInner>{children}</KioskLayoutInner>
    </LanguageProvider>
  );
}
