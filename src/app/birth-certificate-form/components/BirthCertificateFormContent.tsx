'use client';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'sonner';
import { Heart, Info, ChevronRight, ChevronLeft, Eye, Download, RotateCcw } from 'lucide-react';
import LanguageSwitcher, { Language } from '@/components/ui/LanguageSwitcher';
import StepProgress from '@/components/ui/StepProgress';

import Modal from '@/components/ui/Modal';
import BirthSection1Legal from './BirthSection1Legal';
import BirthSection2Child from './BirthSection2Child';
import BirthSection3Father from './BirthSection3Father';
import BirthSection4Mother from './BirthSection4Mother';
import BirthSection5BirthAddress from './BirthSection5BirthAddress';
import BirthSection6PermanentAddress from './BirthSection6PermanentAddress';
import BirthSection7PlaceOfBirth from './BirthSection7PlaceOfBirth';
import BirthSection8Informant from './BirthSection8Informant';
import BirthStatisticalInfo from './BirthStatisticalInfo';
import BirthCertificatePreview from './BirthCertificatePreview';
import { useLanguageOptional } from '@/contexts/LanguageContext';
import { setupFormVoiceOnFocus } from '@/lib/speech/formVoiceOnFocus';
import { BIRTH_CERTIFICATE_DRAFT_KEY } from '@/lib/form/certificateFormStorage';
import { useCertificateFormPersistence } from '@/hooks/useCertificateFormPersistence';

export type BirthFormData = Record<string, string | boolean | undefined>;

interface BirthCertificateFormContentProps {
  kiosk?: boolean;
}

const STEPS = [
  { id: 'legal', label: 'Legal Info', labelHi: 'कानूनी', labelGu: 'કાનૂની' },
  { id: 'child', label: 'Child', labelHi: 'बच्चा', labelGu: 'બાળક' },
  { id: 'father', label: 'Father', labelHi: 'पिता', labelGu: 'પિતા' },
  { id: 'mother', label: 'Mother', labelHi: 'माता', labelGu: 'માતા' },
  { id: 'birthaddr', label: 'Birth Addr', labelHi: 'जन्म पता', labelGu: 'જન્મ સ.' },
  { id: 'permaddr', label: 'Perm Addr', labelHi: 'स्थायी पता', labelGu: 'સ્થાયી' },
  { id: 'placebirth', label: 'Place', labelHi: 'स्थान', labelGu: 'સ્થળ' },
  { id: 'informant', label: 'Informant', labelHi: 'सूचक', labelGu: 'સૂચક' },
  { id: 'stats', label: 'Statistics', labelHi: 'सांख्यिकी', labelGu: 'આંકડા' },
];

const headings: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: 'Birth Certificate Application',
    subtitle: 'Form No. BNP/BIRTH/2024 — Bardoli Nagarpalika',
  },
  hi: { title: 'जन्म प्रमाण पत्र आवेदन', subtitle: 'फॉर्म नं. BNP/BIRTH/2024 — बारदोली नगरपालिका' },
  gu: {
    title: 'જન્મ પ્રમાણ પત્ર અરજી',
    subtitle: 'ફોર્મ નં. BNP/BIRTH/2024 — બારડોલી નગરપાલિકા',
  },
};

export default function BirthCertificateFormContent(props: BirthCertificateFormContentProps) {
  const [formSession, setFormSession] = useState(0);
  const remountForm = useCallback(() => setFormSession((s) => s + 1), []);
  return <BirthCertificateFormInner key={formSession} {...props} remountForm={remountForm} />;
}

