'use client';
import React from 'react';
import Link from 'next/link';
import {
  FileText,
  Heart,
  ShieldCheck,
  Globe,
  Mic,
  Download,
  ChevronRight,
  Building2,
  Clock,
  Users,
  Monitor,
} from 'lucide-react';

const services = [
  {
    id: 'birth',
    icon: Heart,
    title: 'Birth Certificate',
    titleHi: 'जन्म प्रमाण पत्र',
    titleGu: 'જન્મ પ્રમાણ પત્ર',
    description:
      'Register a new birth and obtain an official government birth certificate from Bardoli Nagarpalika.',
    href: '/birth-certificate-form',
    badge: 'Available Online',
  },
  {
    id: 'death',
    icon: FileText,
    title: 'Death Certificate',
    titleHi: 'मृत्यु प्रमाण पत्र',
    titleGu: 'મૃત્યુ પ્રમાણ પત્ર',
    description:
      'Register a death and obtain an official government death certificate from Bardoli Nagarpalika.',
    href: '/death-certificate-form',
    badge: 'Available Online',
  },
];

const features = [
  { icon: Globe, title: 'Multilingual', desc: 'English, Hindi & Gujarati' },
  { icon: Mic, title: 'Voice Guidance', desc: 'Field-by-field assistance' },
  { icon: Download, title: 'Instant PDF', desc: 'Official A4 certificate' },
  { icon: ShieldCheck, title: 'Secure & Official', desc: 'Government authenticated' },
];

const stats = [
  { icon: Users, value: '2,40,000+', label: 'Certificates Issued' },
  { icon: Clock, value: '< 10 min', label: 'Average Processing' },
  { icon: Building2, value: '19 Wards', label: 'BNP Coverage' },
];

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="govt-header-stripe text-white py-12 px-4">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-600 mb-4 border border-white/20">
            <ShieldCheck size={14} />
            <span>Government of Gujarat — Bardoli Nagarpalika</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-800 mb-3 tracking-tight">BNPCitizen Portal</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-2">
            Apply for official Birth & Death Certificates online
          </p>
          <p className="text-blue-200 text-sm font-500">
            બારડોલી નગરપાલિકા | बारदोली नगरपालिका
          </p>
        </div>
      </div>
      {/* Stats bar */}
      <div className="bg-white border-b border-border">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="grid grid-cols-3 gap-4 divide-x divide-border">
            {stats?.map((s) => (
              <div key={`stat-${s?.label}`} className="flex items-center gap-3 px-4 justify-center">
                <s.icon size={20} className="text-primary flex-shrink-0" />
                <div>
                  <div className="text-xl font-800 text-foreground tabular-nums">{s?.value}</div>
                  <div className="text-xs text-muted-foreground font-500">{s?.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto px-4 py-12">
        {/* Services */}
        <h2 className="text-2xl font-700 text-foreground mb-2 text-center">
          Select Certificate Service
        </h2>
        <p className="text-muted-foreground text-center mb-8 text-sm">
          Choose the certificate type you need to apply for
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-14 items-stretch">
          {services?.map((svc) => (
            <div
              key={`svc-${svc?.id}`}
              className="section-card border border-border bg-white hover:shadow-card-hover transition-all duration-200 group flex flex-col h-full"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-xl bg-white shadow-card border border-border/60 flex-shrink-0">
                  <svc.icon size={28} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="text-lg font-700 text-foreground leading-snug">{svc?.title}</h3>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-600 whitespace-nowrap flex-shrink-0">
                      {svc?.badge}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {svc?.titleHi} | {svc?.titleGu}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                {svc?.description}
              </p>
              <Link href={svc?.href} className="btn-primary w-full justify-center text-white mt-auto">
                Apply Now
                <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl border border-border p-8">
          <h3 className="text-lg font-700 text-foreground mb-6 text-center">Platform Features</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features?.map((f) => (
              <div
                key={`feat-${f?.title}`}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <f.icon size={22} className="text-primary" />
                </div>
                <div>
                  <div className="font-700 text-sm text-foreground">{f?.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{f?.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kiosk + Admin */}
        <div className="text-center mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/kiosk" className="btn-outline text-base py-3 px-6 gap-2">
            <Monitor size={18} />
            Open Kiosk Mode (Touchscreen)
          </Link>
          <Link
            href="/admin-login"
            className="text-sm text-muted-foreground hover:text-primary transition-colors font-500 inline-flex items-center gap-1 hidden"
          >
            <ShieldCheck size={14} />
            Admin Panel — Staff Login
          </Link>
        </div>
      </div>
    </div>
  );
}
