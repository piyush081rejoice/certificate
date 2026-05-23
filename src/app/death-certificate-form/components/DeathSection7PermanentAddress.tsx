'use client';
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Home } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 7: Permanent Address',
  hi: 'खंड 7: स्थायी पता',
  gu: 'વિભાગ 7: કાયમી સરનામું',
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

export default function DeathSection7PermanentAddress({ language }: Props) {
  const {
    register,
    formState: { errors },
    setValue,
    getValues,
  } = useFormContext();
  const [sameAsDeath, setSameAsDeath] = useState(false);

  const handleSameAsDeath = (checked: boolean) => {
    setSameAsDeath(checked);
    if (checked) {
      const fields = [
        'houseNo',
        'locality',
        'wardNo',
        'town',
        'subDistrict',
        'district',
        'state',
        'pinCode',
      ];
      fields.forEach((f) => setValue(`dperm_${f}`, getValues(`daddr_${f}`)));
    }
  };

  const e = (field: string) => errors[`dperm_${field}`]?.message as string;
  const r = (field: string, options?: Record<string, unknown>) =>
    register(`dperm_${field}`, options);

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Home size={16} />}
      sectionNumber={7}
      language={language}
    >
      <div className="flex items-center gap-2 mb-5 p-3 bg-secondary rounded-lg">
        <input
          type="checkbox"
          id="deathSameAsDeath"
          checked={sameAsDeath}
          onChange={(e) => handleSameAsDeath(e.target.checked)}
          className="w-4 h-4 accent-primary"
        />
        <label htmlFor="deathSameAsDeath" className="text-sm font-600 text-primary cursor-pointer">
          {language === 'hi'
            ? 'मृत्यु के समय के पते के समान'
            : language === 'gu'
              ? 'મૃત્યુ સ્થળ સરનામા સમાન'
              : 'Same as Address at Time of Death'}
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <FormField
          id="dperm_houseNo"
          label="House Number"
          labelHi="मकान नंबर"
          labelGu="ઘર નંબર"
          voiceEn="Please enter the permanent house number"
          voiceHi="कृपया स्थायी मकान नंबर दर्ज करें"
          voiceGu="કૃપા કરીને કાયમી ઘર નંબર દાખલ કરો"
          language={language}
          required
          error={e('houseNo')}
        >
          <input
            id="dperm_houseNo"
            type="text"
            placeholder="House/Flat No."
            className={`form-input ${e('houseNo') ? 'error' : ''}`}
            {...r('houseNo', { required: 'House number is required' })}
          />
        </FormField>
        <FormField
          id="dperm_locality"
          label="Locality / Area"
          labelHi="इलाका"
          labelGu="વિસ્તાર"
          voiceEn="Please enter the permanent locality"
          voiceHi="कृपया स्थायी इलाका दर्ज करें"
          voiceGu="કૃપા કરીને કાયમી વિસ્તાર દાખલ કરો"
          language={language}
          required
          error={e('locality')}
        >
          <input
            id="dperm_locality"
            type="text"
            placeholder="Locality / Area"
            className={`form-input ${e('locality') ? 'error' : ''}`}
            {...r('locality', { required: 'Locality is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="dperm_wardNo"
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
            id="dperm_wardNo"
            type="text"
            placeholder="Ward No."
            className={`form-input ${e('wardNo') ? 'error' : ''}`}
            {...r('wardNo', { required: 'Ward number is required' })}
          />
        </FormField>
        <FormField
          id="dperm_town"
          label="Town / Village"
          labelHi="शहर / गांव"
          labelGu="શહેર / ગામ"
          voiceEn="Please enter the town or village"
          voiceHi="कृपया शहर या गांव दर्ज करें"
          voiceGu="કૃપા કરીને શહેર અથવા ગામ દાખલ કરો"
          language={language}
          required
          error={e('town')}
        >
          <input
            id="dperm_town"
            type="text"
            placeholder="Town/Village"
            className={`form-input ${e('town') ? 'error' : ''}`}
            {...r('town', { required: 'Town/Village is required' })}
          />
        </FormField>
        <FormField
          id="dperm_subDistrict"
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
            id="dperm_subDistrict"
            type="text"
            placeholder="Sub District"
            className={`form-input ${e('subDistrict') ? 'error' : ''}`}
            {...r('subDistrict', { required: 'Sub district is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="dperm_district"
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
            id="dperm_district"
            type="text"
            placeholder="District"
            defaultValue="Surat"
            className={`form-input ${e('district') ? 'error' : ''}`}
            {...r('district', { required: 'District is required' })}
          />
        </FormField>
        <FormField
          id="dperm_state"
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
            id="dperm_state"
            className={`form-input ${e('state') ? 'error' : ''}`}
            {...r('state', { required: 'State is required' })}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={`dperm-state-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="dperm_pinCode"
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
            id="dperm_pinCode"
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
