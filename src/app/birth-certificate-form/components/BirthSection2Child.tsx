'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Baby } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 2: Child Details',
  hi: 'खंड 2: बच्चे का विवरण',
  gu: 'વિભાગ 2: બાળકની વિગતો',
};

interface Props {
  language: Language;
}

export default function BirthSection2Child({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Baby size={16} />}
      sectionNumber={2}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="childFirstName"
          label="Child First Name"
          labelHi="बच्चे का पहला नाम"
          labelGu="બાળકનું પ્રથમ નામ"
          voiceEn="Please enter the child's first name"
          voiceHi="कृपया बच्चे का पहला नाम दर्ज करें"
          voiceGu="કૃપા કરીને બાળકનું પ્રથમ નામ દાખલ કરો"
          language={language}
          required
          error={errors.childFirstName?.message as string}
        >
          <input
            id="childFirstName"
            type="text"
            placeholder="First Name"
            className={`form-input ${errors.childFirstName ? 'error' : ''}`}
            {...register('childFirstName', { required: 'Child first name is required' })}
          />
        </FormField>

        <FormField
          id="childMiddleName"
          label="Child Middle Name"
          labelHi="बच्चे का मध्य नाम"
          labelGu="બાળકનું મધ્ય નામ"
          voiceEn="Please enter the child's middle name"
          voiceHi="कृपया बच्चे का मध्य नाम दर्ज करें"
          voiceGu="કૃપા કરીને બાળકનું મધ્ય નામ દાખલ કરો"
          language={language}
          error={errors.childMiddleName?.message as string}
        >
          <input
            id="childMiddleName"
            type="text"
            placeholder="Middle Name"
            className="form-input"
            {...register('childMiddleName')}
          />
        </FormField>

        <FormField
          id="childLastName"
          label="Child Last Name"
          labelHi="बच्चे का अंतिम नाम"
          labelGu="બાળકનું છેલ્લું નામ"
          voiceEn="Please enter the child's last name"
          voiceHi="कृपया बच्चे का अंतिम नाम दर्ज करें"
          voiceGu="કૃપા કરીને બાળકનું છેલ્લું નામ દાખલ કરો"
          language={language}
          required
          error={errors.childLastName?.message as string}
        >
          <input
            id="childLastName"
            type="text"
            placeholder="Last Name"
            className={`form-input ${errors.childLastName ? 'error' : ''}`}
            {...register('childLastName', { required: 'Child last name is required' })}
          />
        </FormField>
      </div>

      <div className="mt-5 max-w-sm">
        <FormField
          id="childAadhaar"
          label="Child Aadhaar Number"
          labelHi="बच्चे का आधार नंबर"
          labelGu="બાળકનો આધાર નંબર"
          voiceEn="Please enter the child's 12-digit Aadhaar number. This field is optional."
          voiceHi="कृपया बच्चे का 12 अंकों का आधार नंबर दर्ज करें। यह वैकल्पिक है।"
          voiceGu="કૃપા કરીને બાળકનો 12 આંકડાનો આધાર નંબર દાખલ કરો. આ વૈકલ્પિક છે."
          language={language}
          optional
          error={errors.childAadhaar?.message as string}
          helper="12-digit Aadhaar number (optional for newborns)"
        >
          <input
            id="childAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.childAadhaar ? 'error' : ''}`}
            {...register('childAadhaar', {
              pattern: {
                value: /^[0-9\s]{12,14}$/,
                message: 'Enter valid 12-digit Aadhaar number',
              },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
