'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import type { Language } from '@/components/ui/LanguageSwitcher';
import type { BirthFormData } from './BirthCertificateFormContent';
import BirthCertificateFormDocument from './certificate/BirthCertificateFormDocument';
import { downloadCertificatePdf } from '@/lib/pdf/downloadCertificatePdf';

interface Props {
  data: BirthFormData;
  language: Language;
  onClose: () => void;
  /** After submit — trigger PDF download once preview is ready */
  autoDownload?: boolean;
  /** Called after PDF downloads successfully (e.g. clear form) */
  onDownloaded?: () => void;
}

export default function BirthCertificatePreview({
  data,
  language,
  onClose,
  autoDownload = false,
  onDownloaded,
}: Props) {
  const [downloading, setDownloading] = React.useState(false);
  const autoDownloadStarted = useRef(false);

  const handleDownload = useCallback(
    async (fromSubmitFlow = false) => {
      setDownloading(true);
      try {
        await downloadCertificatePdf('birth-certificate-doc', 'BNP-Birth-Certificate-Form-1', {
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
        console.error('PDF export failed:', err);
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
    <div className="birth-cert-preview-wrap" style={{ padding: '8px 0' }}>
      <div
        className="birth-cert-no-print"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
          Preview your filled form below, then download the official PDF.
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

      <div className="birth-cert-document-host">
        <BirthCertificateFormDocument data={data} />
      </div>
    </div>
  );
}
