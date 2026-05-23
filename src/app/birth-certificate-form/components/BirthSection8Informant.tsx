'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Info } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';
import { mobileInputProps, mobileNumberRules } from '@/lib/validation/mobileNumber';

const sectionTitles: Record<Language, string> = {
  en: 'Section 8: Informant Details',
  hi: 'खंड 8: सूचक का विवरण',
  gu: 'વિભાગ 8: સૂચકની વિગતો',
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

export default function BirthSection8Informant({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  const e = (field: string) => errors[`informant_${field}`]?.message as string;
  const r = (field: string, options?: Record<string, unknown>) =>
    register(`informant_${field}`, options);

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<Info size={16} />}
      sectionNumber={8}
      language={language}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="informantFirstName"
          label="Informant First Name"
          labelHi="सूचक का पहला नाम"
          labelGu="સૂચકનું પ્રથમ નામ"
          voiceEn="Please enter the informant's first name"
          voiceHi="कृपया सूचक का पहला नाम दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું પ્રથમ નામ દાખલ કરો"
          language={language}
          required
          error={errors.informantFirstName?.message as string}
        >
          <input
            id="informantFirstName"
            type="text"
            placeholder="First Name"
            className={`form-input ${errors.informantFirstName ? 'error' : ''}`}
            {...register('informantFirstName', { required: 'Informant first name is required' })}
          />
        </FormField>
        <FormField
          id="informantMiddleName"
          label="Informant Middle Name"
          labelHi="सूचक का मध्य नाम"
          labelGu="સૂચકનું મધ્ય નામ"
          voiceEn="Please enter the informant's middle name"
          voiceHi="कृपया सूचक का मध्य नाम दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું મધ્ય નામ દાખલ કરો"
          language={language}
        >
          <input
            id="informantMiddleName"
            type="text"
            placeholder="Middle Name"
            className="form-input"
            {...register('informantMiddleName')}
          />
        </FormField>
        <FormField
          id="informantLastName"
          label="Informant Last Name"
          labelHi="सूचक का अंतिम नाम"
          labelGu="સૂચકનું છેલ્લું નામ"
          voiceEn="Please enter the informant's last name"
          voiceHi="कृपया सूचक का अंतिम नाम दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું છેલ્લું નામ દાખલ કરો"
          language={language}
          required
          error={errors.informantLastName?.message as string}
        >
          <input
            id="informantLastName"
            type="text"
            placeholder="Last Name"
            className={`form-input ${errors.informantLastName ? 'error' : ''}`}
            {...register('informantLastName', { required: 'Informant last name is required' })}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="informantAadhaar"
          label="Informant Aadhaar"
          labelHi="सूचक का आधार"
          labelGu="સૂચકનો આધાર"
          voiceEn="Please enter the informant's Aadhaar number"
          voiceHi="कृपया सूचक का आधार नंबर दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનો આધાર નંબર દાખલ કરો"
          language={language}
          required
          error={errors.informantAadhaar?.message as string}
        >
          <input
            id="informantAadhaar"
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            className={`form-input ${errors.informantAadhaar ? 'error' : ''}`}
            {...register('informantAadhaar', {
              required: 'Informant Aadhaar is required',
              pattern: { value: /^[0-9\s]{12,14}$/, message: 'Enter valid Aadhaar' },
            })}
          />
        </FormField>
        <FormField
          id="informantMobile"
          label="Informant Mobile"
          labelHi="सूचक का मोबाइल"
          labelGu="સૂચકનો મોબાઇલ"
          voiceEn="Please enter the informant's mobile number"
          voiceHi="कृपया सूचक का मोबाइल नंबर दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનો મોબાઇલ નંબર દાખલ કરો"
          language={language}
          required
          error={errors.informantMobile?.message as string}
        >
          <input
            id="informantMobile"
            placeholder="10-digit mobile number"
            className={`form-input ${errors.informantMobile ? 'error' : ''}`}
            {...mobileInputProps}
            {...register('informantMobile', mobileNumberRules({ required: 'Mobile is required' }))}
          />
        </FormField>
        <FormField
          id="informantEmail"
          label="Informant Email"
          labelHi="सूचक का ईमेल"
          labelGu="સૂચકનું ઈ-મેઇલ"
          voiceEn="Please enter the informant's email address"
          voiceHi="कृपया सूचक का ईमेल दर्ज करें"
          voiceGu="કૃપા કરીને સૂચકનું ઈ-મેઇલ દાખલ કરો"
          language={language}
          optional
          error={errors.informantEmail?.message as string}
        >
          <input
            id="informantEmail"
            type="email"
            placeholder="email@example.com"
            className={`form-input ${errors.informantEmail ? 'error' : ''}`}
            {...register('informantEmail', {
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter valid email' },
            })}
          />
        </FormField>
      </div>

      <p className="text-xs text-muted-foreground font-500 mb-3">
        {language === 'gu'
          ? 'સરનામું (ફોર્મ ક્ષેત્ર 9) — PDF જેવી રીતે ભરો'
          : language === 'hi'
            ? 'पता (फॉर्म फ़ील्ड 9)'
            : 'Address (Form field 9) — matches certificate layout'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        <FormField
          id="informant_houseNo"
          label="House Number"
          labelHi="मकान नंबर"
          labelGu="ઘર નંબર"
          language={language}
          required
          error={e('houseNo')}
        >
          <input
            id="informant_houseNo"
            type="text"
            className={`form-input ${e('houseNo') ? 'error' : ''}`}
            {...r('houseNo', { required: 'House number is required' })}
          />
        </FormField>
        <FormField
          id="informant_locality"
          label="Locality"
          labelHi="इलाका"
          labelGu="વિસ્તાર"
          language={language}
          required
          error={e('locality')}
        >
          <input
            id="informant_locality"
            type="text"
            className={`form-input ${e('locality') ? 'error' : ''}`}
            {...r('locality', { required: 'Locality is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
        <FormField
          id="informant_wardNo"
          label="Ward Number"
          labelHi="वार्ड"
          labelGu="વોર્ડ"
          language={language}
          error={e('wardNo')}
        >
          <input id="informant_wardNo" type="text" className="form-input" {...r('wardNo')} />
        </FormField>
        <FormField
          id="informant_town"
          label="Town / Village"
          labelHi="शहर/गांव"
          labelGu="શહેર/ગામ"
          language={language}
          required
          error={e('town')}
        >
          <input
            id="informant_town"
            type="text"
            className={`form-input ${e('town') ? 'error' : ''}`}
            {...r('town', { required: 'Town/Village is required' })}
          />
        </FormField>
        <FormField
          id="informant_subDistrict"
          label="Sub District"
          labelHi="उप जिला"
          labelGu="તાલુકો"
          language={language}
          required
          error={e('subDistrict')}
        >
          <input
            id="informant_subDistrict"
            type="text"
            className={`form-input ${e('subDistrict') ? 'error' : ''}`}
            {...r('subDistrict', { required: 'Sub district is required' })}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <FormField
          id="informant_district"
          label="District"
          labelHi="जिला"
          labelGu="જિલ્લો"
          language={language}
          required
          error={e('district')}
        >
          <input
            id="informant_district"
            type="text"
            defaultValue="Surat"
            className={`form-input ${e('district') ? 'error' : ''}`}
            {...r('district', { required: 'District is required' })}
          />
        </FormField>
        <FormField
          id="informant_state"
          label="State / UT"
          labelHi="राज्य"
          labelGu="રાજ્ય"
          language={language}
          required
          error={e('state')}
        >
          <select
            id="informant_state"
            className={`form-input ${e('state') ? 'error' : ''}`}
            {...r('state', { required: 'State is required' })}
          >
            <option value="">Select State</option>
            {STATES.map((s) => (
              <option key={`inf-state-${s}`} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="informant_pinCode"
          label="PIN Code"
          labelHi="पिन कोड"
          labelGu="પિન કોડ"
          language={language}
          required
          error={e('pinCode')}
        >
          <input
            id="informant_pinCode"
            type="text"
            maxLength={6}
            className={`form-input ${e('pinCode') ? 'error' : ''}`}
            {...r('pinCode', {
              required: 'PIN code is required',
              pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid PIN' },
            })}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
