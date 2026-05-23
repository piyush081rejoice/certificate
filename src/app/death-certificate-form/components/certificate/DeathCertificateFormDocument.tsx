'use client';

import React from 'react';
import type { DeathFormData } from '../DeathCertificateFormContent';
import {
  Line,
  FieldPair,
  Chk,
  ChkEn,
  DateDigi,
  TimeDigi,
  Aadhaar,
  Mobile,
  EmailLine,
  NameFields,
  needsAddressWrap,
} from '../../../birth-certificate-form/components/certificate/field-components';
import {
  str,
  pick,
  isYes,
  isNo,
  normGender,
  normPlaceType,
  normMedicalAttention,
  readAddress,
  splitSingleName,
  placeOfDeathAddress,
  informantAddress,
  type AddressValues,
} from './death-certificate-utils';
import './death-certificate-form.css';
import './death-certificate-pdf.css';

function SecHead({ n, gu, en }: { n: string; gu: string; en?: string }) {
  return (
    <div className="bcf-sec-head">
      <span className="bcf-sec-head-num">{n}.</span>
      <span className="bcf-lbl-gu">{gu}</span>
      {en ? <span> / {en}</span> : null}
    </div>
  );
}

function AddressSection({ addr, enTitle }: { addr: AddressValues; enTitle: string }) {
  const wrapHouse = needsAddressWrap(addr.houseNo);
  const wrapLocality = needsAddressWrap(addr.locality, 24);
  const wrapTown = needsAddressWrap(addr.town, 22);

  return (
    <>
      <div className="bcf-addr-gu-block">
        <div className="bcf-addr-line">
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">ઘર નં.</span>}
            value={addr.houseNo}
            lineClass="bcf-line-sm"
            multiline={wrapHouse}
          />
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">વિસ્તાર:</span>}
            value={addr.locality}
            lineClass="bcf-line-md"
            multiline={wrapLocality}
          />
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">વોર્ડ નં. (જો હોય)</span>}
            value={addr.wardNo}
            lineClass="bcf-line-sm"
          />
        </div>
        <div className="bcf-addr-line">
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">શહેર/ગામ:</span>}
            value={addr.town}
            lineClass="bcf-line-md"
            multiline={wrapTown}
          />
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">તાલુકો:</span>}
            value={addr.subDist}
            lineClass="bcf-line-md"
          />
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">જિલ્લો:</span>}
            value={addr.district}
            lineClass="bcf-line-md"
          />
        </div>
        <div className="bcf-addr-line">
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">રાજ્ય/કે.શા. પ્રદેશ:</span>}
            value={addr.state}
            lineClass="bcf-line-lg"
          />
          <FieldPair
            label={<span className="bcf-lbl bcf-lbl-gu">પીન કોડ :</span>}
            value={addr.pinCode}
            lineClass="bcf-line-sm"
          />
        </div>
      </div>
      <div className="bcf-addr-en-title">{enTitle}</div>
      <div className="bcf-addr-en-block">
        <div className="bcf-addr-line">
          <FieldPair label="House No." value={addr.houseNo} lineClass="bcf-line-sm" multiline={wrapHouse} />
          <FieldPair
            label="Locality:"
            value={addr.locality}
            lineClass="bcf-line-md"
            multiline={wrapLocality}
          />
          <FieldPair label="Ward No.:" value={addr.wardNo} lineClass="bcf-line-sm" />
        </div>
        <div className="bcf-addr-line">
          <FieldPair label="Town/Village:" value={addr.town} lineClass="bcf-line-md" multiline={wrapTown} />
          <FieldPair label="Sub-dist.:" value={addr.subDist} lineClass="bcf-line-md" />
          <FieldPair label="District:" value={addr.district} lineClass="bcf-line-md" />
        </div>
        <div className="bcf-addr-line">
          <FieldPair label="State or Union Territory:" value={addr.state} lineClass="bcf-line-lg" />
          <FieldPair label="PIN Code:" value={addr.pinCode} lineClass="bcf-line-sm" />
        </div>
      </div>
    </>
  );
}

function P2FieldGu({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bcf-p2-field">
      <div className="bcf-p2-field-num">
        {n} {title}
      </div>
      <div className="bcf-p2-field-body">{children}</div>
    </div>
  );
}

function P2FieldEn({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bcf-p2-field">
      <div className="bcf-p2-field-num">
        {n} {title}
      </div>
      <div className="bcf-p2-field-body">{children}</div>
    </div>
  );
}

