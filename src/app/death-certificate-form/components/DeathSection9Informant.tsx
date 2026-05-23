'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Info } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 9: Informant Details',
  hi: 'खंड 9: सूचक का विवरण',
  gu: 'વિભાગ 9: સૂચકની વિગતો',
};

interface Props {
  language: Language;
}

export default function DeathSection9Informant({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Info size={16} />}
      sectionNumber={9}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-5">
        <FormField
          id="dInfoName"
          label="Informant Name"
          labelHi="सूचक का नाम"
          labelGu="સૂચકનું નામ"
          voiceEn="Please enter the informant's full name"
          voiceHi="कृपया सूचक का पूरा नाम दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું પૂરું નામ દાખલ કરો"
          language={language}
          required
          error={errors.dInfoName?.message as string}
        >
          <input
            id="dInfoName"
            type="text"
            placeholder="Full Name"
            className={`form-input ${errors.dInfoName ? 'error' : ''}`}
            {...register('dInfoName', { required: 'Informant name is required' })}
          />
        </FormField>
        <FormField
          id="dInfoAadhaar"
          label="Informant Aadhaar"
          labelHi="सूचक का आधार"
          labelGu="સૂચકનો આધાર"
          voiceEn="Please enter the informant's Aadhaar number"
          voiceHi="कृपया सूचक का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનો આધાર નંબર દાખલ કરો"
          language={language}
          required
          error={errors.dInfoAadhaar?.message as string}
        >
          <input
            id="dInfoAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.dInfoAadhaar ? 'error' : ''}`}
            {...register('dInfoAadhaar', {
              required: 'Informant Aadhaar is required',
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="dInfoMobile"
          label="Informant Mobile"
          labelHi="सूचक का मोबाइल"
          labelGu="સૂચકનો મોબાઇલ"
          voiceEn="Please enter the informant's mobile number"
          voiceHi="कृपया सूचक का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          required
          error={errors.dInfoMobile?.message as string}
        >
          <input
            id="dInfoMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.dInfoMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('dInfoMobile', mobileNumberRules({ required: 'Mobile is required' }))}
          />
        </FormField>
        <FormField
          id="dInfoEmail"
          label="Informant Email"
          labelHi="सूचक का ईमेल"
          labelGu="સૂચકનું ઈ-મેઇલ"
          voiceEn="Please enter the informant's email address"
          voiceHi="कृपया सूचक का ईमेल दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું ઈ-મેઇલ દાખલ કરો"
          language={language}
          optional
          error={errors.dInfoEmail?.message as string}
        >
          <input
            id="dInfoEmail"
            type="email"
            placeholder="email@example.com"
            className={`form-input ${errors.dInfoEmail ? 'error' : ''}`}
            {...register('dInfoEmail', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter valid email' },
            })}
          />
        </FormField>
      </div>
      <div className="max-w-lg">
        <FormField
          id="dInfoAddress"
          label="Informant Address"
          labelHi="सूचक का पता"
          labelGu="સૂચકનું સરનામું"
          voiceEn="Please enter the informant's complete address"
          voiceHi="कृपया सूचक का पूरा पता दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું સંપૂર્ણ સરનામું દાખલ કરો"
          language={language}
          required
          error={errors.dInfoAddress?.message as string}
        >
          <textarea
            id="dInfoAddress"
            rows={2}
            placeholder="Full Address"
            className={`form-input resize-none ${errors.dInfoAddress ? 'error' : ''}`}
            {...register('dInfoAddress', { required: 'Informant address is required' })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
