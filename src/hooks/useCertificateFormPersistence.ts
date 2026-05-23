'use client';

import { useCallback, useEffect } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { clearCertificateFormDraft } from '@/lib/form/certificateFormStorage';

interface UseCertificateFormPersistenceOptions {
  storageKey: string;
  methods: UseFormReturn<Record<string, string | boolean | undefined>>;
  setCurrentStep: (step: number) => void;
  setCompletedSteps: (steps: number[]) => void;
}

/** Clears legacy localStorage drafts and resets the form — no auto-save or restore */
export function useCertificateFormPersistence({
  storageKey,
  methods,
  setCurrentStep,
  setCompletedSteps,
}: UseCertificateFormPersistenceOptions) {
  const { reset } = methods;

  useEffect(() => {
    clearCertificateFormDraft(storageKey);
  }, [storageKey]);

  const clearForm = useCallback(() => {
    clearCertificateFormDraft(storageKey);
    reset({}, { keepDefaultValues: false, keepDirty: false, keepTouched: false });
    setCurrentStep(0);
    setCompletedSteps([]);
  }, [reset, setCurrentStep, setCompletedSteps, storageKey]);

  return { clearForm };
}