function ResidenceFields({ data, lang }: { data: DeathFormData; lang: 'gu' | 'en' }) {
  const resType = str(data, 'dstat_residenceType').toLowerCase();
  const town = str(data, 'dstat_town') || pick(data, ['dperm_town', 'daddr_town']);
  const subDist = pick(data, [
    'dstat_subDistrict',
    'dstat_subDist',
    'dperm_subDistrict',
    'daddr_subDistrict',
  ]);
  const district = pick(data, ['dstat_district', 'dperm_district', 'daddr_district']);
  const state = pick(data, ['dstat_state', 'dperm_state', 'daddr_state']);
  const pin = pick(data, ['dstat_pinCode', 'dperm_pinCode', 'daddr_pinCode']);

  if (lang === 'gu') {
    return (
      <>
        <p className="bcf-note bcf-lbl-gu">
          (મરનાર ખરેખર જ્યાં રહેતા હોય તે કાયમી સરનામું. આ સરનામું મૃત્યુના સ્થળ કરતાં અલગ હોઈ શકે.
          ઘરનું સરનામું લખવું જરૂરી નથી.) ટીક કરો (✓)
        </p>
        <div className="bcf-chk-group">
          <Chk on={resType === 'town'} gu="શહેર" />
          <Chk on={resType === 'village'} gu="ગામ" />
        </div>
        <div className="bcf-row bcf-row-field">
          <FieldPair label="શહેર/ગામ:" value={town} lineClass="bcf-line-md" />
          <FieldPair label="તાલુકો:" value={subDist} lineClass="bcf-line-md" />
        </div>
        <div className="bcf-row bcf-row-field">
          <FieldPair label="જિલ્લો:" value={district} lineClass="bcf-line-md" />
          <FieldPair label="રાજ્ય/કે.શા. પ્રદેશ:" value={state} lineClass="bcf-line-lg" />
          <FieldPair label="પીન કોડ :" value={pin} lineClass="bcf-line-sm" />
        </div>
      </>
    );
  }

  return (
    <>
      <p className="bcf-note">
        Town or Village of Residence of Deceased (Place where the deceased usually lives. This can
        be different from the place where the death occurred. Tick appropriate entry
        &apos;Town&apos; or &apos;Village&apos; and write the name):
      </p>
      <div className="bcf-chk-group">
        <ChkEn on={resType === 'town'} label="Town" />
        <ChkEn on={resType === 'village'} label="Village" />
      </div>
      <div className="bcf-row bcf-row-field">
        <FieldPair label="Town/Village:" value={town} lineClass="bcf-line-md" />
        <FieldPair label="Sub-district:" value={subDist} lineClass="bcf-line-md" />
      </div>
      <div className="bcf-row bcf-row-field">
        <FieldPair label="District:" value={district} lineClass="bcf-line-md" />
        <FieldPair label="State or Union Territory:" value={state} lineClass="bcf-line-md" />
        <FieldPair label="PIN Code:" value={pin} lineClass="bcf-line-sm" />
      </div>
    </>
  );
}

function P2HabitRow({
  nGu,
  gu,
  nEn,
  en,
  value,
}: {
  nGu: string;
  gu: string;
  nEn: string;
  en: string;
  value?: string;
}) {
  return (
    <div className="bcf-death-p2-bilingual-row">
      <div className="bcf-death-p2-bi-cell">
        <div className="bcf-p2-field-num">
          {nGu} {gu}
        </div>
        <Line value={value} className="bcf-line-fill" style={{ width: '100%' }} />
      </div>
      <div className="bcf-death-p2-bi-cell">
        <div className="bcf-p2-field-num">
          {nEn} {en}
        </div>
        <Line value={value} className="bcf-line-fill" style={{ width: '100%' }} />
      </div>
    </div>
  );
}

/* ── Page 1 — Legal information (Form No. 2) ─────────────────── */

