'use client';

import React from 'react';
import type { BirthFormData } from '../BirthCertificateFormContent';
import {
  str,
  normGender,
  normPlaceType,
  formatBirthWeightKg,
  matchesDeliveryAttention,
  birthAddress,
  permAddress,
  placeAddress,
  informantAddress,
  type AddressValues,
} from './certificate-utils';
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
} from './field-components';
import './birth-certificate-form.css';
import './birth-certificate-pdf.css';

/** Official layout: Gujarati address rows, then English title + rows */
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
            label={<span className="bcf-lbl bcf-lbl-gu">રાજ્ય/કે.શા. દેશ:</span>}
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

function SecHead({ n, gu, en }: { n: string; gu: string; en?: string }) {
  return (
    <div className="bcf-sec-head">
      <span className="bcf-sec-head-num">{n}.</span>
      <span className="bcf-lbl-gu">{gu}</span>
      {en ? <span> / {en}</span> : null}
    </div>
  );
}

/* ── Page 1 ─────────────────────────────────────────────────── */

function Page1({
  data,
  refNo,
  todayStr,
}: {
  data: BirthFormData;
  refNo: string;
  todayStr: string;
}) {
  const gender = normGender(str(data, 'gender'));
  const placeType = normPlaceType(str(data, 'placeOfBirthType'));
  const place = placeAddress(data);

  return (
    <div className="bcf-page">
      <div className="bcf-p1-header">
        <div className="bcf-form-no">ફોર્મ નં. ૧</div>
        <div className="bcf-attach-note">આ ભાગ જન્મ રજિસ્ટર સાથે જોડવો.</div>
        <div className="bcf-mandatory-note">દરેક જન્મ નોંધ માટે ભરવું ફરજિયાત છે.</div>
      </div>

      <div className="bcf-title-block">
        <div className="bcf-title-main">જન્મ રિપોર્ટ / Birth Report</div>
        <div className="bcf-title-sub">
          <span>કાયદાકીય માહિતી / Legal information</span>
          <span className="bcf-form-no-inline">Form No.1</span>
        </div>
      </div>

      <div className="bcf-ref-row">
        <span>નોંધણી રેફરન્સ નં. / Registration Reference No.</span>
        <span className="bcf-ref-line">{refNo}</span>
      </div>

      <div className="bcf-banner">માહિતી આપનારે ભરવું / To be Filled by the Informant</div>

      <div className="bcf-section">
        <SecHead n="૧" gu="જન્મ તારીખ" en="Date of Birth" />
        <div className="bcf-sec-body">
          <div className="bcf-date-time-row">
            <DateDigi value={str(data, 'dateOfBirth')} />
            <span className="bcf-lbl">જન્મ સમય / Time of Birth :</span>
            <TimeDigi value={str(data, 'timeOfBirth')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૨" gu="જાતિ (✓ કરો)" en="Sex" />
        <div className="bcf-sec-body">
          <div className="bcf-chk-group">
            <Chk on={gender === 'male'} gu="પુરુષ" en="Male" />
            <Chk on={gender === 'female'} gu="સ્ત્રી" en="Female" />
            <Chk on={gender === 'transgender'} gu="અન્ય" en="Transgender Person" />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૩" gu="બાળકની વિગતો" />
        <div className="bcf-sec-sub">
          (જો નામ ન હોય તો ખાલી રાખો) / Child&apos;s Details (If not named, leave blank)
        </div>
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ, જો હોય તો / Name If any :</span>
          </div>
          <NameFields
            first={str(data, 'childFirstName')}
            middle={str(data, 'childMiddleName')}
            last={str(data, 'childLastName')}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) / Aadhaar No. (if available):</span>
            <Aadhaar value={str(data, 'childAadhaar')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૪" gu="પિતાની વિગતો" en="Father's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields
            first={str(data, 'fatherFirstName')}
            middle={str(data, 'fatherMiddleName')}
            last={str(data, 'fatherLastName')}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'fatherAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'fatherMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'fatherEmail')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૫" gu="માતાની વિગતો" en="Mother's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields
            first={str(data, 'motherFirstName')}
            middle={str(data, 'motherMiddleName')}
            last={str(data, 'motherLastName')}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'motherAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'motherMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'motherEmail')} />
          </div>
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૬" gu="બાળકના જન્મ સમયે માતા-પિતાનું સરનામું" />
        <div className="bcf-sec-body">
          <AddressSection
            addr={birthAddress(data)}
            enTitle="Address of Parents at the time of Birth of the Child:"
          />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૭" gu="માતા-પિતાનું કાયમી સરનામું" />
        <div className="bcf-sec-body">
          <AddressSection addr={permAddress(data)} enTitle="Permanent Address of Parents:" />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૮" gu="જન્મ સ્થળ" en="Place of birth" />
        <div className="bcf-sec-body">
          <p className="bcf-note bcf-lbl-gu">
            (દવાખાનું/સંસ્થા/ઘર કે જ્યાં જન્મનો બનાવ બન્યો હોય તેની સામે ✓ કરી, તેનું સરનામું નીચે
            લખો, જો બનાવ અન્ય સ્થળે બન્યો હોય તો અન્ય સામે ✓ કરી તે સ્થળનું નામ લખો.)
          </p>
          <p className="bcf-note-en">
            Place of birth (Tick the appropriate entry 1 or 2 or 3 below and give the name and
            address of the &quot;Hospital / Institution&quot; or the address of the
            &quot;House&quot; or &apos;Other place&quot; where the birth took place) :
          </p>
          <div className="bcf-row">
            <Chk on={placeType === 'hospital'} gu="૧. દવાખાનું/સંસ્થા" en="Hospital/Institution" />
            <FieldPair
              label="નામ / Name:"
              value={str(data, 'institutionName')}
              lineClass="bcf-line-md"
            />
          </div>
          <div className="bcf-chk-group">
            <Chk on={placeType === 'house'} gu="૨. ઘર" en="House" />
            <Chk on={placeType === 'other'} gu="૩. અન્ય" en="Other place" />
          </div>
          <AddressSection addr={place} enTitle="Address :" />
        </div>
      </div>

      <div className="bcf-section">
        <SecHead n="૯" gu="માહિતી આપનારની વિગતો" en="Informant's Details" />
        <div className="bcf-sec-body">
          <div className="bcf-row">
            <span className="bcf-lbl">(અ) નામ : Name</span>
          </div>
          <NameFields
            first={str(data, 'informantFirstName')}
            middle={str(data, 'informantMiddleName')}
            last={str(data, 'informantLastName')}
          />
          <div className="bcf-row">
            <span className="bcf-lbl">(બ) આધાર નં. (જો હોય તો) : Aadhaar No. (if available)</span>
            <Aadhaar value={str(data, 'informantAadhaar')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ક) મોબાઈલ નં. : Mobile No. :</span>
            <Mobile value={str(data, 'informantMobile')} />
          </div>
          <div className="bcf-row">
            <span className="bcf-lbl">(ડ) ઈ-મેઈલ : E-mail Id :</span>
            <EmailLine value={str(data, 'informantEmail')} />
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
          in 2023) for submission false information. Also, I give consent, under Aadhaar (Targeted
          Delivery of Financial and Other Subsidies, benefits and Services) Act, 2016, for
          authenticating identity by way of Aadhaar authentication.
        </p>
      </div>

      <div className="bcf-sign-row">
        <div>
          <span className="bcf-lbl">તારીખ/ Date :</span>
          <Line value={todayStr} className="bcf-line-md" />
        </div>
        <div>
          <div className="bcf-sign-box" />
          <div className="bcf-sign-lbl">
            માહિતી આપનારની સહી
            <br />
            અથવા ડાબા અંગૂઠાનું નિશાન
            <br />
            Signature or left thumb mark of the informant
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page 2 — official dual-column (GU | EN) + remarks ─────── */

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

