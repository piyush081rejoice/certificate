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

interface Props {
  language: Language;
}

export default function DeathSection1Legal({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Scale size={16} />}
      sectionNumber={1}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FormField
          id="dateOfDeath"
          label="Date of Death"
          labelHi="मृत्यु तिथि"
          labelGu="મૃત્યુ તારીખ"
          voiceEn="Please enter the date of death"
          voiceHi="कृपया मृत्यु तिथि दर्ज करें"
          voiceGu="કૃપા કરીને મૃત્યુ તારીખ દાખલ કરો"
          language={language}
          required
          error={errors.dateOfDeath?.message as string}
        >
          <input
            id="dateOfDeath"
            type="date"
            className={`form-input ${errors.dateOfDeath ? 'error' : ''}`}
            {...register('dateOfDeath', { required: 'Date of death is required' })}
          />
        </FormField>
        <FormField
          id="timeOfDeath"
          label="Time of Death"
          labelHi="मृत्यु का समय"
          labelGu="મૃત્યુ સમય"
          voiceEn="Please enter the time of death"
          voiceHi="कृपया मृत्यु का समय दर्ज करें"
          voiceGu="કૃપા કરીને મૃત્યુ સમય દાખલ કરો"
          language={language}
          required
          error={errors.timeOfDeath?.message as string}
        >
          <input
            id="timeOfDeath"
            type="time"
            className={`form-input ${errors.timeOfDeath ? 'error' : ''}`}
            {...register('timeOfDeath', { required: 'Time of death is required' })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
