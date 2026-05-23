'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { UserCheck } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 3: Mother Details',
  hi: 'खंड 3: माता का विवरण',
  gu: 'વિભાગ 3: માતાની વિગતો',
};

interface Props {
  language: Language;
}

export default function DeathSection3Mother({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<UserCheck size={16} />}
      sectionNumber={3}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        <FormField
          id="decMotherName"
          label="Mother Name"
          labelHi="माता का नाम"
          labelGu="માતાનું નામ"
          voiceEn="Please enter the mother's full name"
          voiceHi="कृपया माता का पूरा नाम दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું પૂરું નામ દાખલ કરો"
          language={language}
          required
          error={errors.decMotherName?.message as string}
        >
          <input
            id="decMotherName"
            type="text"
            placeholder="Full Name"
            className={`form-input ${errors.decMotherName ? 'error' : ''}`}
            {...register('decMotherName', { required: 'Mother name is required' })}
          />
        </FormField>
        <FormField
          id="decMotherAadhaar"
          label="Mother Aadhaar"
          labelHi="माता का आधार"
          labelGu="માતાનો આધાર"
          voiceEn="Please enter the mother's Aadhaar number"
          voiceHi="कृपया माता का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને માતાનો આધાર નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.decMotherAadhaar?.message as string}
        >
          <input
            id="decMotherAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.decMotherAadhaar ? 'error' : ''}`}
            {...register('decMotherAadhaar', {
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="decMotherMobile"
          label="Mother Mobile"
          labelHi="माता का मोबाइल"
          labelGu="માતાનો મોબાઇલ"
          voiceEn="Please enter the mother's mobile number"
          voiceHi="कृपया माता का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને માતાનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.decMotherMobile?.message as string}
        >
          <input
            id="decMotherMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.decMotherMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('decMotherMobile', mobileNumberRules())}
          />
        </FormField>
        <FormField
          id="decMotherEmail"
          label="Mother Email"
          labelHi="माता का ईमेल"
          labelGu="માતાનું ઈ-મેઇલ"
          voiceEn="Please enter the mother's email address"
          voiceHi="कृपया माता का ईमेल दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું ઈ-મેઇલ દાખલ કરો"
          language={language}
          optional
          error={errors.decMotherEmail?.message as string}
        >
          <input
            id="decMotherEmail"
            type="email"
            placeholder="email@example.com"
            className={`form-input ${errors.decMotherEmail ? 'error' : ''}`}
            {...register('decMotherEmail', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter valid email' },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
