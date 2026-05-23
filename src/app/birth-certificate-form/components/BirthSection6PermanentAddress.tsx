'use client';
import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Home } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 6: Permanent Address',
  hi: 'खंड 6: स्थायी पता',
  gu: 'વિભાગ 6: કાયમી સરનામું',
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

export default function BirthSection6PermanentAddress({ language }: Props) {
  const {
    register,
    formState: { errors },
    setValue,
    getValues,
  } = useFormContext();
  const [sameAsBirth, setSameAsBirth] = useState(false);

  const handleSameAsBirth = (checked: boolean) => {
    setSameAsBirth(checked);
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
      fields.forEach((f) => {
        setValue(`perm_${f}`, getValues(`birth_${f}`));
      });
    }
  };

  const e = (field: string) => errors[`perm_${field}`]?.message as string;
  const r = (field: string, options?: Record<string, unknown>) =>
    register(`perm_${field}`, options);

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Home size={16} />}
      sectionNumber={6}
      language={language}
    >
      {/* Same as birth address checkbox */}
      <div className="flex items-center gap-2 mb-5 p-3 bg-secondary rounded-lg">
        <input
          type="checkbox"
          id="sameAsBirth"
          checked={sameAsBirth}
          onChange={(e) => handleSameAsBirth(e.target.checked)}
          className="w-4 h-4 accent-primary"
        />
        <label htmlFor="sameAsBirth" className="text-sm font-600 text-primary cursor-pointer">
          {language === 'hi'
            ? 'जन्म के समय के पते के समान'
            : language === 'gu'
              ? 'જન્મ સ્થળ સરનામા સમાન'
              : 'Same as Address at Time of Birth'}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <FormField
          id="perm_houseNo"
          label="House Number"
          labelHi="मकान नंबर"
          labelGu="ઘર નંબર"
          voiceEn="Please enter your permanent house or flat number"
          voiceHi="कृपया अपना स्थायी मकान नंबर दर्ज करें"
          voiceGu="કૃપા કરીને તમારો કાયમી ઘર નંબર દાખલ કરો"
          language={language}
          required
          error={e('houseNo')}
        >
          <input
            id="perm_houseNo"
            type="text"
            placeholder="House/Flat No."
            className={`form-input ${e('houseNo') ? 'error' : ''}`}
            {...r('houseNo', { required: 'House number is required' })}
          />
        </FormField>
        <FormField
          id="perm_locality"
          label="Locality / Area"
          labelHi="इलाका / क्षेत्र"
          labelGu="વિસ્તાર / ક્ષેત્ર"
          voiceEn="Please enter your permanent locality"
          voiceHi="कृपया अपना स्थायी इलाका दर्ज करें"
          voiceGu="કૃપા કરીને તમારો કાયમી વિસ્તાર દાખલ કરો"
          language={language}
          required
          error={e('locality')}
        >
          <input
            id="perm_locality"
            type="text"
            placeholder="Locality / Area"
            className={`form-input ${e('locality') ? 'error' : ''}`}
            {...r('locality', { required: 'Locality is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="perm_wardNo"
          label="Ward Number"
          labelHi="वार्ड नंबर"
          labelGu="વોર્ડ નંબર"
          voiceEn="Please enter your ward number"
          voiceHi="कृपया अपना वार्ड नंबर दर्ज करें"
          voiceGu="કૃપા કરીને વોર્ડ નંબર દાખલ કરો"
          language={language}
          required
          error={e('wardNo')}
        >
          <input
            id="perm_wardNo"
            type="text"
            placeholder="Ward No."
            className={`form-input ${e('wardNo') ? 'error' : ''}`}
            {...r('wardNo', { required: 'Ward number is required' })}
          />
        </FormField>
        <FormField
          id="perm_town"
          label="Town / Village"
          labelHi="शहर / गांव"
          labelGu="શહેર / ગામ"
          voiceEn="Please enter your permanent town or village"
          voiceHi="कृपया अपना स्थायी शहर या गांव दर्ज करें"
          voiceGu="કૃપા કરીને તમારું કાયમી શહેર અથવા ગામ દાખલ કરો"
          language={language}
          required
          error={e('town')}
        >
          <input
            id="perm_town"
            type="text"
            placeholder="Town/Village"
            className={`form-input ${e('town') ? 'error' : ''}`}
            {...r('town', { required: 'Town/Village is required' })}
          />
        </FormField>
        <FormField
          id="perm_subDistrict"
          label="Sub District"
          labelHi="उप जिला"
          labelGu="પેટા જિલ્લો"
          voiceEn="Please enter your sub district"
          voiceHi="कृपया अपना उप जिला दर्ज करें"
          voiceGu="કૃપા કરીને પેટા જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('subDistrict')}
        >
          <input
            id="perm_subDistrict"
            type="text"
            placeholder="Sub District"
            className={`form-input ${e('subDistrict') ? 'error' : ''}`}
            {...r('subDistrict', { required: 'Sub district is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="perm_district"
          label="District"
          labelHi="जिला"
          labelGu="જિલ્લો"
          voiceEn="Please enter your district"
          voiceHi="कृपया अपना जिला दर्ज करें"
          voiceGu="કૃપા કરીને જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('district')}
        >
          <input
            id="perm_district"
            type="text"
            placeholder="District"
            defaultValue="Surat"
            className={`form-input ${e('district') ? 'error' : ''}`}
            {...r('district', { required: 'District is required' })}
          />
        </FormField>
        <FormField
          id="perm_state"
          label="State / UT"
          labelHi="राज्य"
          labelGu="રાજ્ય"
          voiceEn="Please select your state"
          voiceHi="कृपया अपना राज्य चुनें"
          voiceGu="કૃપા કરીને તમારું રાજ્ય પસંદ કરો"
          language={language}
          required
          error={e('state')}
        >
          <select
            id="perm_state"
            className={`form-input ${e('state') ? 'error' : ''}`}
            {...r('state', { required: 'State is required' })}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={`perm-state-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="perm_pinCode"
          label="PIN Code"
          labelHi="पिन कोड"
          labelGu="પિન કોડ"
          voiceEn="Please enter your 6-digit PIN code"
          voiceHi="कृपया 6 अंकों का पिन कोड दर्ज करें"
          voiceGu="કૃપા કરીને 6 આંકડાનો પિન કોડ દાખલ કરો"
          language={language}
          required
          error={e('pinCode')}
        >
          <input
            id="perm_pinCode"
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