function MotherResidenceFields({ data, lang }: { data: BirthFormData; lang: 'gu' | 'en' }) {
  const resType = str(data, 'stat_motherResidenceType').toLowerCase();
  if (lang === 'gu') {
    return (
      <>
        <p className="bcf-note">
          (માતા ખરેખર જ્યાં રહેતી હોય તે કાયમી સરનામું. આ સરનામું જન્મ સ્થળ કરતાં અલગ હોઈ શકે છે.)
        </p>
        <div className="bcf-chk-group">
          <Chk on={resType === 'town'} gu="શહેર" />
          <Chk on={resType === 'village'} gu="ગામ" />
        </div>
        <div className="bcf-row bcf-row-field">
          <FieldPair
            label="શહેર/ગામ:"
            value={str(data, 'stat_motherTown')}
            lineClass="bcf-line-md"
          />
          <FieldPair
            label="તાલુકો:"
            value={str(data, 'stat_motherSubDist')}
            lineClass="bcf-line-md"
          />
        </div>
        <div className="bcf-row bcf-row-field">
          <FieldPair
            label="જિલ્લો:"
            value={str(data, 'stat_motherDistrict')}
            lineClass="bcf-line-md"
          />
          <FieldPair
            label="રાજ્ય/કે.શા. દેશ:"
            value={str(data, 'stat_motherState')}
            lineClass="bcf-line-lg"
          />
          <FieldPair
            label="પીન કોડ :"
            value={str(data, 'stat_motherPin')}
            lineClass="bcf-line-sm"
          />
        </div>
      </>
    );
  }
  return (
    <>
      <p className="bcf-note">
        Town or Village of Residence of the mother (Place where the mother usually lives. This can
        be different from the place where the delivery occurred. Tick appropriate entry
        &apos;Town&apos; or &apos;Village&apos; and write the name):
      </p>
      <div className="bcf-chk-group">
        <ChkEn on={resType === 'town'} label="Town" />
        <ChkEn on={resType === 'village'} label="Village" />
      </div>
      <div className="bcf-row bcf-row-field">
        <FieldPair
          label="Town/Village:"
          value={str(data, 'stat_motherTown')}
          lineClass="bcf-line-md"
        />
        <FieldPair
          label="Sub-dis.:"
          value={str(data, 'stat_motherSubDist')}
          lineClass="bcf-line-sm"
        />
      </div>
      <div className="bcf-row bcf-row-field">
        <FieldPair
          label="District:"
          value={str(data, 'stat_motherDistrict')}
          lineClass="bcf-line-sm"
        />
        <FieldPair
          label="State/U.T.:"
          value={str(data, 'stat_motherState')}
          lineClass="bcf-line-md"
        />
        <FieldPair label="PIN:" value={str(data, 'stat_motherPin')} lineClass="bcf-line-sm" />
      </div>
    </>
  );
}

