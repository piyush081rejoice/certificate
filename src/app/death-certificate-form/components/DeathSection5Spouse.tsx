'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Heart } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 5: Spouse Details (if applicable)',
  hi: 'खंड 5: पति/पत्नी का विवरण (यदि लागू हो)',
  gu: 'વિભાગ 5: જીવનસાથીની વિગતો (લાગુ હોય તો)',
};

interface Props {
  language: Language;
}

export default function DeathSection5Spouse({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Heart size={16} />}
      sectionNumber={5}
      language={language}
    >
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-5 text-xs text-blue-800 font-500">
        {language === 'hi'
          ? 'यह खंड वैकल्पिक है। यदि मृतक विवाहित था/थी तो ही भरें।'
          : language === 'gu'
            ? 'આ વિભાગ વૈકલ્પિક છે. જો મૃતક વિવાહિત હોય તો જ ભરો.'
            : 'This section is optional. Fill only if the deceased was married.'}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-5">
        <FormField
          id="spouseName"
          label="Spouse Name"
          labelHi="पति/पत्नी का नाम"
          labelGu="જીવનસાથીનું નામ"
          voiceEn="Please enter the spouse's full name"
          voiceHi="कृपया पति/पत्नी का पूरा नाम दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીનું પૂરું નામ દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="spouseName"
            type="text"
            placeholder="Full Name"
            className="form-input"
            {...register('spouseName')}
          />
        </FormField>
        <FormField
          id="spouseAadhaar"
          label="Spouse Aadhaar"
          labelHi="पति/पत्नी का आधार"
          labelGu="જીવનસાથીનો આધાર"
          voiceEn="Please enter the spouse's Aadhaar number"
          voiceHi="कृपया पति/पत्नी का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીનો આધાર નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.spouseAadhaar?.message as string}
        >
          <input
            id="spouseAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.spouseAadhaar ? 'error' : ''}`}
            {...register('spouseAadhaar', {
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="spouseDOB"
          label="Spouse Date of Birth"
          labelHi="पति/पत्नी की जन्म तिथि"
          labelGu="જીવનસાથીની જન્મ તારીખ"
          voiceEn="Please enter the spouse's date of birth"
          voiceHi="कृपया पति/पत्नी की जन्म तिथि दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીની જન્મ તારીખ દાખલ કરો"
          language={language}
          optional
        >
          <input id="spouseDOB" type="date" className="form-input" {...register('spouseDOB')} />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="spouseAge"
          label="Spouse Age"
          labelHi="पति/पत्नी की आयु"
          labelGu="જીવનસાથીની ઉંમર"
          voiceEn="Please enter the spouse's age"
          voiceHi="कृपया पति/पत्नी की आयु दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીની ઉંમર દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="spouseAge"
            type="number"
            min={18}
            max={120}
            placeholder="Age in years"
            className="form-input"
            {...register('spouseAge')}
          />
        </FormField>
        <FormField
          id="spouseMobile"
          label="Spouse Mobile"
          labelHi="पति/पत्नी का मोबाइल"
          labelGu="જીવનસાથીનો મોબાઇલ"
          voiceEn="Please enter the spouse's mobile number"
          voiceHi="कृपया पति/पत्नी का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          optional
          error={errors.spouseMobile?.message as string}
        >
          <input
            id="spouseMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.spouseMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('spouseMobile', mobileNumberRules())}
          />
        </FormField>
        <FormField
          id="spouseEmail"
          label="Spouse Email"
          labelHi="पति/पत्नी का ईमेल"
          labelGu="જીવનસાથીનું ઈ-મેઇલ"
          voiceEn="Please enter the spouse's email address"
          voiceHi="कृपया पति/पत्नी का ईमेल दर्ज करें"
          voiceGu="કૃપા કરીને જીવનસાથીનું ઈ-મેઇલ દાખલ કરો"
          language={language}
          optional
          error={errors.spouseEmail?.message as string}
        >
          <input
            id="spouseEmail"
            type="email"
            placeholder="email@example.com"
            className={`form-input ${errors.spouseEmail ? 'error' : ''}`}
            {...register('spouseEmail', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter valid email' },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
