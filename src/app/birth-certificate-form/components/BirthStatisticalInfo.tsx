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
const educationLevels = [
  'Illiterate',
  'Primary (1-5)',
  'Middle (6-8)',
  'Secondary (9-10)',
  'Higher Secondary (11-12)',
  'Graduate',
  'Post Graduate',
  'Doctorate',
];
const occupations = [
  'Agriculture',
  'Business/Trade',
  'Service (Govt.)',
  'Service (Private)',
  'Professional',
  'Skilled Worker',
  'Unskilled Worker',
  'Homemaker',
  'Student',
  'Other',
];
const attentionTypes = [
  'Government Institution',
  'Private Institution',
  'Doctor/Nurse',
  'Traditional Birth Attendant',
  'Relative/Others',
];
const deliveryMethods = ['Natural', 'Caesarean', 'Forceps/Vacuum'];

interface Props {
  language: Language;
}

export default function BirthStatisticalInfo({ language }: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <SectionCard
      title={sectionTitles[language]}
      icon={<BarChart3 size={16} />}
      sectionNumber={9}
      language={language}
      collapsible
      defaultOpen
    >
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-5 text-xs text-blue-900 font-500">
        {language === 'hi'
          ? 'यह जानकारी प्रमाण पत्र के पृष्ठ 2 (आंकड़ाकीय) पर दिखाई देगी।'
          : language === 'gu'
            ? 'આ માહિતી પ્રમાણપત્રના પાના 2 (આંકડાકીય) પર દેખાશે.'
            : 'This information appears on page 2 (Statistical section) of the downloaded certificate.'}
      </div>

      <div className="mb-5">
        <FormField
          id="stat_motherResidenceType"
          label="Mother's Residence Type"
          labelHi="माता के निवास का प्रकार"
          labelGu="માતાના નિવાસનો પ્રકાર"
          voiceEn="Select town or village for mother's usual residence"
          voiceHi="माता के निवास के लिए शहर या गांव चुनें"
          voiceGu="માતાના નિવાસ માટે શહેર અથવા ગામ પસંદ કરો"
          language={language}
        >
          <div className="flex flex-wrap gap-4 mt-1">
            {[
              { value: 'Town', en: 'Town', hi: 'शहर', gu: 'શહેર' },
              { value: 'Village', en: 'Village', hi: 'गांव', gu: 'ગામ' },
            ].map((opt) => (
              <label key={`res-${opt.value}`} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value={opt.value}
                  {...register('stat_motherResidenceType')}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        <FormField
          id="motherTown"
          label="Town/Village of Mother's Residence"
          labelHi="माता के निवास का शहर/गांव"
          labelGu="માતાના નિવાસ સ્થળ"
          voiceEn="Please enter the town or village of the mother's residence"
          voiceHi="कृपया माता के निवास का शहर या गांव दर्ज करें"
          voiceGu="કૃપા કરીને માતાના નિવાસ સ્થળ નું નામ દાખલ કરો"
          language={language}
        >
          <input
            id="motherTown"
            type="text"
            placeholder="Town/Village"
            className="form-input"
            {...register('stat_motherTown')}
          />
        </FormField>

        <FormField
          id="motherSubDist"
          label="Sub District (Taluka)"
          labelHi="उप जिला (तालुका)"
          labelGu="તાલુકો"
          language={language}
        >
          <input
            id="motherSubDist"
            type="text"
            placeholder="Sub District"
            className="form-input"
            {...register('stat_motherSubDist')}
          />
        </FormField>

        <FormField
          id="motherDistrict"
          label="District"
          labelHi="जिला"
          labelGu="જિલ્લો"
          language={language}
        >
          <input
            id="motherDistrict"
            type="text"
            placeholder="District"
            defaultValue="Surat"
            className="form-input"
            {...register('stat_motherDistrict')}
          />
        </FormField>

        <FormField
          id="motherState"
          label="State / UT"
          labelHi="राज्य"
          labelGu="રાજ્ય"
          language={language}
        >
          <input
            id="motherState"
            type="text"
            placeholder="State"
            defaultValue="Gujarat"
            className="form-input"
            {...register('stat_motherState')}
          />
        </FormField>

        <FormField
          id="motherPin"
          label="PIN Code"
          labelHi="पिन कोड"
          labelGu="પિન કોડ"
          language={language}
        >
          <input
            id="motherPin"
            type="text"
            placeholder="395XXX"
            maxLength={6}
            className="form-input"
            {...register('stat_motherPin')}
          />
        </FormField>

        <FormField
          id="fatherReligion"
          label="Religion of Father"
          labelHi="पिता का धर्म"
          labelGu="પિતાનો ધર્મ"
          voiceEn="Please select the religion of the father"
          voiceHi="कृपया पिता का धर्म चुनें"
          voiceGu="કૃપા કરીને પિતાનો ધર્મ પસંદ કરો"
          language={language}
        >
          <select id="fatherReligion" className="form-input" {...register('stat_fatherReligion')}>
            <option value="">Select Religion</option>
            {religions.map((r) => (
              <option key={`frelig-${r}`} value={r}>
                {r}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="motherReligion"
          label="Religion of Mother"
          labelHi="माता का धर्म"
          labelGu="માતાનો ધર્મ"
          voiceEn="Please select the religion of the mother"
          voiceHi="कृपया माता का धर्म चुनें"
          voiceGu="કૃપા કરીને માતાનો ધર્મ પસંદ કરો"
          language={language}
        >
          <select id="motherReligion" className="form-input" {...register('stat_motherReligion')}>
            <option value="">Select Religion</option>
            {religions.map((r) => (
              <option key={`mrelig-${r}`} value={r}>
                {r}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="fatherEducation"
          label="Father Education Level"
          labelHi="पिता की शिक्षा"
          labelGu="પિતાનું શિક્ષણ"
          voiceEn="Please select the father's education level"
          voiceHi="कृपया पिता की शिक्षा का स्तर चुनें"
          voiceGu="કૃપા કરીને પિતાના શિક્ષણ સ્તર પસંદ કરો"
          language={language}
        >
          <select id="fatherEducation" className="form-input" {...register('stat_fatherEducation')}>
            <option value="">Select Level</option>
            {educationLevels.map((e) => (
              <option key={`fedu-${e}`} value={e}>
                {e}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="motherEducation"
          label="Mother Education Level"
          labelHi="माता की शिक्षा"
          labelGu="માતાનું શિક્ષણ"
          voiceEn="Please select the mother's education level"
          voiceHi="कृपया माता की शिक्षा का स्तर चुनें"
          voiceGu="કૃપા કરીને માતાના શિક્ષણ સ્તર પસંદ કરો"
          language={language}
        >
          <select id="motherEducation" className="form-input" {...register('stat_motherEducation')}>
            <option value="">Select Level</option>
            {educationLevels.map((e) => (
              <option key={`medu-${e}`} value={e}>
                {e}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="fatherOccupation"
          label="Father Occupation"
          labelHi="पिता का व्यवसाय"
          labelGu="પિતાનો વ્યવસાય"
          voiceEn="Please select the father's occupation"
          voiceHi="कृपया पिता का व्यवसाय चुनें"
          voiceGu="કૃપા કરીને પિતાનો વ્યવસાય પસંદ કરો"
          language={language}
        >
          <select
            id="fatherOccupation"
            className="form-input"
            {...register('stat_fatherOccupation')}
          >
            <option value="">Select Occupation</option>
            {occupations.map((o) => (
              <option key={`focc-${o}`} value={o}>
                {o}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="motherOccupation"
          label="Mother Occupation"
          labelHi="माता का व्यवसाय"
          labelGu="માતાનો વ્યવસાય"
          voiceEn="Please select the mother's occupation"
          voiceHi="कृपया माता का व्यवसाय चुनें"
          voiceGu="કૃપા કરીને માતાનો વ્યવસાય પસંદ કરો"
          language={language}
        >
          <select
            id="motherOccupation"
            className="form-input"
            {...register('stat_motherOccupation')}
          >
            <option value="">Select Occupation</option>
            {occupations.map((o) => (
              <option key={`mocc-${o}`} value={o}>
                {o}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="motherAgeAtMarriage"
          label="Age of Mother at Marriage"
          labelHi="विवाह के समय माता की आयु"
          labelGu="લગ્ન સમયે માતાની ઉંમર"
          voiceEn="Please enter the mother's age at the time of marriage"
          voiceHi="कृपया विवाह के समय माता की आयु दर्ज करें"
          voiceGu="કૃપા કરીને લગ્ન સમયે માતાની ઉંમર દાખલ કરો"
          language={language}
        >
          <input
            id="motherAgeAtMarriage"
            type="number"
            min={15}
            max={60}
            placeholder="Age in years"
            className="form-input"
            {...register('stat_motherAgeAtMarriage', {
              min: { value: 15, message: 'Minimum age is 15' },
              max: { value: 60, message: 'Maximum age is 60' },
            })}
          />
        </FormField>

        <FormField
          id="motherAgeAtBirth"
          label="Age of Mother at Child Birth"
          labelHi="प्रसव के समय माता की आयु"
          labelGu="બાળ જન્મ સમયે માતાની ઉંમર"
          voiceEn="Please enter the mother's age at the time of this child's birth"
          voiceHi="कृपया इस बच्चे के जन्म के समय माता की आयु दर्ज करें"
          voiceGu="કૃપા કરીને આ બાળ જન્મ સમયે માતાની ઉંમર દાખલ કરો"
          language={language}
        >
          <input
            id="motherAgeAtBirth"
            type="number"
            min={15}
            max={55}
            placeholder="Age in years"
            className="form-input"
            {...register('stat_motherAgeAtBirth')}
          />
        </FormField>

        <FormField
          id="childrenBornAlive"
          label="Number of Children Born Alive"
          labelHi="जीवित जन्मे बच्चों की संख्या"
          labelGu="જીવિત જન્મેલ બાળકોની સંખ્યા"
          voiceEn="Please enter the total number of children born alive including this child"
          voiceHi="कृपया इस बच्चे सहित जीवित जन्मे बच्चों की कुल संख्या दर्ज करें"
          voiceGu="કૃપા કરીને આ બાળ સહિત જીવિત જન્મેલ બાળકોની કુલ સંખ્યા દાખલ કરો"
          language={language}
        >
          <input
            id="childrenBornAlive"
            type="number"
            min={1}
            max={20}
            placeholder="Count"
            className="form-input"
            {...register('stat_childrenBornAlive')}
          />
        </FormField>

        <FormField
          id="attentionAtDelivery"
          label="Type of Attention at Delivery"
          labelHi="प्रसव के समय देखभाल का प्रकार"
          labelGu="પ્રસૂતિ સમયે ધ્યાનનો પ્રકાર"
          voiceEn="Please select the type of medical attention provided at delivery"
          voiceHi="कृपया प्रसव के समय दी गई चिकित्सा देखभाल का प्रकार चुनें"
          voiceGu="કૃપા કરીને પ્રસૂતિ સમયે આપવામાં આવેલ તબીબી ધ્યાનનો પ્રકાર પસંદ કરો"
          language={language}
        >
          <select
            id="attentionAtDelivery"
            className="form-input"
            {...register('stat_attentionAtDelivery')}
          >
            <option value="">Select Type</option>
            {attentionTypes.map((a) => (
              <option key={`attn-${a}`} value={a}>
                {a}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="deliveryMethod"
          label="Method of Delivery"
          labelHi="प्रसव की विधि"
          labelGu="પ્રસૂતિ પદ્ધતિ"
          voiceEn="Please select the method of delivery"
          voiceHi="कृपया प्रसव की विधि चुनें"
          voiceGu="કૃપા કરીને પ્રસૂતિ પદ્ધતિ પસંદ કરો"
          language={language}
        >
          <select id="deliveryMethod" className="form-input" {...register('stat_deliveryMethod')}>
            <option value="">Select Method</option>
            {deliveryMethods.map((d) => (
              <option key={`deliv-${d}`} value={d}>
                {d}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="birthWeight"
          label="Birth Weight (grams or kg)"
          labelHi="जन्म का वजन"
          labelGu="જન્મ વજન"
          voiceEn="Please enter birth weight in grams (e.g. 3200) or kg (e.g. 3.2)"
          voiceHi="कृपया जन्म वजन ग्राम या किलो में दर्ज करें"
          voiceGu="કૃપા કરીને જન્મ વજન ગ્રામ અથવા કિલોમાં દાખલ કરો"
          language={language}
        >
          <input
            id="birthWeight"
            type="text"
            placeholder="e.g. 3200 or 3.2"
            className="form-input"
            {...register('stat_birthWeight')}
          />
        </FormField>

        <FormField
          id="pregnancyWeeks"
          label="Pregnancy Duration (weeks)"
          labelHi="गर्भावस्था की अवधि (सप्ताह)"
          labelGu="ગર્ભાવસ્થા અવધિ (અઠવાડિયા)"
          voiceEn="Please enter the duration of pregnancy in weeks"
          voiceHi="कृपया गर्भावस्था की अवधि सप्ताह में दर्ज करें"
          voiceGu="કૃપા કરીને ગર્ભાવસ્થા અવધિ અઠવાડિયામાં દાખલ કરો"
          language={language}
        >
          <input
            id="pregnancyWeeks"
            type="number"
            min={20}
            max={45}
            placeholder="e.g. 38"
            className="form-input"
            {...register('stat_pregnancyWeeks')}
          />
        </FormField>

        <FormField
          id="stat_remarks"
          label="Remarks (Twin/Triple birth etc.)"
          labelHi="टिप्पणी"
          labelGu="ટિપ્પણી (બહુવિધ જન્મ)"
          voiceEn="Enter twin or triple birth remarks if applicable"
          voiceHi="यदि लागू हो तो टिप्पणी दर्ज करें"
          voiceGu="જરૂર હોય તો ટ્વિન/ટ્રિપલ બર્થ ટિપ્પણી"
          language={language}
          optional
        >
          <input
            id="stat_remarks"
            type="text"
            placeholder="e.g. Twin birth"
            className="form-input"
            {...register('stat_remarks')}
          />
        </FormField>
      </div>
    </SectionCard>
  );
}