function Page2({ data }: { data: BirthFormData }) {
  const deliveryAttention =
    str(data, 'stat_attentionAtDelivery') || str(data, 'stat_deliveryAttention');
  const deliveryMethod = str(data, 'stat_deliveryMethod');
  const remarks = str(data, 'stat_remarks');

  return (
    <div className="bcf-page bcf-page-2">
      <div className="bcf-p1-header" style={{ marginBottom: 3 }}>
        <div className="bcf-row" style={{ justifyContent: 'space-between' }}>
          <span className="bcf-form-no">ફોર્મ નં. ૧</span>
          <span className="bcf-mandatory-note">દરેક જન્મ નોંધ માટે ભરવું ફરજિયાત છે.</span>
        </div>
      </div>
      <div className="bcf-title-block" style={{ marginBottom: 4 }}>
        <div className="bcf-title-main">જન્મ રિપોર્ટ / Birth Report</div>
        <div className="bcf-title-sub">
          <span>આંકડાકીય માહિતી / Statistical information</span>
          <span className="bcf-form-no-inline">Form No.1</span>
        </div>
      </div>

      <div className="bcf-p2-layout">
        <div className="bcf-remarks-col">
          <div className="bcf-remarks-title">Remarks / ટિપ્પણી</div>
          <div className="bcf-remarks-body">
            બહુવિધ (મીડિયા) બાળકનાં જન્મની બાબતમાં દરેક બાળક માટે અલગ ફોર્મ ભરવું અને ડાબી બાજુએ
            આપેલ રીમાર્કસ કોલમમાં જે તે બક્ષા પ્રમાણે, મીડિયા અથવા ત્રિપુટ જન્મ......... વગેરે
            ઉલ્લેખ કરવો.
            <div className="bcf-remarks-val bcf-fill-text">{remarks || ''}</div>
          </div>
          <div className="bcf-remarks-sign-note">
            (માહિતી ભરવાના કોલમ પૂર્ણ થયા બાદ ડાબી બાજુ સહી કરવી.)
          </div>
        </div>

        <div className="bcf-p2-columns">
          {/* Gujarati column */}
          <div className="bcf-p2-col bcf-p2-col-gu">
            <div className="bcf-p2-col-banner">માહિતી આપનારે ભરવું</div>

            <P2FieldGu n="૧૦" title="માતાનું ગામ/શહેર :">
              <MotherResidenceFields data={data} lang="gu" />
            </P2FieldGu>

            <P2FieldGu n="૧૧" title="ધર્મ માટે યોગ્ય વિકલ્પ પસંદ કરો.">
              <p className="bcf-note" style={{ fontSize: '5.5pt' }}>
                [&apos;હિંદુ&apos; / &apos;મુસ્લીમ&apos; / &apos;ખ્રિસ્તી&apos; / &apos;શીખ&apos; /
                &apos;બુદ્ધ&apos; / &apos;જૈન&apos; / &apos;અન્ય&apos; (ધર્મ નું નામ લખવું)]
              </p>
              <div className="bcf-row">
                <span className="bcf-lbl">(અ) પિતાનો ધર્મ :</span>
                <Line value={str(data, 'stat_fatherReligion')} className="bcf-line-md" />
              </div>
              <div className="bcf-row">
                <span className="bcf-lbl">(બ) માતાનો ધર્મ :</span>
                <Line value={str(data, 'stat_motherReligion')} className="bcf-line-md" />
              </div>
            </P2FieldGu>

            <div className="bcf-p2-pair-row">
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">૧૨ પિતાના શિક્ષણનું સ્તર :</div>
                <Line
                  value={str(data, 'stat_fatherEducation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">૧૩ માતાના શિક્ષણનું સ્તર :</div>
                <Line
                  value={str(data, 'stat_motherEducation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div className="bcf-p2-pair-row">
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">૧૪ પિતાનો ધંધો :</div>
                <Line
                  value={str(data, 'stat_fatherOccupation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">૧૫ માતાનો ધંધો :</div>
                <Line
                  value={str(data, 'stat_motherOccupation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <P2FieldGu n="૧૬" title="લગ્ન વખતે માતાની ઉમર (પૂરા વર્ષમાં) :">
              <p className="bcf-note">(જો એકથી વધુ લગ્ન હોય તો પ્રથમ લગ્ન વખતની ઉમર દર્શાવવી).</p>
              <Line value={str(data, 'stat_motherAgeAtMarriage')} className="bcf-line-sm" />
            </P2FieldGu>

            <P2FieldGu n="૧૭" title="આ બાળકના જન્મ વખતે માતાની ઉમર (પૂરા વર્ષમાં) :">
              <Line value={str(data, 'stat_motherAgeAtBirth')} className="bcf-line-sm" />
            </P2FieldGu>

            <P2FieldGu n="૧૮" title="આ બાળકના જન્મ સાથે જીવિત જન્મેલ બાળકોની કુલ સંખ્યા:">
              <p className="bcf-note">(અગાઉના લગ્ન સહિત જો હોય તો)</p>
              <Line value={str(data, 'stat_childrenBornAlive')} className="bcf-line-sm" />
            </P2FieldGu>

            <P2FieldGu n="૧૯" title="પ્રસૂતિ વખતે લીધેલ સારવારનો પ્રકાર (યોગ્ય જગ્યાએ ✓ કરો).">
              <div className="bcf-list-chk">
                <Chk
                  on={matchesDeliveryAttention(deliveryAttention, 'government')}
                  gu="(૧) સંસ્થાકીય-સરકારી"
                />
                <Chk
                  on={matchesDeliveryAttention(deliveryAttention, 'private')}
                  gu="(૨) સંસ્થાકીય-ખાનગી અથવા બિન સરકારી"
                />
                <Chk
                  on={matchesDeliveryAttention(deliveryAttention, 'doctor')}
                  gu="(૩) ડોકટર, નર્સ અથવા તાલીમી મીડવાઈફ"
                />
                <Chk
                  on={matchesDeliveryAttention(deliveryAttention, 'traditional')}
                  gu="(૪) દાયણ"
                />
                <Chk
                  on={matchesDeliveryAttention(deliveryAttention, 'relatives')}
                  gu="(૫) સંબંધી અથવા અન્ય"
                />
              </div>
            </P2FieldGu>

            <P2FieldGu n="૨૦" title="પ્રસૂતિનો પ્રકાર લાગુ પડતું હોય ત્યાં (✓ કરો):">
              <div className="bcf-chk-group">
                <Chk on={deliveryMethod.toLowerCase() === 'natural'} gu="૧. કુદરતી" />
                <Chk
                  on={
                    deliveryMethod.toLowerCase().includes('caesarean') ||
                    deliveryMethod.toLowerCase().includes('cesarean')
                  }
                  gu="૨. વાઢકાપથી"
                />
                <Chk
                  on={
                    deliveryMethod.toLowerCase().includes('forceps') ||
                    deliveryMethod.toLowerCase().includes('vacuum')
                  }
                  gu="૩. ચીમટો/વેક્યૂમ"
                />
              </div>
            </P2FieldGu>

            <P2FieldGu n="૨૧" title="બાળકનું વજન (કિ.ગ્રા.) (જો ઉપલબ્ધ હોય તો) :">
              <Line
                value={formatBirthWeightKg(str(data, 'stat_birthWeight'))}
                className="bcf-line-sm"
              />
            </P2FieldGu>

            <P2FieldGu n="૨૨" title="સગર્ભાવસ્થાનો સમયગાળો (અઠવાડીયામાં):">
              <Line
                value={str(data, 'stat_pregnancyWeeks') || str(data, 'stat_pregnancyDuration')}
                className="bcf-line-sm"
              />
            </P2FieldGu>
          </div>

          {/* English column */}
          <div className="bcf-p2-col bcf-p2-col-en">
            <div className="bcf-p2-col-banner">To be Filled by the Informant</div>

            <P2FieldEn n="10" title="Town or Village of Residence of the mother">
              <MotherResidenceFields data={data} lang="en" />
            </P2FieldEn>

            <P2FieldEn n="11" title="For Religion">
              <p className="bcf-note">
                [Enter appropriate religion &apos;Hindu&apos; or &apos;Muslim&apos; or
                &apos;Christian&apos; or &apos;Sikh&apos; or &apos;Buddhist&apos; or
                &apos;Jain&apos; or &apos;Other&apos; (Please specify)]
              </p>
              <div className="bcf-row">
                <span>(a) Religion of Father:</span>
                <Line value={str(data, 'stat_fatherReligion')} className="bcf-line-md" />
              </div>
              <div className="bcf-row">
                <span>(b) Religion of Mother:</span>
                <Line value={str(data, 'stat_motherReligion')} className="bcf-line-md" />
              </div>
            </P2FieldEn>

            <div className="bcf-p2-pair-row">
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">12 Father&apos;s level of education:</div>
                <Line
                  value={str(data, 'stat_fatherEducation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">13 Mother&apos;s level of education:</div>
                <Line
                  value={str(data, 'stat_motherEducation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            <div className="bcf-p2-pair-row">
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">14 Father&apos;s Occupation:</div>
                <Line
                  value={str(data, 'stat_fatherOccupation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="bcf-p2-pair-item">
                <div className="bcf-p2-field-num">15 Mother&apos;s Occupation:</div>
                <Line
                  value={str(data, 'stat_motherOccupation')}
                  className="bcf-line-fill"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <P2FieldEn
              n="16"
              title="Age of the mother (in completed years) at the time of marriage"
            >
              <p className="bcf-note">
                (if married more than once, age at first marriage is to be written)
              </p>
              <Line value={str(data, 'stat_motherAgeAtMarriage')} className="bcf-line-sm" />
            </P2FieldEn>

            <P2FieldEn
              n="17"
              title="Age of the mother at the time of this birth (in completed years)"
            >
              <Line value={str(data, 'stat_motherAgeAtBirth')} className="bcf-line-sm" />
            </P2FieldEn>

            <P2FieldEn
              n="18"
              title="Number of children born alive to the mother so far including this child"
            >
              <p className="bcf-note">
                (Number of children born alive to include also those earlier marriage(s), if any)
              </p>
              <Line value={str(data, 'stat_childrenBornAlive')} className="bcf-line-sm" />
            </P2FieldEn>

            <P2FieldEn
              n="19"
              title="Type of attention at delivery (✓ Tick the appropriate entry below):"
            >
              <div className="bcf-list-chk">
                <ChkEn
                  on={matchesDeliveryAttention(deliveryAttention, 'government')}
                  label="(1) Institutional-Government"
                />
                <ChkEn
                  on={matchesDeliveryAttention(deliveryAttention, 'private')}
                  label="(2) Institutional-Private or Non-Government"
                />
                <ChkEn
                  on={matchesDeliveryAttention(deliveryAttention, 'doctor')}
                  label="(3) Doctor, Nurse or Trained Midwife"
                />
                <ChkEn
                  on={matchesDeliveryAttention(deliveryAttention, 'traditional')}
                  label="(4) Traditional Birth Attendant"
                />
                <ChkEn
                  on={matchesDeliveryAttention(deliveryAttention, 'relatives')}
                  label="(5) Relatives or others"
                />
              </div>
            </P2FieldEn>

            <P2FieldEn n="20" title="Method of Delivery (✓ Tick the appropriate entry below):">
              <div className="bcf-chk-group">
                <ChkEn on={deliveryMethod.toLowerCase() === 'natural'} label="1. Natural" />
                <ChkEn
                  on={
                    deliveryMethod.toLowerCase().includes('caesarean') ||
                    deliveryMethod.toLowerCase().includes('cesarean')
                  }
                  label="2. Caesarean"
                />
                <ChkEn
                  on={
                    deliveryMethod.toLowerCase().includes('forceps') ||
                    deliveryMethod.toLowerCase().includes('vacuum')
                  }
                  label="3. Forceps/Vacuum"
                />
              </div>
            </P2FieldEn>

            <P2FieldEn n="21" title="Birth Weight (in kgs.) (if available):">
              <Line
                value={formatBirthWeightKg(str(data, 'stat_birthWeight'))}
                className="bcf-line-sm"
              />
            </P2FieldEn>

            <P2FieldEn n="22" title="Duration of pregnancy (in weeks):">
              <Line
                value={str(data, 'stat_pregnancyWeeks') || str(data, 'stat_pregnancyDuration')}
                className="bcf-line-sm"
              />
            </P2FieldEn>
          </div>
        </div>
      </div>

      <div className="bcf-p2-footer">
        (Columns to be filled are over. Now put signature at left.) / (માહિતી ભરવાના કોલમ પૂર્ણ થયા.
        હવે ડાબી બાજુ સહી કરવી.)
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

export default function BirthCertificateFormDocument({ data }: { data: BirthFormData }) {
  const refNo =
    str(data, 'registrationRefNo') ||
    `${new Date().getFullYear()}/${String(Math.floor(Date.now() % 100000)).padStart(6, '0')}`;
  const today = new Date();
  const todayStr = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;

  return (
    <div id="birth-certificate-doc" className="bcf-doc bcf-doc-wrap">
      <Page1 data={data} refNo={refNo} todayStr={todayStr} />
      <Page2 data={data} />
    </div>
  );
}
