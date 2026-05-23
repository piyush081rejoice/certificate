'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { UserCheck } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 4: Mother Details',
  hi: 'खंड 4: माता का विवरण',
  gu: 'વિભાગ 4: માતાની વિગતો',
};

interface Props {
  language: Language;
}

export default function BirthSection4Mother({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<UserCheck size={16} />}
      sectionNumber={4}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="motherFirstName"
          label="Mother First Name"
          labelHi="माता का पहला नाम"
          labelGu="માતાનું પ્રથમ નામ"
          voiceEn="Please enter the mother's first name"
          voiceHi="कृपया माता का पहला नाम दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું પ્રથમ નામ દાખલ કરો"
          language={language}
          required
          error={errors.motherFirstName?.message as string}
        >
          <input
            id="motherFirstName"
            type="text"
            placeholder="First Name"
            className={`form-input ${errors.motherFirstName ? 'error' : ''}`}
            {...register('motherFirstName', { required: 'Mother first name is required' })}
          />
        </FormField>
        <FormField
          id="motherMiddleName"
          label="Mother Middle Name"
          labelHi="माता का मध्य नाम"
          labelGu="માતાનું મધ્ય નામ"
          voiceEn="Please enter the mother's middle name"
          voiceHi="कृपया माता का मध्य नाम दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું મધ્ય નામ દાખલ કરો"
          language={language}
        >
          <input
            id="motherMiddleName"
            type="text"
            placeholder="Middle Name"
            className="form-input"
            {...register('motherMiddleName')}
          />
        </FormField>
        <FormField
          id="motherLastName"
          label="Mother Last Name"
          labelHi="माता का अंतिम नाम"
          labelGu="માતાનું છેલ્લું નામ"
          voiceEn="Please enter the mother's last name"
          voiceHi="कृपया माता का अंतिम नाम दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું છેલ્લું નામ દાખલ કરો"
          language={language}
          required
          error={errors.motherLastName?.message as string}
        >
          <input
            id="motherLastName"
            type="text"
            placeholder="Last Name"
            className={`form-input ${errors.motherLastName ? 'error' : ''}`}
            {...register('motherLastName', { required: 'Mother last name is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="motherAadhaar"
          label="Mother Aadhaar Number"
          labelHi="माता का आधार नंबर"
          labelGu="માતાનો આધાર નંબર"
          voiceEn="Please enter the mother's 12-digit Aadhaar number"
          voiceHi="कृपया माता का 12 अंकों का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને માતાનો 12 આંકડાનો આધાર નંબર દાખલ કરો"
          language={language}
          required
          error={errors.motherAadhaar?.message as string}
        >
          <input
            id="motherAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.motherAadhaar ? 'error' : ''}`}
            {...register('motherAadhaar', {
              required: 'Mother Aadhaar is required',
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid 12-digit Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="motherMobile"
          label="Mother Mobile Number"
          labelHi="माता का मोबाइल नंबर"
          labelGu="માતાનો મોબાઇલ નંબર"
          voiceEn="Please enter the mother's 10-digit mobile number"
          voiceHi="कृपया माता का 10 अंकों का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને માતાનો 10 આંકડાનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          required
          error={errors.motherMobile?.message as string}
        >
          <input
            id="motherMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.motherMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('motherMobile', mobileNumberRules({ required: 'Mother mobile is required' }))}
          />
        </FormField>
        <FormField
          id="motherEmail"
          label="Mother Email Address"
          labelHi="माता का ईमेल पता"
          labelGu="માતાનું ઈ-મેઇલ સરનામું"
          voiceEn="Please enter the mother's email address"
          voiceHi="कृपया माता का ईमेल पता दर्ज करें"
          voiceGu="કૃપા કરીને માતાનું ઈ-મેઇલ સરનામું દાખલ કરો"
          language={language}
          optional
          error={errors.motherEmail?.message as string}
        >
          <input
            id="motherEmail"
            type="email"
            placeholder="mother@example.com"
            className={`form-input ${errors.motherEmail ? 'error' : ''}`}
            {...register('motherEmail', {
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
