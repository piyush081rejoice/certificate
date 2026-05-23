'use client';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { BarChart3 } from 'lucide-react';
import SectionCard from '@/components/ui/SectionCard';
import FormField from '@/components/ui/FormField';
import type { Language } from '@/components/ui/LanguageSwitcher';

const sectionTitles: Record<Language, string> = {
  en: 'Statistical Information (for Government Records)',
  hi: 'सांख्यिकीय जानकारी (सरकारी अभिलेखों के लिए)',
  gu: 'આંકડાકીય માહિતી (સરકારી રેકોર્ડ માટે)',
};

const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist', 'Parsi', 'Other'];
const occupations = [
  'Agriculture',
  'Business/Trade',
  'Service (Govt.)',
  'Service (Private)',
  'Professional',
  'Skilled Worker',
  'Unskilled Worker',
  'Homemaker',
  'Retired',
  'Other',
];

interface Props {
  language: Language;
}

export default function DeathStatisticalInfo({ language }: Props) {
  const { register } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<BarChart3 size={16} />}
      sectionNumber={10}
      language={language}
      collapsible
      defaultOpen
    >
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5 text-xs text-amber-800 font-500">
        {language === 'hi'
          ? 'यह जानकारी केवल सरकारी सांख्यिकीय रिकॉर्ड के लिए है।'
          : language === 'gu'
            ? 'આ માહિતી માત્ર સરકારી આંકડાકીય રેકોર્ડ માટે છે.'
            : 'This information is for government statistical records only and will not appear on the certificate.'}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        <FormField
          id="dstat_town"
          label="Town/Village of Residence"
          labelHi="निवास का शहर/गांव"
          labelGu="નિવાસ સ્થળ"
          voiceEn="Please enter the town or village of the deceased's residence"
          voiceHi="कृपया मृतक के निवास का शहर या गांव दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકના નિવાસ સ્થળ દાખલ કરો"
          language={language}
        >
          <input
            id="dstat_town"
            type="text"
            placeholder="Town/Village"
            className="form-input"
            {...register('dstat_town')}
          />
        </FormField>

        <FormField
          id="dstat_religion"
          label="Religion"
          labelHi="धर्म"
          labelGu="ધર્મ"
          voiceEn="Please select the religion of the deceased"
          voiceHi="कृपया मृतक का धर्म चुनें"
          voiceGu="કૃપા કરીને મૃતકનો ધર્મ પસંદ કરો"
          language={language}
        >
          <select id="dstat_religion" className="form-input" {...register('dstat_religion')}>
            <option value="">Select Religion</option>
            {religions.map((r) => (
              <option key={`drelig-${r}`} value={r}>
                {r}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="dstat_occupation"
          label="Occupation"
          labelHi="व्यवसाय"
          labelGu="વ્યવસાય"
          voiceEn="Please select the occupation of the deceased"
          voiceHi="कृपया मृतक का व्यवसाय चुनें"
          voiceGu="કૃપા કરીને મૃતકનો વ્યવસાય પસંદ કરો"
          language={language}
        >
          <select id="dstat_occupation" className="form-input" {...register('dstat_occupation')}>
            <option value="">Select Occupation</option>
            {occupations.map((o) => (
              <option key={`docc-${o}`} value={o}>
                {o}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="dstat_medicalAttention"
          label="Medical Attention Before Death"
          labelHi="मृत्यु से पहले चिकित्सा सहायता"
          labelGu="મૃત્યુ પૂર્વે તબીબી સહાય"
          voiceEn="Please select whether medical attention was received before death"
          voiceHi="कृपया बताएं कि मृत्यु से पहले चिकित्सा सहायता मिली थी या नहीं"
          voiceGu="કૃપા કરીને પસંદ કરો કે મૃત્યુ પૂર્વે તબીબી સહાય મળી હતી"
          language={language}
        >
          <select
            id="dstat_medicalAttention"
            className="form-input"
            {...register('dstat_medicalAttention')}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="unknown">Unknown</option>
          </select>
        </FormField>

        <FormField
          id="dstat_deathCertified"
          label="Was Death Medically Certified?"
          labelHi="क्या मृत्यु चिकित्सकीय रूप से प्रमाणित है?"
          labelGu="શું મૃત્યુ તબીબી રીતે પ્રમાણિત છે?"
          voiceEn="Please select whether the death was medically certified"
          voiceHi="कृपया बताएं कि मृत्यु चिकित्सकीय रूप से प्रमाणित है या नहीं"
          voiceGu="કૃપા કરીને પસંદ કરો કે મૃત્યુ તબીબી રીતે પ્રમાણિત છે"
          language={language}
        >
          <select
            id="dstat_deathCertified"
            className="form-input"
            {...register('dstat_deathCertified')}
          >
            <option value="">Select</option>
            <option value="yes">Yes — Certified by Doctor</option>
            <option value="no">No</option>
          </select>
        </FormField>

        <FormField
          id="dstat_causeOfDeath"
          label="Cause of Death"
          labelHi="मृत्यु का कारण"
          labelGu="મૃત્યુ કારણ"
          voiceEn="Please enter the cause of death as certified by the doctor"
          voiceHi="कृपया डॉक्टर द्वारा प्रमाणित मृत्यु का कारण दर्ज करें"
          voiceGu="કૃપા કરીને ડૉક્ટર દ્વારા પ્રમાણિત મૃત્યુ કારણ દાખલ કરો"
          language={language}
          helper="As stated in medical certificate"
        >
          <input
            id="dstat_causeOfDeath"
            type="text"
            placeholder="e.g. Cardiac Arrest, Natural Causes"
            className="form-input"
            {...register('dstat_causeOfDeath')}
          />
        </FormField>

        <FormField
          id="dstat_pregnancyRelated"
          label="Female Pregnancy Related Death?"
          labelHi="महिला गर्भावस्था संबंधित मृत्यु?"
          labelGu="સ્ત્રી ગર્ભાવસ્થા સંબંધિત મૃત્યુ?"
          voiceEn="Please select if this death is related to pregnancy"
          voiceHi="कृपया बताएं कि यह मृत्यु गर्भावस्था से संबंधित है"
          voiceGu="કૃપા કરીને પસંદ કરો કે આ મૃત્યુ ગર્ભાવસ્થા સંબંધિત છે"
          language={language}
        >
          <select
            id="dstat_pregnancyRelated"
            className="form-input"
            {...register('dstat_pregnancyRelated')}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="na">Not Applicable</option>
          </select>
        </FormField>

        <FormField
          id="dstat_smokingYears"
          label="Smoking Habit Duration (years)"
          labelHi="धूम्रपान की अवधि (वर्ष)"
          labelGu="ધૂમ્રપાન સમયગાળો (વર્ષ)"
          voiceEn="Please enter the number of years the deceased smoked"
          voiceHi="कृपया मृतक के धूम्रपान की अवधि वर्षों में दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકના ધૂમ્રપાન સમયગાળો વર્ષોમાં દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="dstat_smokingYears"
            type="number"
            min={0}
            max={80}
            placeholder="Years (0 if none)"
            className="form-input"
            {...register('dstat_smokingYears')}
          />
        </FormField>

        <FormField
          id="dstat_tobaccoYears"
          label="Tobacco Usage Duration (years)"
          labelHi="तंबाकू उपयोग की अवधि (वर्ष)"
          labelGu="તમાકુ ઉપયોગ સમયગાળો (વર્ષ)"
          voiceEn="Please enter the number of years the deceased used tobacco"
          voiceHi="कृपया मृतक के तंबाकू उपयोग की अवधि वर्षों में दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકના તમાકુ ઉપયોગ સમયગાળો વર્ષોમાં દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="dstat_tobaccoYears"
            type="number"
            min={0}
            max={80}
            placeholder="Years (0 if none)"
            className="form-input"
            {...register('dstat_tobaccoYears')}
          />
        </FormField>

        <FormField
          id="dstat_arecanutYears"
          label="Arecanut/Pan Masala Usage (years)"
          labelHi="सुपारी/पान मसाला उपयोग (वर्ष)"
          labelGu="સોપારી/પાન મસાલા ઉપયોગ (વર્ષ)"
          voiceEn="Please enter the number of years the deceased used arecanut or pan masala"
          voiceHi="कृपया मृतक के सुपारी या पान मसाला उपयोग की अवधि दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકના સોપારી/પાન મસાલા ઉપયોગ સમયગાળો દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="dstat_arecanutYears"
            type="number"
            min={0}
            max={80}
            placeholder="Years (0 if none)"
            className="form-input"
            {...register('dstat_arecanutYears')}
          />
        </FormField>

        <FormField
          id="dstat_alcoholYears"
          label="Alcohol Usage Duration (years)"
          labelHi="शराब उपयोग की अवधि (वर्ष)"
          labelGu="દારૂ ઉપયોગ સમયગાળો (વર્ષ)"
          voiceEn="Please enter the number of years the deceased consumed alcohol"
          voiceHi="कृपया मृतक के शराब उपयोग की अवधि वर्षों में दर्ज करें"
          voiceGu="કૃપા કરીને મૃતકના દારૂ ઉપયોગ સમયગાળો વર્ષોમાં દાખલ કરો"
          language={language}
          optional
        >
          <input
            id="dstat_alcoholYears"
            type="number"
            min={0}
            max={80}
            placeholder="Years (0 if none)"
            className="form-input"
            {...register('dstat_alcoholYears')}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
