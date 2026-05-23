'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { MapPin } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Section 5: Address at Time of Birth',
  hi: 'खंड 5: जन्म के समय का पता',
  gu: 'વિભાગ 5: જન્મ સમયનું સરનામું',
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
  prefix?: string;
}

export default function BirthSection5BirthAddress({ language, prefix = 'birth' }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const e = (field: string) => errors[`${prefix}_${field}`]?.message as string;
  const r = (field: string, options?: Record<string, unknown>) =>
    register(`${prefix}_${field}`, options);

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<MapPin size={16} />}
      sectionNumber={5}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <FormField
          id={`${prefix}_houseNo`}
          label="House Number"
          labelHi="मकान नंबर"
          labelGu="ઘર નંબર"
          voiceEn="Please enter your house or flat number"
          voiceHi="कृपया अपना मकान या फ्लैट नंबर दर्ज करें"
          voiceGu="કૃપા કરીને તમારો ઘર અથવા ફ્લેટ નંબર દાખલ કરો"
          language={language}
          required
          error={e('houseNo')}
        >
          <input
            id={`${prefix}_houseNo`}
            type="text"
            placeholder="House/Flat No."
            className={`form-input ${e('houseNo') ? 'error' : ''}`}
            {...r('houseNo', { required: 'House number is required' })}
          />
        </FormField>
        <FormField
          id={`${prefix}_locality`}
          label="Locality / Area"
          labelHi="इलाका / क्षेत्र"
          labelGu="વિસ્તાર / ક્ષેત્ર"
          voiceEn="Please enter your locality or area name"
          voiceHi="कृपया अपना इलाका या क्षेत्र का नाम दर्ज करें"
          voiceGu="કૃપા કરીને તમારા વિસ્તારનું નામ દાખલ કરો"
          language={language}
          required
          error={e('locality')}
        >
          <input
            id={`${prefix}_locality`}
            type="text"
            placeholder="Locality / Area"
            className={`form-input ${e('locality') ? 'error' : ''}`}
            {...r('locality', { required: 'Locality is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id={`${prefix}_wardNo`}
          label="Ward Number"
          labelHi="वार्ड नंबर"
          labelGu="વોર્ડ નંબર"
          voiceEn="Please enter your ward number as assigned by BNP"
          voiceHi="कृपया BNP द्वारा नियुक्त वार्ड नंबर दर्ज करें"
          voiceGu="કૃપા કરીને BNP દ્વારા સોંપેલ વોર્ડ નંબર દાખલ કરો"
          language={language}
          required
          error={e('wardNo')}
        >
          <input
            id={`${prefix}_wardNo`}
            type="text"
            placeholder="Ward No."
            className={`form-input ${e('wardNo') ? 'error' : ''}`}
            {...r('wardNo', { required: 'Ward number is required' })}
          />
        </FormField>
        <FormField
          id={`${prefix}_town`}
          label="Town / Village"
          labelHi="शहर / गांव"
          labelGu="શહેર / ગામ"
          voiceEn="Please enter the name of your town or village"
          voiceHi="कृपया अपने शहर या गांव का नाम दर्ज करें"
          voiceGu="કૃપા કરીને તમારા શહેર અથવા ગામનું નામ દાખલ કરો"
          language={language}
          required
          error={e('town')}
        >
          <input
            id={`${prefix}_town`}
            type="text"
            placeholder="Town/Village"
            className={`form-input ${e('town') ? 'error' : ''}`}
            {...r('town', { required: 'Town/Village is required' })}
          />
        </FormField>
        <FormField
          id={`${prefix}_subDistrict`}
          label="Sub District"
          labelHi="उप जिला"
          labelGu="પેટા જિલ્લો"
          voiceEn="Please enter your sub district name"
          voiceHi="कृपया अपना उप जिला दर्ज करें"
          voiceGu="કૃપા કરીને તમારો પેટા જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('subDistrict')}
        >
          <input
            id={`${prefix}_subDistrict`}
            type="text"
            placeholder="Sub District"
            className={`form-input ${e('subDistrict') ? 'error' : ''}`}
            {...r('subDistrict', { required: 'Sub district is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id={`${prefix}_district`}
          label="District"
          labelHi="जिला"
          labelGu="જિલ્લો"
          voiceEn="Please enter your district name"
          voiceHi="कृपया अपना जिला दर्ज करें"
          voiceGu="કૃપા કરીને તમારો જિલ્લો દાખલ કરો"
          language={language}
          required
          error={e('district')}
        >
          <input
            id={`${prefix}_district`}
            type="text"
            placeholder="District"
            defaultValue="Surat"
            className={`form-input ${e('district') ? 'error' : ''}`}
            {...r('district', { required: 'District is required' })}
          />
        </FormField>
        <FormField
          id={`${prefix}_state`}
          label="State / UT"
          labelHi="राज्य / केंद्र शासित प्रदेश"
          labelGu="રાજ્ય / કેન્દ્ર શાસિત પ્રદેશ"
          voiceEn="Please select your state or union territory"
          voiceHi="कृपया अपना राज्य या केंद्र शासित प्रदेश चुनें"
          voiceGu="કૃપા કરીને તમારું રાજ્ય અથવા કેન્દ્ર શાસિત પ્રદેશ પસંદ કરો"
          language={language}
          required
          error={e('state')}
        >
          <select
            id={`${prefix}_state`}
            className={`form-input ${e('state') ? 'error' : ''}`}
            {...r('state', { required: 'State is required' })}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={`state-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id={`${prefix}_pinCode`}
          label="PIN Code"
          labelHi="पिन कोड"
          labelGu="પિન કોડ"
          voiceEn="Please enter your 6-digit PIN code"
          voiceHi="कृपया अपना 6 अंकों का पिन कोड दर्ज करें"
          voiceGu="કૃપા કરીને તમારો 6 આંકડાનો પિન કોડ દાખલ કરો"
          language={language}
          required
          error={e('pinCode')}
        >
          <input
            id={`${prefix}_pinCode`}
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
