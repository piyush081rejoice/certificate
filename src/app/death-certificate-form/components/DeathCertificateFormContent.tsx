'use client';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { toast } from 'sonner';
import { FileText, ChevronRight, ChevronLeft, Eye, Download, RotateCcw } from 'lucide-react';
import LanguageSwitcher, { Language } from '@/components/ui/LanguageSwitcher';
import StepProgress from '@/components/ui/StepProgress';
import Modal from '@/components/ui/Modal';
import DeathSection1Legal from './DeathSection1Legal';
import DeathSection2Deceased from './DeathSection2Deceased';
import DeathSection3Mother from './DeathSection3Mother';
import DeathSection4Father from './DeathSection4Father';
import DeathSection5Spouse from './DeathSection5Spouse';
import DeathSection6DeathAddress from './DeathSection6DeathAddress';
import DeathSection7PermanentAddress from './DeathSection7PermanentAddress';
import DeathSection8PlaceOfDeath from './DeathSection8PlaceOfDeath';
import DeathSection9Informant from './DeathSection9Informant';
import DeathStatisticalInfo from './DeathStatisticalInfo';
import DeathCertificatePreview from './DeathCertificatePreview';
import { useLanguageOptional } from '@/contexts/LanguageContext';
import { setupFormVoiceOnFocus } from '@/lib/speech/formVoiceOnFocus';
import { DEATH_CERTIFICATE_DRAFT_KEY } from '@/lib/form/certificateFormStorage';
import { useCertificateFormPersistence } from '@/hooks/useCertificateFormPersistence';

export type DeathFormData = Record<string, string | boolean | undefined>;

interface DeathCertificateFormContentProps {
  kiosk?: boolean;
}

const STEPS = [
  { id: 'legal', label: 'Legal Info', labelHi: 'कानूनी', labelGu: 'કાનૂની' },
  { id: 'deceased', label: 'Deceased', labelHi: 'मृतक', labelGu: 'મૃતક' },
  { id: 'mother', label: 'Mother', labelHi: 'माता', labelGu: 'માતા' },
  { id: 'father', label: 'Father', labelHi: 'पिता', labelGu: 'પિતા' },
  { id: 'spouse', label: 'Spouse', labelHi: 'पति/पत्नी', labelGu: 'જીવનસાથી' },
  { id: 'deathaddr', label: 'Death Addr', labelHi: 'मृत्यु पता', labelGu: 'મૃત્યુ સ.' },
  { id: 'permaddr', label: 'Perm Addr', labelHi: 'स्थायी पता', labelGu: 'સ્થાયી' },
  { id: 'placedeath', label: 'Place', labelHi: 'स्थान', labelGu: 'સ્થળ' },
  { id: 'informant', label: 'Informant', labelHi: 'सूचक', labelGu: 'સૂચક' },
  { id: 'stats', label: 'Statistics', labelHi: 'सांख्यिकी', labelGu: 'આંકડા' },
];

const headings: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: 'Death Certificate Application',
    subtitle: 'Form No. BNP/DEATH/2024 — Bardoli Nagarpalika',
  },
  hi: { title: 'मृत्यु प्रमाण पत्र आवेदन', subtitle: 'फॉर्म नं. BNP/DEATH/2024 — बारदोली नगरपालिका' },
  gu: {
    title: 'મૃત્યુ પ્રમાણ પત્ર અરજી',
    subtitle: 'ફોર્મ નં. BNP/DEATH/2024 — બારડોલી નગરપાલિકા',
  },
};

export default function DeathCertificateFormContent(props: DeathCertificateFormContentProps) {
  const [formSession, setFormSession] = useState(0);
  const remountForm = useCallback(() => setFormSession((s) => s + 1), []);
  return <DeathCertificateFormInner key={formSession} {...props} remountForm={remountForm} />;
}

function DeathCertificateFormInner({
  kiosk = false,
  remountForm,
}: DeathCertificateFormContentProps & { remountForm: () => void }) {
  const kioskLang = useLanguageOptional();
  const [localLanguage, setLocalLanguage] = useState<Language>('en');
  const language = kiosk ? kioskLang.language : localLanguage;
  const setLanguage = kiosk ? kioskLang.setLanguage : setLocalLanguage;
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState<DeathFormData>({});
  const [autoDownloadPdf, setAutoDownloadPdf] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<DeathFormData>({ mode: 'onChange', defaultValues: {} });
  const { handleSubmit, trigger, getValues } = methods;
  const formRef = useRef<HTMLFormElement>(null);
  const heading = headings[language];

  useEffect(() => setupFormVoiceOnFocus(formRef, language), [language]);

  const { clearForm } = useCertificateFormPersistence({
    storageKey: DEATH_CERTIFICATE_DRAFT_KEY,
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
        body: JSON.stringify({ type: 'death', language, data: values }),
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
    switch (currentStep) {
      case 0:
        return <DeathSection1Legal language={language} />;
      case 1:
        return <DeathSection2Deceased language={language} />;
      case 2:
        return <DeathSection3Mother language={language} />;
      case 3:
        return <DeathSection4Father language={language} />;
      case 4:
        return <DeathSection5Spouse language={language} />;
      case 5:
        return <DeathSection6DeathAddress language={language} />;
      case 6:
        return <DeathSection7PermanentAddress language={language} />;
      case 7:
        return <DeathSection8PlaceOfDeath language={language} />;
      case 8:
        return <DeathSection9Informant language={language} />;
      case 9:
        return <DeathStatisticalInfo language={language} />;
      default:
        return null;
    }
  };

  return (
    <div className={`bg-background min-h-screen ${kiosk ? 'kiosk-mode' : ''}`}>
      <div className="govt-header-stripe text-white px-4 py-4">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FileText size={20} className="text-accent" />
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
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-6">
        <div className="section-card mb-6 py-4 px-4 shadow-card">
          <StepProgress
            steps={STEPS}
            currentStep={currentStep}
            completedSteps={completedSteps}
            onStepClick={handleStepClick}
            language={language}
          />
        </div>

        <FormProvider {...methods}>
          <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
            {renderSection()}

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
              <span className="text-sm text-muted-foreground font-500">
                {language === 'hi'
                  ? `चरण ${currentStep + 1} / ${STEPS.length}`
                  : language === 'gu'
                    ? `પગલું ${currentStep + 1} / ${STEPS.length}`
                    : `Step ${currentStep + 1} of ${STEPS.length}`}
              </span>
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

      <Modal
        open={previewOpen}
        onClose={handlePreviewClose}
        title="Death Certificate Preview"
        size="xl"
      >
        <DeathCertificatePreview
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
