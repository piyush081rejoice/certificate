'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Building2 } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 8: Place of Death',
  hi: 'खंड 8: मृत्यु स्थान',
  gu: 'વિભાગ 8: મૃત્યુ સ્થળ',
};

interface Props {
  language: Language;
}

export default function DeathSection8PlaceOfDeath({ language }: Props) {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext();
  const placeType = watch('placeOfDeathType');

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Building2 size={16} />}
      sectionNumber={8}
      language={language}
    >
      <div className="mb-5">
        <FormField
          id="placeOfDeathType"
          label="Type of Place"
          labelHi="स्थान का प्रकार"
          labelGu="સ્થળનો પ્રકાર"
          voiceEn="Please select the type of place where the death occurred"
          voiceHi="कृपया उस स्थान का प्रकार चुनें जहां मृत्यु हुई"
          voiceGu="કૃપા કરીને જ્યાં મૃત્યુ થયું તે સ્થળનો પ્રકાર પસંદ કરો"
          language={language}
          required
          error={errors.placeOfDeathType?.message as string}
        >
          <div className="flex flex-wrap gap-4 mt-1">
            {[
              {
                value: 'hospital',
                en: 'Hospital/Institution',
                hi: 'अस्पताल/संस्था',
                gu: 'હોસ્પિટલ/સંસ્થા',
              },
              { value: 'house', en: 'House', hi: 'घर', gu: 'ઘર' },
              { value: 'other', en: 'Other Place', hi: 'अन्य स्थान', gu: 'અન્ય સ્થળ' },
            ].map((opt) => (
              <label key={`dplace-${opt.value}`} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value={opt.value}
                  {...register('placeOfDeathType', { required: 'Place type is required' })}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm font-500">
                  {language === 'hi' ? opt.hi : language === 'gu' ? opt.gu : opt.en}
                </span>
              </label>
            ))}
          </div>
        </FormField>
      </div>
      {(placeType === 'hospital' || placeType === 'other') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-in">
          <FormField
            id="deathInstitutionName"
            label="Hospital / Institution Name"
            labelHi="अस्पताल / संस्था का नाम"
            labelGu="હોસ્પિટલ / સંસ્થાનું નામ"
            voiceEn="Please enter the name of the hospital or institution"
            voiceHi="कृपया अस्पताल या संस्था का नाम दर्ज करें"
            voiceGu="કૃપા કરીને હોસ્પિટલ અથવા સંસ્થાનું નામ દાખલ કરો"
            language={language}
            required
            error={errors.deathInstitutionName?.message as string}
          >
            <input
              id="deathInstitutionName"
              type="text"
              placeholder="Institution Name"
              className={`form-input ${errors.deathInstitutionName ? 'error' : ''}`}
              {...register('deathInstitutionName', { required: 'Institution name is required' })}
            />
          </FormField>
          <FormField
            id="deathInstitutionAddress"
            label="Institution Address"
            labelHi="संस्था का पता"
            labelGu="સંસ્થાનું સરનામું"
            voiceEn="Please enter the address of the institution"
            voiceHi="कृपया संस्था का पता दर्ज करें"
            voiceGu="કૃપા કરીને સંસ્થાનું સરનામું દાખલ કરો"
            language={language}
            required
            error={errors.deathInstitutionAddress?.message as string}
          >
            <input
              id="deathInstitutionAddress"
              type="text"
              placeholder="Full Address"
              className={`form-input ${errors.deathInstitutionAddress ? 'error' : ''}`}
              {...register('deathInstitutionAddress', {
                required: 'Institution address is required',
              })}
            />
          </FormField>
        </div>
      )}
    </SectionCard>
  );
}
