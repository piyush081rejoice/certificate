'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { MapPin } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 6: Address at Time of Death',
  hi: 'खंड 6: मृत्यु के समय का पता',
  gu: 'વિભાગ 6: મૃત્યુ સ્થળ સરનામું',
};

const STATES = [
  'Gujarat',
  'Maharashtra',
  'Rajasthan',
  'Madhya Pradesh',
  'Delhi',
  'Karnataka',
  'Tamil Nadu',
  'Uttar Pradesh',
  'West Bengal',
  'Other',
];

interface Props {
  language: Language;
}

export default function DeathSection6DeathAddress({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const e = (field: string) => errors[`daddr_${field}`]?.message as string;
  const r = (field: string, options?: Record<string, unknown>) =>
    register(`daddr_${field}`, options);

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<MapPin size={16} />}
      sectionNumber={6}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <FormField
          id="daddr_houseNo"
          label="House Number"
          labelHi="मकान नंबर"
          labelGu="ઘર નંબર"
          voiceEn="Please enter the house or flat number at the time of death"
          voiceHi="कृपया मृत्यु के समय का मकान नंबर दर्ज करें"
          voiceGu="કૃપા કરીને મૃત્યુ સ્થળ ઘર નંબર દાખલ કરો"
          language={language}
          required
          error={e('houseNo')}
        >
          <input
            id="daddr_houseNo"
            type="text"
            placeholder="House/Flat No."
            className={`form-input ${e('houseNo') ? 'error' : ''}`}
            {...r('houseNo', { required: 'House number is required' })}
          />
        </FormField>
        <FormField
          id="daddr_locality"
          label="Locality / Area"
          labelHi="इलाका / क्षेत्र"
          labelGu="વિસ્તાર"
          voiceEn="Please enter the locality at the time of death"
          voiceHi="कृपया मृत्यु के समय का इलाका दर्ज करें"
          voiceGu="કૃપા કરીને મૃત્યુ સ્થળ વિસ્તાર દાખલ કરો"
          language={language}
          required
          error={e('locality')}
        >
          <input
            id="daddr_locality"
            type="text"
            placeholder="Locality / Area"
            className={`form-input ${e('locality') ? 'error' : ''}`}
            {...r('locality', { required: 'Locality is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="daddr_wardNo"
          label="Ward Number"
          labelHi="वार्ड नंबर"
          labelGu="વોર્ડ નંબર"
          voiceEn="Please enter the ward number"
          voiceHi="कृपया वार्ड नंबर दर्ज करें"
          voiceGu="કૃપા કરીને વોર્ડ નંબર દાખલ કરો"
          language={language}
          required
          error={e('wardNo')}
        >
          <input
            id="daddr_wardNo"
            type="text"
            placeholder="Ward No."
            className={`form-input ${e('wardNo') ? 'error' : ''}`}
            {...r('wardNo', { required: 'Ward number is required' })}
          />
        </FormField>
        <FormField
          id="daddr_town"
          label="Town / Village"
          labelHi="शहर / गांव"
          labelGu="શહેર / ગામ"
          voiceEn="Please enter the town or village name"
          voiceHi="कृपया शहर या गांव का नाम दर्ज करें"
          voiceGu="કૃપા કરીને શહેર અથવા ગામ નામ દાખલ કરો"
          language={language}
          required
          error={e('town')}
        >
          <input
            id="daddr_town"
            type="text"
            placeholder="Town/Village"
            className={`form-input ${e('town') ? 'error' : ''}`}
            {...r('town', { required: 'Town/Village is required' })}
          />
        </FormField>
        <FormField
          id="daddr_subDistrict"
          label="Sub District"
          labelHi="उप जिला"
          labelGu="પેટા જિલ્લો"
          voiceEn="Please enter the sub district"
          voiceHi="कृपया उप जिला दर्ज करें"
          voiceGu="કૃપા કરીને પેટા જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('subDistrict')}
        >
          <input
            id="daddr_subDistrict"
            type="text"
            placeholder="Sub District"
            className={`form-input ${e('subDistrict') ? 'error' : ''}`}
            {...r('subDistrict', { required: 'Sub district is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="daddr_district"
          label="District"
          labelHi="जिला"
          labelGu="જિલ્લો"
          voiceEn="Please enter the district"
          voiceHi="कृपया जिला दर्ज करें"
          voiceGu="કૃપા કરીને જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('district')}
        >
          <input
            id="daddr_district"
            type="text"
            placeholder="District"
            defaultValue="Surat"
            className={`form-input ${e('district') ? 'error' : ''}`}
            {...r('district', { required: 'District is required' })}
          />
        </FormField>
        <FormField
          id="daddr_state"
          label="State / UT"
          labelHi="राज्य"
          labelGu="રાજ્ય"
          voiceEn="Please select your state"
          voiceHi="कृपया राज्य चुनें"
          voiceGu="કૃપા કરીને રાજ્ય પસંદ કરો"
          language={language}
          required
          error={e('state')}
        >
          <select
            id="daddr_state"
            className={`form-input ${e('state') ? 'error' : ''}`}
            {...r('state', { required: 'State is required' })}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={`daddr-state-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="daddr_pinCode"
          label="PIN Code"
          labelHi="पिन कोड"
          labelGu="પિન કોડ"
          voiceEn="Please enter the 6-digit PIN code"
          voiceHi="कृपया 6 अंकों का पिन कोड दर्ज करें"
          voiceGu="કૃપા કરીને 6 આંકડાનો પિન કોડ દાખલ કરો"
          language={language}
          required
          error={e('pinCode')}
        >
          <input
            id="daddr_pinCode"
            type="text"
            placeholder="395XXX"
            maxLength={6}
            className={`form-input ${e('pinCode') ? 'error' : ''}`}
            {...r('pinCode', {
              required: 'PIN code is required',
              pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid 6-digit PIN code' },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