function BirthCertificateFormInner({
  kiosk = false,
  remountForm,
}: BirthCertificateFormContentProps & { remountForm: () => void }) {
  const kioskLang = useLanguageOptional();
  const [localLanguage, setLocalLanguage] = useState<Language>('en');
  const language = kiosk ? kioskLang.language : localLanguage;
  const setLanguage = kiosk ? kioskLang.setLanguage : setLocalLanguage;
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState<BirthFormData>({});
  const [autoDownloadPdf, setAutoDownloadPdf] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<BirthFormData>({ mode: 'onChange', defaultValues: {} });
  const { handleSubmit, trigger, getValues } = methods;
  const formRef = useRef<HTMLFormElement>(null);

  const heading = headings[language];

  useEffect(() => setupFormVoiceOnFocus(formRef, language), [language]);

  const { clearForm } = useCertificateFormPersistence({
    storageKey: BIRTH_CERTIFICATE_DRAFT_KEY,
    methods,
    setCurrentStep,
    setCompletedSteps,
  });

  const handleNext = useCallback(async () => {
    const valid = await trigger();
    if (valid) {
      setCompletedSteps((prev) => [...new Set([...prev, currentStep])]);
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep, trigger]);

  const handleBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStepClick = useCallback((idx: number) => {
    setCurrentStep(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const onSubmit = useCallback(async () => {
    setIsSubmitting(true);
    const values = getValues();
    try {
      const res = await fetch('/api/certificates/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'birth', language, data: values }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Submit failed');
      toast.success(
        language === 'hi'
          ? `आवेदन सफल! संख्या: ${json.applicationNo}`
          : language === 'gu'
            ? `અરજી સફળ! નં: ${json.applicationNo}`
            : `Submitted! Application No: ${json.applicationNo}`
      );
    } catch {
      toast.error(
        language === 'hi'
          ? 'सबमिट विफल — पूर्वावलोकन उपलब्ध है'
          : language === 'gu'
            ? 'સબમિટ નિષ્ફળ — પ્રિવ્યૂ ઉપલબ્ધ છે'
            : 'Could not save online — preview is still available.'
      );
    }
    setIsSubmitting(false);
    setPreviewData({ ...values });
    setAutoDownloadPdf(true);
    setPreviewOpen(true);
  }, [getValues, language]);

  const handlePdfDownloaded = useCallback(() => {
    setPreviewOpen(false);
    setAutoDownloadPdf(false);
    setPreviewData({});
    clearForm();
    remountForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info(
      language === 'hi'
        ? 'फॉर्म खाली कर दिया गया — नया आवेदन भर सकते हैं'
        : language === 'gu'
          ? 'ફોર્મ ખાલી કર્યું — નવી અરજી ભરી શકો છો'
          : 'Form cleared — you can start a new application'
    );
  }, [clearForm, remountForm, language]);

  const handlePreviewClose = useCallback(() => {
    setPreviewOpen(false);
    setAutoDownloadPdf(false);
  }, []);

  const handleReset = useCallback(() => {
    clearForm();
    remountForm();
    setPreviewData({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info('Form has been reset.');
  }, [clearForm, remountForm]);

  const renderSection = () => {
    const props = { language, methods };
    switch (currentStep) {
      case 0:
        return <BirthSection1Legal language={language} />;
      case 1:
        return <BirthSection2Child language={language} />;
      case 2:
        return <BirthSection3Father language={language} />;
      case 3:
        return <BirthSection4Mother language={language} />;
      case 4:
        return <BirthSection5BirthAddress language={language} />;
      case 5:
        return <BirthSection6PermanentAddress language={language} />;
      case 6:
        return <BirthSection7PlaceOfBirth language={language} />;
      case 7:
        return <BirthSection8Informant language={language} />;
      case 8:
        return <BirthStatisticalInfo language={language} />;
      default:
        return null;
    }
  };

  return (
    <div className={`bg-background min-h-screen ${kiosk ? 'kiosk-mode' : ''}`}>
      {/* Government-grade page header */}
      <div className="govt-header-stripe text-white px-4 py-4">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Heart size={20} className="text-accent" />
              <h1 className="text-xl font-800">{heading.title}</h1>
            </div>
            <p className="text-blue-200 text-xs font-500">{heading.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher value={language} onChange={setLanguage} />
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary text-xs py-2 px-3 gap-1"
              title="Reset form"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        {/* Step progress */}
        <div className="section-card mb-6 py-4 px-4 shadow-card">
          <StepProgress
            steps={STEPS}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
            language={language}
          />
        </div>

        {/* Form */}
        <FormProvider {...methods}>
          <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
            {renderSection()}

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-6 gap-4">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="btn-secondary disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                {language === 'hi' ? 'पीछे' : language === 'gu' ? 'પાછળ' : 'Back'}
              </button>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground font-500">
                  {language === 'hi'
                    ? `चरण ${currentStep + 1} / ${STEPS.length}`
                    : language === 'gu'
                      ? `પગલું ${currentStep + 1} / ${STEPS.length}`
                      : `Step ${currentStep + 1} of ${STEPS.length}`}
                </span>
              </div>

              {currentStep < STEPS.length - 1 ? (
                <button type="button" onClick={handleNext} className="btn-primary">
                  {language === 'hi' ? 'आगे' : language === 'gu' ? 'આગળ' : 'Next'}
                  <ChevronRight size={16} />
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewData({ ...getValues() });
                      setAutoDownloadPdf(false);
                      setPreviewOpen(true);
                    }}
                    className="btn-outline"
                  >
                    <Eye size={16} />
                    {language === 'hi' ? 'पूर्वावलोकन' : language === 'gu' ? 'પ્રિવ્યૂ' : 'Preview'}
                  </button>
                  <button type="submit" disabled={isSubmitting} className="btn-primary">
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {language === 'hi'
                          ? 'जमा हो रहा है...'
                          : language === 'gu'
                            ? 'સબમિટ થઈ રહ્યું છે...'
                            : 'Submitting...'}
                      </span>
                    ) : (
                      <>
                        <Download size={16} />
                        {language === 'hi'
                          ? 'जमा करें और डाउनलोड'
                          : language === 'gu'
                            ? 'સબમિટ અને ડાઉનલોડ'
                            : 'Submit & Download'}
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </form>
        </FormProvider>
      </div>

      {/* Preview Modal */}
      <Modal
        open={previewOpen}
        onClose={handlePreviewClose}
        title="Birth Certificate Preview (Form No. 1)"
        size="full"
      >
        <BirthCertificatePreview
          data={previewData}
          language={language}
          onClose={handlePreviewClose}
          autoDownload={autoDownloadPdf}
          onDownloaded={handlePdfDownloaded}
        />
      </Modal>
    </div>
  );
}
