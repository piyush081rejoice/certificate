'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { User } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 4: Father Details',
  hi: 'खंड 4: पिता का विवरण',
  gu: 'વિભાગ 4: પિતાની વિગતો',
};

interface Props {
  language: Language;
}

export default function DeathSection4Father({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<User size={16} />}
      sectionNumber={4}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        <FormField
          id="decFatherName"
          label="Father Name"
          labelHi="पिता का नाम"
          labelGu="પિતાનું નામ"
          voiceEn="Please enter the father's full name"
          voiceHi="कृपया पिता का पूरा नाम दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું પૂરું નામ દાખલ કરો"
          language={language}
          required
          error={errors.decFatherName?.message as string}
        >
          <input
            id="decFatherName"
            type="text"
            placeholder="Full Name"
            className={`form-input ${errors.decFatherName ? 'error' : ''}`}
            {...register('decFatherName', { required: 'Father name is required' })}
          />
        </FormField>
        <FormField
          id="decFatherAadhaar"
          label="Father Aadhaar"
          labelHi="पिता का आधार"
          labelGu="પિતાનો આધાર"
          voiceEn="Please enter the father's Aadhaar number"
          voiceHi="कृपया पिता का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનો આધાર નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.decFatherAadhaar?.message as string}
        >
          <input
            id="decFatherAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.decFatherAadhaar ? 'error' : ''}`}
            {...register('decFatherAadhaar', {
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="decFatherMobile"
          label="Father Mobile"
          labelHi="पिता का मोबाइल"
          labelGu="પિતાનો મોબાઇલ"
          voiceEn="Please enter the father's mobile number"
          voiceHi="कृपया पिता का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.decFatherMobile?.message as string}
        >
          <input
            id="decFatherMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.decFatherMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('decFatherMobile', mobileNumberRules())}
          />
        </FormField>
        <FormField
          id="decFatherEmail"
          label="Father Email"
          labelHi="पिता का ईमेल"
          labelGu="પિતાનું ઈ-મેઇલ"
          voiceEn="Please enter the father's email address"
          voiceHi="कृपया पिता का ईमेल दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું ઈ-મેઇલ દાખલ કરો"
          language={language}
          optional
          error={errors.decFatherEmail?.message as string}
        >
          <input
            id="decFatherEmail"
            type="email"
            placeholder="email@example.com"
            className={`form-input ${errors.decFatherEmail ? 'error' : ''}`}
            {...register('decFatherEmail', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter valid email' },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
