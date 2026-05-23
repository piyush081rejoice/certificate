import type { DeathFormData } from '../DeathCertificateFormContent';

export function str(data: DeathFormData, key: string): string {
  const value = data[key];
  return value != null && value !== false ? String(value) : '';
}

export function pick(data: DeathFormData, keys: string[]): string {
  for (const key of keys) {
    const value = str(data, key);
    if (value) return value;
  }
  return '';
}

export function isYes(value: string): boolean {
  const v = value.trim().toLowerCase();
  return v === 'yes' || v === 'y' || v === '1' || v === 'true';
}

export function isNo(value: string): boolean {
  const v = value.trim().toLowerCase();
  return v === 'no' || v === 'n' || v === '0' || v === 'false';
}

export function normGender(value?: string): 'male' | 'female' | 'transgender' | '' {
  const g = (value || '').trim().toLowerCase();
  if (g === 'male' || g === 'm') return 'male';
  if (g === 'female' || g === 'f') return 'female';
  if (g === 'transgender' || g === 't') return 'transgender';
  return '';
}

export function normPlaceType(value?: string): 'hospital' | 'house' | 'other' | '' {
  const p = (value || '').trim().toLowerCase();
  if (p.includes('hospital') || p.includes('institution')) return 'hospital';
  if (p === 'house') return 'house';
  if (p === 'other') return 'other';
  return '';
}

export function normMedicalAttention(value?: string): 'institutional' | 'other' | 'none' | '' {
  const v = (value || '').trim().toLowerCase();
  if (v.includes('institution') || v === 'yes' || v === 'institutional') return 'institutional';
  if (v.includes('none') || v === 'no') return 'none';
  if (v.includes('other') || v === 'unknown') return 'other';
  return '';
}

export interface AddressValues {
  houseNo: string;
  locality: string;
  wardNo: string;
  town: string;
  subDist: string;
  district: string;
  state: string;
  pinCode: string;
}

const emptyAddress = (): AddressValues => ({
  houseNo: '',
  locality: '',
  wardNo: '',
  town: '',
  subDist: '',
  district: '',
  state: '',
  pinCode: '',
});

export function readAddress(data: DeathFormData, prefix: string): AddressValues {
  return {
    houseNo: pick(data, [`${prefix}_houseNo`]),
    locality: pick(data, [`${prefix}_locality`]),
    wardNo: pick(data, [`${prefix}_wardNo`]),
    town: pick(data, [`${prefix}_town`]),
    subDist: pick(data, [`${prefix}_subDistrict`, `${prefix}_subDist`]),
    district: pick(data, [`${prefix}_district`]),
    state: pick(data, [`${prefix}_state`]),
    pinCode: pick(data, [`${prefix}_pinCode`]),
  };
}

/** Split a single full-name field into first / middle / last for official name boxes */
export function splitSingleName(full?: string): {
  first: string;
  middle: string;
  last: string;
} {
  const parts = (full || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: '', middle: '', last: '' };
  if (parts.length === 1) return { first: parts[0], middle: '', last: '' };
  if (parts.length === 2) return { first: parts[0], middle: '', last: parts[1] };
  return {
    first: parts[0],
    middle: parts.slice(1, -1).join(' '),
    last: parts[parts.length - 1],
  };
}

export function placeOfDeathAddress(data: DeathFormData): AddressValues {
  const placeType = normPlaceType(str(data, 'placeOfDeathType'));
  const structured = readAddress(data, 'place');
  const hasStructured = Object.values(structured).some(Boolean);
  if (hasStructured) return structured;

  const deathAddr = readAddress(data, 'daddr');
  if (placeType === 'house') return deathAddr;

  const instAddr = str(data, 'deathInstitutionAddress');
  const instName = str(data, 'deathInstitutionName');
  if (instAddr || instName) {
    return {
      ...emptyAddress(),
      locality: [instName, instAddr].filter(Boolean).join(', '),
    };
  }
  return emptyAddress();
}

export function informantAddress(data: DeathFormData): AddressValues {
  const structured = readAddress(data, 'dInfo');
  if (Object.values(structured).some(Boolean)) return structured;
  const full = str(data, 'dInfoAddress');
  if (full) return { ...emptyAddress(), locality: full };
  return emptyAddress();
}