function Page1({
  data,
  refNo,
  todayStr,
}: {
  data: DeathFormData;
  refNo: string;
  todayStr: string;
}) {
  const gender = normGender(str(data, 'decGender'));
  const placeType = normPlaceType(str(data, 'placeOfDeathType'));
  const motherName = splitSingleName(str(data, 'decMotherName'));
  const fatherName = splitSingleName(str(data, 'decFatherName'));
  const spouseName = splitSingleName(str(data, 'spouseName'));
  const informantName = splitSingleName(str(data, 'dInfoName'));

  return (
    <div className="bcf-page bcf-page-death-p1">
      <div className="bcf-p1-header">
        <div className="bcf-form-no">ફોર્મ નં. ૨</div>
        <div className="bcf-attach-note">આ ભાગ મરણ રજિસ્ટર સાથે જોડવો.</div>
        <div className="bcf-mandatory-note">દરેક મરણ નોંધ માટે ભરવું ફરજિયાત છે.</div>
      </div>

      <div className="bcf-title-block">
        <div className="bcf-title-main">મરણ રિપોર્ટ / Death Report</div>
        <div className="bcf-title-sub">
          <span>કાયદાકીય માહિતી / Legal information</span>
          <span className="bcf-form-no-inline">Form No. 2</span>
        </div>
      </div>

      <div className="bcf-ref-row">
        <span>નોંધણી રેફરન્સ નં. / Registration Reference No.</span>
        <span className="bcf-ref-line">{refNo}</span>
      </div>

      <div className="bcf-banner">માહિતી આપનારે ભરવું / To be Filled by the Informant</div>

      <div className="bcf-section">
        <SecHead n="૧" gu="મરણ તારીખ" en="Date of Death" />
        <div className="bcf-sec-body">
          <div className="bcf-date-time-row">
            <DateDigi value={str(data, 'dateOfDeath')} />
            <span className="bcf-lbl">મરણ સમય / Time of Death :</span>
            <TimeDigi value={str(data, 'timeOfDeath')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૨" gu="મરનારની વિગતો" en="Details of Deceased" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ / Name :</span>
          </div>
          <NameFields
            first={str(data, 'decFirstName')}
            middle={str(data, 'decMiddleName')}
            last={str(data, 'decLastName')}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) / Aadhaar No. (if available):</span>
            <Aadhaar value={str(data, 'decAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">
              (ક) જન્મ તારીખ (જો હોય તો) / Date of Birth (if available) :
            </span>
            <DateDigi value={str(data, 'decDOB')} />
            <FieldPair
              label="(ડ) ઉમર / Age :"
              value={str(data, 'decAge')}
              lineClass="bcf-line-sm"
            />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૩" gu="મરનારની જાતિ (✓ કરો)" en="Sex" />
        <div className="bcf-sec-body">
          <div className="bcf-chk-group">
            <Chk on={gender === 'male'} gu="પુરુષ" en="Male" />
            <Chk on={gender === 'female'} gu="સ્ત્રી" en="Female" />
            <Chk on={gender === 'transgender'} gu="અન્ય" en="Transgender Person" />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૪" gu="માતાની વિગતો" en="Mother's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields first={motherName.first} middle={motherName.middle} last={motherName.last} />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'decMotherAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'decMotherMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'decMotherEmail')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૫" gu="પિતાની વિગતો" en="Father's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields first={fatherName.first} middle={fatherName.middle} last={fatherName.last} />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'decFatherAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'decFatherMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'decFatherEmail')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૬" gu="પતિ/પત્નીની વિગતો" en="Spouse's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields first={spouseName.first} middle={spouseName.middle} last={spouseName.last} />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'spouseAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">
              (ક) જન્મ તારીખ (જો હોય તો) / Date of Birth (if available) :
            </span>
            <DateDigi value={str(data, 'spouseDOB')} />
            <FieldPair
              label="(ડ) ઉમર / Age :"
              value={str(data, 'spouseAge')}
              lineClass="bcf-line-sm"
            />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ઇ) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'spouseMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ફ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'spouseEmail')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead
          n="૭"
          gu="મૃત્યુ સમયે મરનારનું સરનામું"
          en="Address of the deceased at the time of death"
        />
        <div className="bcf-sec-body">
          <AddressSection
            addr={readAddress(data, 'daddr')}
            enTitle="Address of the deceased at the time of death:"
          />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૮" gu="મરનારનું કાયમી રહેઠાણનું સરનામું" en="Permanent Address of the deceased" />
        <div className="bcf-sec-body">
          <AddressSection
            addr={readAddress(data, 'dperm')}
            enTitle="Permanent Address of of the deceased:"
          />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૯" gu="મરણનું સ્થળ" en="Place of Death" />
        <div className="bcf-sec-body">
          <p className="bcf-note bcf-lbl-gu">
            (દવાખાનું/સંસ્થા/ઘર કે જ્યાં મરણનો બનાવ બન્યો હોય તેની સામે ✓ કરી, તેનું સરનામું નીચે
            લખો, જો બનાવ અન્ય સ્થળે બન્યો હોય તો અન્ય સામે ✓ કરી તે સ્થળનું નામ લખો.)
          </p>
          <p className="bcf-note-en">
            Place of Death (Tick the appropriate entry 1 or 2 or 3 below and give the name and
            address of the &quot;Hospital / Institution&quot; or the address of the
            &quot;House&quot; or &apos;Other place&quot; where the death took place):
          </p>
          <div className="bcf-row">
            <Chk
              on={placeType === 'hospital'}
              gu="૧. દવાખાનું/સંસ્થા"
              en="Hospital / Institution"
            />
            <FieldPair
              label="નામ / Name:"
              value={str(data, 'deathInstitutionName')}
              lineClass="bcf-line-md"
            />
          </div>
          <div className="bcf-chk-group">
            <Chk on={placeType === 'house'} gu="૨. ઘર" en="House" />
            <Chk on={placeType === 'other'} gu="૩. અન્ય" en="Other place" />
          </div>
          <AddressSection addr={placeOfDeathAddress(data)} enTitle="Address :" />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૧૦" gu="માહિતી આપનારની વિગતો" en="Informant's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields
            first={informantName.first}
            middle={informantName.middle}
            last={informantName.last}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'dInfoAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'dInfoMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'dInfoEmail')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ઈ) સરનામું / Address:</span>
          </div>
          <AddressSection addr={informantAddress(data)} enTitle="Address :" />
        </div>
      </div>

      <div className="bcf-declare">
        <div className="bcf-declare-gu">
          <strong>એકરાર :</strong> મેં મારી જાણ અને માન્યતા મુજબ સાચી માહિતી પૂરી પાડી છે. હું ખોટી
          માહિતી રજૂ કરવા બદલ જન્મ અને મૃત્યુની નોંધણી અધિનિયમ, ૧૯૬૯ (૨૦૨૩માં સુધારેલ)ની કલમ-૨૩ હેઠળ
          દંડથી વાકેફ છું. ભવિષ્યમાં ઉદ્ભવનાર કાયદાકીય પ્રશ્નો માટે અમોની જવાબદારી રહેશે. આ ઉપરાંત
          હું આધાર પ્રમાણીકરણ દ્વારા ઓળખને પ્રમાણિત કરવા માટે આધાર (નાણાકીય અને અન્ય સબસીડી લાભો અને
          સેવાઓનું લક્ષ્યાંકિત વિતરણ) અધિનિયમ, ૨૦૧૬ હેઠળ સંમતિ આપું છું.
        </div>
        <div className="bcf-declare-en-title">DECLARATION:</div>
        <p style={{ margin: 0 }}>
          I have furnished true information to the best of my knowledge and belief. I am aware of
          the penalties under section 23 of the Registration of Births and Deaths Act, 1969 (amended
          in 2023) for submitting false information. Also, I give consent, under Aadhaar (Targeted
          Delivery of Financial and Other Subsidies, benefits and Services) Act, 2016, for
          authenticating identity by way of Aadhaar authentication.
        </p>
      </div>

      <div className="bcf-death-p1-footer-note">
        કોલમ ૧ થી ૨૧ બધા જ પૂર્ણ ભયા પછી, માહિતી આપનારે અહીં તારીખ લખી સહી કરવી.
      </div>

      <div className="bcf-sign-row">
        <div>
          <span className="bcf-lbl">તારીખ / Date :</span>
          <Line value={todayStr} className="bcf-line-md" />
        </div>
        <div>
          <div className="bcf-sign-box" />
          <div className="bcf-sign-lbl">
            માહિતી આપનારની સહી અથવા
            <br />
            ડાબા અંગૂઠાનું નિશાન
            <br />
            Signature or left thumb mark of the informant
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page 2 — Statistical information (GU | EN dual column) ─── */

