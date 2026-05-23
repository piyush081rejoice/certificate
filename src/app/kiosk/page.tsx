'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, FileText, Mic, Globe, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const copy = {
  en: {
    title: 'Welcome to BNP Certificate Kiosk',
    subtitle: 'Touch a service below to begin. Voice guidance is available on every field.',
    birth: 'Apply for Birth Certificate',
    death: 'Apply for Death Certificate',
    birthDesc: 'Register a birth and generate Form No. 1',
    deathDesc: 'Register a death and generate the official death report',
  },
  hi: {
    title: 'BNP प्रमाण पत्र कियोस्क में आपका स्वागत है',
    subtitle: 'शुरू करने के लिए नीचे सेवा चुनें। हर फ़ील्ड पर आवाज़ मार्गदर्शन उपलब्ध है।',
    birth: 'जन्म प्रमाण पत्र के लिए आवेदन',
    death: 'मृत्यु प्रमाण पत्र के लिए आवेदन',
    birthDesc: 'जन्म दर्ज करें और फॉर्म नं. 1 बनाएं',
    deathDesc: 'मृत्यु दर्ज करें और आधिकारिक रिपोर्ट बनाएं',
  },
  gu: {
    title: 'BNP પ્રમાણપત્ર કિયોસ્કમાં આપનું સ્વાગત છે',
    subtitle: 'શરૂ કરવા નીચે સેવા પસંદ કરો. દરેક ફીલ્ડ પર અવાજ માર્ગદર્શન ઉપલબ્ધ છે.',
    birth: 'જન્મ પ્રમાણપત્ર માટે અરજી',
    death: 'મૃત્યુ પ્રમાણપત્ર માટે અરજી',
    birthDesc: 'જન્મ નોંધો અને ફોર્મ નં. ૧ બનાવો',
    deathDesc: 'મૃત્યુ નોંધો અને અધિકૃત રિપોર્ટ બનાવો',
  },
};

export default function KioskHomePage() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <div className="space-y-8">
      <div className="section-card p-8 text-center">
        <h1 className="text-3xl font-800 text-primary mb-3">{t.title}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex flex-col items-center gap-2">
            <Globe size={32} className="text-primary" />
            <span className="font-600">EN / हि / ગુ</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Mic size={32} className="text-primary" />
            <span className="font-600">Voice Help</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/kiosk/birth-certificate"
          className="section-card border-2 border-blue-200 p-8 hover:shadow-card-hover transition-all group"
        >
          <Heart size={40} className="text-primary mb-4" />
          <h2 className="text-2xl font-700 mb-2">{t.birth}</h2>
          <p className="text-muted-foreground mb-4">{t.birthDesc}</p>
          <span className="btn-primary w-full justify-center group-hover:gap-3 transition-all">
            Start <ChevronRight size={22} />
          </span>
        </Link>
        <Link
          href="/kiosk/death-certificate"
          className="section-card border-2 border-slate-200 p-8 hover:shadow-card-hover transition-all group"
        >
          <FileText size={40} className="text-slate-700 mb-4" />
          <h2 className="text-2xl font-700 mb-2">{t.death}</h2>
          <p className="text-muted-foreground mb-4">{t.deathDesc}</p>
          <span className="btn-primary w-full justify-center bg-slate-700 hover:bg-slate-800 group-hover:gap-3 transition-all">
            Start <ChevronRight size={22} />
          </span>
        </Link>
      </div>
    </div>
  );
}
