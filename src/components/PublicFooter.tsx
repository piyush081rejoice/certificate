import React from 'react';
import Link from 'next/link';

export default function PublicFooter() {
  return (
    <footer className="bg-white border-t border-border mt-auto">
      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <span className="font-600 text-foreground">BNPCitizen</span> — Bardoli Nagarpalika
            Certificate Portal
            <br />
            <span className="text-xs">
              © 2026 Bardoli Nagarpalika. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-primary transition-colors">
              Terms of Use
            </Link>
            <Link href="/" className="hover:text-primary transition-colors">
              Accessibility
            </Link>
            <Link href="/" className="hover:text-primary transition-colors">
              Help
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
