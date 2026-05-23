'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';
import type { Language } from '@/components/ui/LanguageSwitcher';
import {
  type CertificateFormData,
  clearCertificateFormDraft,
  createDebouncedDraftSaver,
  loadCertificateFormDraft,
} from '@/lib/form/certificateFormStorage';

interface UseCertificateFormPersistenceOptions {
  storageKey: string;
  methods: UseFormReturn<CertificateFormData>;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  completedSteps: number[];
  setCompletedSteps: (steps: number[]) => void;
  language: Language;
}

export function useCertificateFormPersistence({
  storageKey,
  methods,
  currentStep,
  setCurrentStep,
  completedSteps,
  setCompletedSteps,
  language,
}: UseCertificateFormPersistenceOptions) {
  const { reset, watch, getValues } = methods;
  const hydrated = useRef(false);
  const saveDraft = useRef(createDebouncedDraftSaver(storageKey));

  useEffect(() => {
    const draft = loadCertificateFormDraft(storageKey);
    if (draft) {
      reset(draft.data);
      setCurrentStep(draft.currentStep);
      setCompletedSteps(draft.completedSteps);
      toast.info(
        language === 'hi'
          ? 'पिछला ड्राफ्ट पुनर्स्थापित किया गया'
          : language === 'gu'
            ? 'છેલ્લો ડ્રાફ્ટ પુનઃસ્થાપિત કર્યો'
            : 'Your previous draft was restored'
      );
    }
    hydrated.current = true;
  }, [storageKey, reset, setCurrentStep, setCompletedSteps, language]);

  const persistDraft = useCallback(() => {
    if (!hydrated.current) return;
    saveDraft.current({
      data: getValues(),
      currentStep,
      completedSteps,
    });
  }, [getValues, currentStep, completedSteps]);

  useEffect(() => {
    if (!hydrated.current) return;
    persistDraft();
  }, [currentStep, completedSteps, persistDraft]);

  useEffect(() => {
    if (!hydrated.current) return;
    const subscription = watch(() => persistDraft());
    return () => subscription.unsubscribe();
  }, [watch, persistDraft]);

  const clearDraft = useCallback(() => {
    clearCertificateFormDraft(storageKey);
  }, [storageKey]);

  return { clearDraft };
}
