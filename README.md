# BNPCitizen — Bardoli Nagarpalika Certificate Portal

Government-grade multilingual web platform for citizens to apply for **Birth** and **Death** certificates. Supports public web, **kiosk touchscreen** mode, voice field guidance (EN / HI / GU), and PDF export aligned with official Gujarat Form layouts.

## Features

| Module | Status |
|--------|--------|
| Birth Certificate (9 sections + statistics) | ✅ |
| Death Certificate (9 sections + statistics) | ✅ |
| Multilingual UI (English, Hindi, Gujarati) | ✅ |
| Voice guidance (Web Speech API per field) | ✅ |
| PDF download (html2canvas + jsPDF, A4) | ✅ |
| Birth form layout (Form No. 1, 2 pages) | ✅ |
| Death form layout (legal + statistical) | ✅ |
| Kiosk mode (`/kiosk`) | ✅ |
| Admin dashboard (UI) | ✅ |
| Admin login + JWT cookie | ✅ |
| API submission storage (`data/submissions.json`) | ✅ |

## Quick Start

```bash
npm install
cp .env.example .env.local   # optional: set admin credentials
npm run dev
```

Open [http://localhost:4028](http://localhost:4028)

- **Public:** `/` → Birth or Death application
- **Kiosk:** `/kiosk` — large touch UI, fullscreen, 2‑min inactivity reset
- **Admin:** `/admin-login` (default `admin` / `smc@admin2024` from `.env.example`)

## PDF Generation

Official reference PDFs drive the on-screen certificate:

- Birth: `BirthCertificateFormDocument` — pixel-aligned Form No. 1 (Gujarati + English labels)
- Death: `DeathCertificatePreview` — death report structure

**Download PDF** captures the rendered DOM via `html2canvas` and builds an A4 PDF with `jspdf`. Birth exports each `.bcf-page` separately; long death forms are sliced across pages.

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/certificates/submit` | POST | Save `{ type, language, data }` |
| `/api/certificates` | GET | List submissions (`?type=birth&search=`) |
| `/api/admin/auth` | POST | Admin login, sets `smc_admin_token` cookie |

Submissions are stored in `data/submissions.json` (replace with PostgreSQL/Supabase for production).

## Architecture (scalable)

```
src/
├── app/
│   ├── birth-certificate-form/   # Multi-step form + certificate document
│   ├── death-certificate-form/
│   ├── kiosk/                    # Touch-optimized routes
│   ├── admin-dashboard/
│   ├── admin-login/
│   └── api/                      # Next.js Route Handlers
├── components/ui/                # FormField, VoiceButton, LanguageSwitcher
├── contexts/LanguageContext.tsx
├── lib/pdf/downloadCertificatePdf.ts
└── lib/api/submissions.ts
```

Future certificates (marriage, property, licenses) can reuse: `FormField` + voice props, step wizard, certificate document component, and `downloadCertificatePdf`.

## Security Notes (production)

- Use HTTPS, strong `JWT_SECRET`, and hashed admin passwords
- Move storage to PostgreSQL with parameterized queries
- Add RBAC middleware on admin/API routes
- Encrypt Aadhaar and PII at rest
- Replace Web Speech with Azure/Google TTS for consistent Hindi/Gujarati voices

## Tech Stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS, react-hook-form
- **PDF:** html2canvas, jspdf, pdf-lib (available for template fill)
- **Voice:** Browser Speech Synthesis (`en-IN`, `hi-IN`, `gu-IN`)

## Scripts

- `npm run dev` — development (port 4028)
- `npm run build` — production build
- `npm run type-check` — TypeScript validation

Built for **Bardoli Nagarpalika** citizen services.
