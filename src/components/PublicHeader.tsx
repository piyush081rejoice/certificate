'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldCheck, Phone, Globe } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Birth Certificate', href: '/birth-certificate-form' },
  { label: 'Death Certificate', href: '/death-certificate-form' },
];

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-border shadow-sm sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="govt-header-stripe text-white py-1.5 px-4 text-xs">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Globe size={12} />
            Government of Gujarat — Bardoli Nagarpalika
          </span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Phone size={11} />
              Helpline: 0261-2422345
            </span>
            <Link
              href="/admin-login"
              className="flex items-center gap-1 hover:text-accent transition-colors hidden"
            >
              <ShieldCheck size={11} />
              Staff Login
            </Link>
          </span>
        </div>
      </div>
      {/* Main header */}
      <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <AppLogo size={36} />
          <div>
            <div className="font-800 text-primary text-base leading-tight">BNPCitizen</div>
            <div className="text-xs text-muted-foreground font-500">
              Bardoli Nagarpalika
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks?.map((link) => (
            <Link
              key={`nav-${link?.href}`}
              href={link?.href}
              className="px-3 py-2 rounded-lg text-sm font-600 text-muted-foreground hover:text-primary hover:bg-secondary transition-all duration-150"
            >
              {link?.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-3 flex flex-col gap-1 animate-slide-up">
          {navLinks?.map((link) => (
            <Link
              key={`mobile-nav-${link?.href}`}
              href={link?.href}
              className="px-3 py-2.5 rounded-lg text-sm font-600 text-foreground hover:bg-secondary hover:text-primary transition-all"
              onClick={() => setMobileOpen(false)}
            >
              {link?.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
