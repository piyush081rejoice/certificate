'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { User } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 2: Deceased Details',
  hi: 'खंड 2: मृतक का विवरण',
  gu: 'વિભાગ 2: મૃતકની વિગતો',
};

const genderOptions: Record<Language, { m: string; f: string; t: string }> = {
  en: { m: 'Male', f: 'Female', t: 'Transgender' },
  hi: { m: 'पुरुष', f: 'महिला', t: 'ट्रांसजेंडर' },
  gu: { m: 'પુરુષ', f: 'સ્ત્રી', t: 'ટ્રાન્સજેન્ડર' },
};

interface Props {
  language: Language;
}

export default function DeathSection2Deceased({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const g = genderOptions[language];

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<User size={16} />}
      sectionNumber={2}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="decFirstName"
          label="Deceased First Name"
          labelHi="मृतक का पहला नाम"
          labelGu="મૃતકનું પ્રથમ નામ"
          voiceEn="Please enter the deceased person's first name"
          voiceHi="कृपया मृतक का पहला नाम दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકનું પ્રથમ નામ દાખલ કરો"
          language={language}
          required
          error={errors.decFirstName?.message as string}
        >
          <input
            id="decFirstName"
            type="text"
            placeholder="First Name"
            className={`form-input ${errors.decFirstName ? 'error' : ''}`}
            {...register('decFirstName', { required: 'First name is required' })}
          />
        </FormField>
        <FormField
          id="decMiddleName"
          label="Deceased Middle Name"
          labelHi="मृतक का मध्य नाम"
          labelGu="મૃતકનું મધ્ય નામ"
          voiceEn="Please enter the deceased person's middle name"
          voiceHi="कृपया मृतक का मध्य नाम दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકનું મધ્ય નામ દાખલ કરો"
          language={language}
        >
          <input
            id="decMiddleName"
            type="text"
            placeholder="Middle Name"
            className="form-input"
            {...register('decMiddleName')}
          />
        </FormField>
        <FormField
          id="decLastName"
          label="Deceased Last Name"
          labelHi="मृतक का अंतिम नाम"
          labelGu="મૃતકનું છેલ્લું નામ"
          voiceEn="Please enter the deceased person's last name"
          voiceHi="कृपया मृतक का अंतिम नाम दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકનું છેલ્લું નામ દાખલ કરો"
          language={language}
          required
          error={errors.decLastName?.message as string}
        >
          <input
            id="decLastName"
            type="text"
            placeholder="Last Name"
            className={`form-input ${errors.decLastName ? 'error' : ''}`}
            {...register('decLastName', { required: 'Last name is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-5">
        <FormField
          id="decAadhaar"
          label="Aadhaar Number"
          labelHi="आधार नंबर"
          labelGu="આધાર નંબર"
          voiceEn="Please enter the deceased person's Aadhaar number"
          voiceHi="कृपया मृतक का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકનો આધાર નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.decAadhaar?.message as string}
        >
          <input
            id="decAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.decAadhaar ? 'error' : ''}`}
            {...register('decAadhaar', {
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="decDOB"
          label="Date of Birth"
          labelHi="जन्म तिथि"
          labelGu="જન્મ તારીખ"
          voiceEn="Please enter the deceased person's date of birth"
          voiceHi="कृपया मृतक की जन्म तिथि दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકની જન્મ તારીખ દાખલ કરો"
          language={language}
          optional
        >
          <input id="decDOB" type="date" className="form-input" {...register('decDOB')} />
        </FormField>
        <FormField
          id="decAge"
          label="Age at Death"
          labelHi="मृत्यु के समय आयु"
          labelGu="મૃત્યુ સમયે ઉંમર"
          voiceEn="Please enter the age of the deceased at the time of death"
          voiceHi="कृपया मृत्यु के समय मृतक की आयु दर्ज करें"
          voiceGu="કૃપા કરીને મૃત્યુ સમયે મૃતકની ઉંમર દાખલ કરો"
          language={language}
          required
          error={errors.decAge?.message as string}
        >
          <input
            id="decAge"
            type="number"
            min={0}
            max={150}
            placeholder="Age in years"
            className={`form-input ${errors.decAge ? 'error' : ''}`}
            {...register('decAge', {
              required: 'Age is required',
              min: { value: 0, message: 'Age cannot be negative' },
              max: { value: 150, message: 'Enter valid age' },
            })}
          />
        </FormField>
        <FormField
          label="Gender"
          labelHi="लिंग"
          labelGu="લિંગ"
          voiceEn="Please select the gender of the deceased"
          voiceHi="कृपया मृतक का लिंग चुनें"
          voiceGu="કૃપા કરીને મૃતકનું લિંગ પસંદ કરો"
          language={language}
          required
          error={errors.decGender?.message as string}
        >
          <div className="flex flex-col gap-1.5 mt-1">
            {[
              { value: 'male', label: g.m },
              { value: 'female', label: g.f },
              { value: 'transgender', label: g.t },
            ].map((opt) => (
              <label
                key={`dec-gender-${opt.value}`}
                className="flex items-center gap-2 cursor-pointer text-sm font-500"
              >
                <input
                  type="radio"
                  value={opt.value}
                  {...register('decGender', { required: 'Gender is required' })}
                  className="w-4 h-4 accent-primary"
                />
                {opt.label}
              </label>
            ))}
          </div>
        </FormField>
      </div>
    </SectionCard>
  );
}
