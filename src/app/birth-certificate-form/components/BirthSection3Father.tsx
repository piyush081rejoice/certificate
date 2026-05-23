'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { User } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 3: Father Details',
  hi: 'खंड 3: पिता का विवरण',
  gu: 'વિભાગ 3: પિતાની વિગતો',
};

interface Props {
  language: Language;
}

export default function BirthSection3Father({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<User size={16} />}
      sectionNumber={3}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="fatherFirstName"
          label="Father First Name"
          labelHi="पिता का पहला नाम"
          labelGu="પિતાનું પ્રથમ નામ"
          voiceEn="Please enter the father's first name"
          voiceHi="कृपया पिता का पहला नाम दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું પ્રથમ નામ દાખલ કરો"
          language={language}
          required
          error={errors.fatherFirstName?.message as string}
        >
          <input
            id="fatherFirstName"
            type="text"
            placeholder="First Name"
            className={`form-input ${errors.fatherFirstName ? 'error' : ''}`}
            {...register('fatherFirstName', { required: 'Father first name is required' })}
          />
        </FormField>
        <FormField
          id="fatherMiddleName"
          label="Father Middle Name"
          labelHi="पिता का मध्य नाम"
          labelGu="પિતાનું મધ્ય નામ"
          voiceEn="Please enter the father's middle name"
          voiceHi="कृपया पिता का मध्य नाम दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું મધ્ય નામ દાખલ કરો"
          language={language}
        >
          <input
            id="fatherMiddleName"
            type="text"
            placeholder="Middle Name"
            className="form-input"
            {...register('fatherMiddleName')}
          />
        </FormField>
        <FormField
          id="fatherLastName"
          label="Father Last Name"
          labelHi="पिता का अंतिम नाम"
          labelGu="પિતાનું છેલ્લું નામ"
          voiceEn="Please enter the father's last name"
          voiceHi="कृपया पिता का अंतिम नाम दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું છેલ્લું નામ દાખલ કરો"
          language={language}
          required
          error={errors.fatherLastName?.message as string}
        >
          <input
            id="fatherLastName"
            type="text"
            placeholder="Last Name"
            className={`form-input ${errors.fatherLastName ? 'error' : ''}`}
            {...register('fatherLastName', { required: 'Father last name is required' })}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="fatherAadhaar"
          label="Father Aadhaar Number"
          labelHi="पिता का आधार नंबर"
          labelGu="પિતાનો આધાર નંબર"
          voiceEn="Please enter the father's 12-digit Aadhaar number"
          voiceHi="कृपया पिता का 12 अंकों का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનો 12 આંકડાનો આધાર નંબર દાખલ કરો"
          language={language}
          required
          error={errors.fatherAadhaar?.message as string}
        >
          <input
            id="fatherAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.fatherAadhaar ? 'error' : ''}`}
            {...register('fatherAadhaar', {
              required: 'Father Aadhaar is required',
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid 12-digit Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="fatherMobile"
          label="Father Mobile Number"
          labelHi="पिता का मोबाइल नंबर"
          labelGu="પિતાનો મોબાઇલ નંબર"
          voiceEn="Please enter the father's 10-digit mobile number"
          voiceHi="कृपया पिता का 10 अंकों का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનો 10 આંકડાનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          required
          error={errors.fatherMobile?.message as string}
        >
          <input
            id="fatherMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.fatherMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('fatherMobile', mobileNumberRules({ required: 'Father mobile is required' }))}
          />
        </FormField>
        <FormField
          id="fatherEmail"
          label="Father Email Address"
          labelHi="पिता का ईमेल पता"
          labelGu="પિતાનું ઈ-મેઇલ સરનામું"
          voiceEn="Please enter the father's email address"
          voiceHi="कृपया पिता का ईमेल पता दर्ज करें"
          voiceGu="કૃપા કરીને પિતાનું ઈ-મેઇલ સરનામું દાખલ કરો"
          language={language}
          optional
          error={errors.fatherEmail?.message as string}
        >
          <input
            id="fatherEmail"
            type="email"
            placeholder="father@example.com"
            className={`form-input ${errors.fatherEmail ? 'error' : ''}`}
            {...register('fatherEmail', {
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter valid email address',
              },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
