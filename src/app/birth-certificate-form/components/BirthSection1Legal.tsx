'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Scale } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 1: Legal Information',
  hi: 'खंड 1: कानूनी जानकारी',
  gu: 'વિભાગ 1: કાનૂની માહિતી',
};

const genderOptions: Record<Language, { m: string; f: string; t: string }> = {
  en: { m: 'Male', f: 'Female', t: 'Transgender' },
  hi: { m: 'पुरुष', f: 'महिला', t: 'ट्रांसजेंडर' },
  gu: { m: 'પુરુષ', f: 'સ્ત્રી', t: 'ટ્રાન્સજેન્ડર' },
};

interface Props {
  language: Language;
}

export default function BirthSection1Legal({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const g = genderOptions[language];

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Scale size={16} />}
      sectionNumber={1}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField
          id="dateOfBirth"
          label="Date of Birth"
          labelHi="जन्म तिथि"
          labelGu="જન્મ તારીખ"
          voiceEn="Please enter the date of birth"
          voiceHi="कृपया जन्म तिथि दर्ज करें"
          voiceGu="કૃપા કરીને જન્મ તારીખ દાખલ કરો"
          language={language}
          required
          error={errors.dateOfBirth?.message as string}
        >
          <input
            id="dateOfBirth"
            type="date"
            className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
            {...register('dateOfBirth', { required: 'Date of birth is required' })}
          />
        </FormField>

        <FormField
          id="timeOfBirth"
          label="Time of Birth"
          labelHi="जन्म का समय"
          labelGu="જન્મ સમય"
          voiceEn="Please enter the time of birth"
          voiceHi="कृपया जन्म का समय दर्ज करें"
          voiceGu="કૃપા કરીને જન્મ સમય દાખલ કરો"
          language={language}
          required
          error={errors.timeOfBirth?.message as string}
        >
          <input
            id="timeOfBirth"
            type="time"
            className={`form-input ${errors.timeOfBirth ? 'error' : ''}`}
            {...register('timeOfBirth', { required: 'Time of birth is required' })}
          />
        </FormField>
      </div>

      <div className="mt-5">
        <FormField
          id="gender"
          label="Gender"
          labelHi="लिंग"
          labelGu="લિંગ"
          voiceEn="Please select the gender of the child"
          voiceHi="कृपया बच्चे का लिंग चुनें"
          voiceGu="કૃપા કરીને બાળકનું લિંગ પસંદ કરો"
          language={language}
          required
          error={errors.gender?.message as string}
        >
          <div className="flex flex-wrap gap-4 mt-1">
            {[
              { value: 'male', label: g.m },
              { value: 'female', label: g.f },
              { value: 'transgender', label: g.t },
            ].map((opt) => (
              <label key={`gender-${opt.value}`} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value={opt.value}
                  {...register('gender', { required: 'Gender is required' })}
                  className="w-4 h-4 accent-primary"
                />
                <span className="text-sm font-500">{opt.label}</span>
              </label>
            ))}
          </div>
        </FormField>
      </div>
    </SectionCard>
  );
}
