'use client';
import React, { useCallback, useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import type { Language } from '@/components/ui/LanguageSwitcher';
import type { DeathFormData } from './DeathCertificateFormContent';
import { downloadCertificatePdf } from '@/lib/pdf/downloadCertificatePdf';
import DeathCertificateFormDocument from './certificate/DeathCertificateFormDocument';

interface Props {
  data: DeathFormData;
  language: Language;
  onClose: () => void;
  /** True when preview opened after submit — auto-download PDF once ready */
  autoDownload?: boolean;
  /** Called after submit-flow PDF download succeeds — clear the form */
  onDownloaded?: () => void;
}

export default function DeathCertificatePreview({
  data,
  language,
  autoDownload = false,
  onDownloaded,
}: Props) {
  const [downloading, setDownloading] = React.useState(false);
  const autoDownloadStarted = useRef(false);

  const handleDownload = useCallback(
    async (fromSubmitFlow = false) => {
      setDownloading(true);
      try {
        await downloadCertificatePdf('death-certificate-doc', 'BNP-Death-Certificate-Form-2', {
          pageSelector: '.bcf-page',
          captureScale: 2,
          debug: process.env.NODE_ENV === 'development',
          debugFields: process.env.NODE_ENV === 'development',
        });
        toast.success(
          language === 'hi'
            ? 'PDF डाउनलोड हो गया'
            : language === 'gu'
              ? 'PDF ડાઉનલોડ થયું'
              : 'PDF downloaded successfully'
        );
        if (fromSubmitFlow) {
          onDownloaded?.();
        }
      } catch (err) {
        console.error('Death PDF export failed:', err);
        toast.error(
          language === 'hi'
            ? 'PDF बनाने में त्रुटि'
            : language === 'gu'
              ? 'PDF બનાવવામાં ભૂલ'
              : 'Failed to generate PDF. Please try again.'
        );
      } finally {
        setDownloading(false);
      }
    },
    [language, onDownloaded]
  );

  useEffect(() => {
    if (!autoDownload) {
      autoDownloadStarted.current = false;
      return;
    }
    if (autoDownloadStarted.current) return;
    autoDownloadStarted.current = true;
    const timer = window.setTimeout(() => {
      void handleDownload(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [autoDownload, handleDownload]);

  return (
    <div className="death-cert-preview-wrap" style={{ padding: '16px' }}>
      <div
        className="death-cert-no-print"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          gap: '8px',
        }}
      >
        <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
          Preview your filled death form below, then download the official PDF.
        </p>
        <button
          type="button"
          onClick={() => void handleDownload(autoDownload)}
          disabled={downloading}
          className="btn-primary text-sm py-2"
        >
          <Download size={15} />
          {downloading ? 'Generating PDF…' : 'Download PDF'}
        </button>
      </div>
      <div className="death-cert-document-host">
        <DeathCertificateFormDocument data={data} />
      </div>
    </div>
  );
}