function Page2({ data }: { data: DeathFormData }) {
  const medical = normMedicalAttention(str(data, 'dstat_medicalAttention'));
  const certified = str(data, 'dstat_deathCertified');
  const pregnancy = str(data, 'dstat_pregnancyRelated');
  const cause = str(data, 'dstat_causeOfDeath');

  return (
    <div className="bcf-page bcf-page-2 bcf-page-death">
      <div className="bcf-p1-header" style={{ marginBottom: 3 }}>
        <div className="bcf-row" style={{ justifyContent: 'space-between' }}>
          <span className="bcf-form-no">ફોર્મ નં. ૨</span>
          <span className="bcf-mandatory-note">દરેક મરણ નોંધ માટે ભરવું ફરજિયાત છે.</span>
        </div>
      </div>

      <div className="bcf-title-block" style={{ marginBottom: 6 }}>
        <div className="bcf-title-main">મરણ રિપોર્ટ / Death Report</div>
        <div className="bcf-title-sub">
          <span>આંકડાકીય માહિતી / Statistical information</span>
          <span className="bcf-form-no-inline">Form No.2</span>
        </div>
      </div>

      <div className="bcf-p2-layout bcf-p2-layout--death">
        <div className="bcf-death-p2-box">
        <div className="bcf-p2-columns">
          <div className="bcf-p2-col bcf-p2-col-gu">
            <div className="bcf-p2-col-banner">માહિતી આપનારે ભરવું</div>

            <P2FieldGu n="૧૧" title="મરનારનું રહેઠાણ :">
              <ResidenceFields data={data} lang="gu" />
            </P2FieldGu>

            <P2FieldGu n="૧૨" title="મરનારના ધર્મ માટે યોગ્ય વિકલ્પ પસંદ કરો.">
              <p className="bcf-note bcf-death-p2-note">
                [&apos;હિંદુ&apos; / &apos;મુસ્લીમ&apos; / &apos;ખ્રિસ્તી&apos; / &apos;શીખ&apos; /
                &apos;બુદ્ધ&apos; / &apos;જૈન&apos; / &apos;અન્ય&apos; (ધર્મ નું નામ લખવું)]
              </p>
              <Line
                value={str(data, 'dstat_religion')}
                className="bcf-line-fill"
                style={{ width: '100%' }}
              />
            </P2FieldGu>

            <P2FieldGu n="૧૩" title="મરનારનો ધંધો :">
              <Line
                value={str(data, 'dstat_occupation')}
                className="bcf-line-fill"
                style={{ width: '100%' }}
              />
            </P2FieldGu>

            <P2FieldGu n="૧૪" title="મરણ પહેલા કોઈ તબીબી સારવાર મળી હોય તો તેનો પ્રકાર (✓ કરો).">
              <div className="bcf-list-chk">
                <Chk on={medical === 'institutional'} gu="(૧) સંસ્થાકીય" />
                <Chk on={medical === 'other'} gu="(૨) અન્ય - સંસ્થાકીય સિવાયની" />
                <Chk on={medical === 'none'} gu="(૩) તબીબી સારવાર મળી નથી" />
              </div>
            </P2FieldGu>

            <P2FieldGu n="૧૫" title="મરણનું કારણ તબીબી રીતે પ્રમાણિત થયેલું છે ? (✓ કરો)">
              <div className="bcf-chk-group">
                <Chk on={isYes(certified)} gu="(૧) હા" />
                <Chk on={isNo(certified)} gu="(૨) ના" />
              </div>
            </P2FieldGu>

            <P2FieldGu
              n="૧૬"
              title="રોગનું નામ અથવા મરણનું ખરેખર કારણ (તબીબી રીતે પ્રમાણિત થયેલ હોય કે ના થયેલ હોય તે તમામ) :"
            >
              <Line value={cause} className="bcf-line-fill" style={{ width: '100%' }} multiline />
            </P2FieldGu>

            <P2FieldGu
              n="૧૭"
              title="જો સ્ત્રી મરણ હોય તો તેની સગર્ભાવસ્થામાં / પ્રસૂતિ દરમ્યાન અથવા પ્રસૂતિ બાદ ૬ અઠવાડિયામાં થયેલ છે ? (✓ કરો)"
            >
              <div className="bcf-chk-group">
                <Chk on={isYes(pregnancy)} gu="(૧) હા" />
                <Chk on={isNo(pregnancy)} gu="(૨) ના" />
              </div>
            </P2FieldGu>
          </div>

          <div className="bcf-p2-col bcf-p2-col-en">
            <div className="bcf-p2-col-banner">To be Filled by the Informant</div>

            <P2FieldEn n="11" title="Town or Village of Residence of Deceased">
              <ResidenceFields data={data} lang="en" />
            </P2FieldEn>

            <P2FieldEn n="12" title="For Religion">
              <p className="bcf-note bcf-death-p2-note">
                [Enter appropriate religion &apos;Hindu&apos; or &apos;Muslim&apos; or
                &apos;Christian&apos; or &apos;Sikh&apos; or &apos;Buddhist&apos; or
                &apos;Jain&apos; or &apos;Other&apos; (Please specify)]
              </p>
              <Line
                value={str(data, 'dstat_religion')}
                className="bcf-line-fill"
                style={{ width: '100%' }}
              />
            </P2FieldEn>

            <P2FieldEn n="13" title="Occupation of the Deceased :">
              <Line
                value={str(data, 'dstat_occupation')}
                className="bcf-line-fill"
                style={{ width: '100%' }}
              />
            </P2FieldEn>

            <P2FieldEn
              n="14"
              title="Type of Medical Attention received before death (✓ Tick the appropriate entry below)"
            >
              <div className="bcf-list-chk">
                <ChkEn on={medical === 'institutional'} label="(1) Institutional" />
                <ChkEn
                  on={medical === 'other'}
                  label="(2) Medical attention other than institution"
                />
                <ChkEn on={medical === 'none'} label="(3) No Medical attention" />
              </div>
            </P2FieldEn>

            <P2FieldEn
              n="15"
              title="Was the cause of death medically certified? (✓ Tick the appropriate entry below)"
            >
              <div className="bcf-chk-group">
                <ChkEn on={isYes(certified)} label="(1) Yes" />
                <ChkEn on={isNo(certified)} label="(2) No" />
              </div>
            </P2FieldEn>

            <P2FieldEn
              n="16"
              title="Name of Disease or Actual Cause of Death (For all deaths irrespective of whether medically certified or not):"
            >
              <Line value={cause} className="bcf-line-fill" style={{ width: '100%' }} multiline />
            </P2FieldEn>

            <P2FieldEn
              n="17"
              title="In case this is a female death, did the death occur while pregnant, at the time of delivery or within 6 weeks after the end of pregnancy (✓ Tick the appropriate entry below)"
            >
              <div className="bcf-chk-group">
                <ChkEn on={isYes(pregnancy)} label="(1) Yes" />
                <ChkEn on={isNo(pregnancy)} label="(2) No" />
              </div>
            </P2FieldEn>
          </div>
        </div>

        <div className="bcf-death-p2-habits">
        <P2HabitRow
          nGu="૧૮"
          gu="મૃતકને ધૂમ્રપાન કરવાની ટેવ હોય તો કેટલા વર્ષથી ? :"
          nEn="18"
          en="If used to habitually smoke — for how many years? :"
          value={str(data, 'dstat_smokingYears')}
        />
        <P2HabitRow
          nGu="૧૯"
          gu="જો કોઈપણ રીતે તમાકુ લેવાની ટેવ હોય તો કેટલા વર્ષથી ? :"
          nEn="19"
          en="If used to habitually chew tobacco in any form — for how many years? :"
          value={str(data, 'dstat_tobaccoYears')}
        />
        <P2HabitRow
          nGu="૨૦"
          gu="સોપારી ખાવાની ટેવ હોય તો (પાન મસાલા સહિત) કેટલા વર્ષથી ? :"
          nEn="20"
          en="If used to habitually chew arecanut in any form (including pan masala) — for how many years? :"
          value={str(data, 'dstat_arecanutYears')}
        />
        <P2HabitRow
          nGu="૨૧"
          gu="દારૂ પીવાની ટેવ હોય તો કેટલા વર્ષથી ? :"
          nEn="21"
          en="If used to habitually drink alcohol — for how many years? :"
          value={str(data, 'dstat_alcoholYears')}
        />
        </div>
        </div>
      </div>

      <div className="bcf-p2-footer">
        (Columns to be filled are over. Now put signature at left.) / (માહિતી ભરવાના કોલમ પૂર્ણ થયા
        બાદ ડાબી બાજુ સહી કરવી.)
      </div>
      <div className="bcf-p2-sign bcf-sign-row">
        <div>
          <div className="bcf-sign-box" />
          <div className="bcf-sign-lbl">Informant Signature / માહિતી આપનારની સહી</div>
        </div>
      </div>
    </div>
  );
}

export default function DeathCertificateFormDocument({ data }: { data: DeathFormData }) {
  const refNo =
    str(data, 'registrationRefNo') ||
    `${new Date().getFullYear()}/${String(Math.floor(Date.now() % 100000)).padStart(6, '0')}`;
  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

  return (
    <div id="death-certificate-doc" className="bcf-doc bcf-doc-wrap">
      <Page1 data={data} refNo={refNo} todayStr={todayStr} />
      <Page2 data={data} />
    </div>
  );
}
