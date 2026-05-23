import type { BirthFormData } from '../BirthCertificateFormContent';

export function str(data: BirthFormData, key: string): string {
  const v = data[key];
  return v != null && v !== false ? String(v) : '';
}

export function normGender(value?: string): 'male' | 'female' | 'transgender' | '' {
  const g = (value || '').toLowerCase();
  if (g === 'male' || g === 'm') return 'male';
  if (g === 'female' || g === 'f') return 'female';
  if (g === 'transgender' || g === 't') return 'transgender';
  return '';
}

export function normPlaceType(value?: string): 'hospital' | 'house' | 'other' | '' {
  const p = (value || '').toLowerCase();
  if (p === 'hospital' || p.includes('institution')) return 'hospital';
  if (p === 'house') return 'house';
  if (p === 'other') return 'other';
  return '';
}

export function parseDateParts(value?: string) {
  const parts = (value || '').split('-');
  return {
    d: (parts[2] || '').padStart(2, '0').slice(0, 2).split(''),
    m: (parts[1] || '').padStart(2, '0').slice(0, 2).split(''),
    y: (parts[0] || '').slice(0, 4).split(''),
  };
}

export function parseTimeParts(value?: string) {
  const raw = (value || '').trim();
  const match = raw.match(/^(\d{1,2}):(\d{2})/);
  if (!match) {
    return { h: ['', ''], m: ['', ''], am: false, pm: false };
  }
  let hour = parseInt(match[1], 10);
  const min = match[2].split('');
  const pm = hour >= 12;
  const am = hour < 12;
  if (hour > 12) hour -= 12;
  if (hour === 0) hour = 12;
  const h = String(hour).padStart(2, '0').split('');
  return { h, m: min, am, pm };
}

export function digits(value: string | undefined, len: number): string[] {
  return (value || '').replace(/\D/g, '').split('').slice(0, len);
}

export function formatBirthWeightKg(value?: string): string {
  const n = parseFloat((value || '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(n) || n <= 0) return '';
  if (n > 50) return (n / 1000).toFixed(2);
  return String(n);
}

export function matchesDeliveryAttention(value: string | undefined, key: string): boolean {
  const v = (value || '').toLowerCase();
  if (!v) return false;
  const map: Record<string, string[]> = {
    government: ['government'],
    private: ['private', 'non-government', 'non government'],
    doctor: ['doctor', 'nurse', 'midwife'],
    traditional: ['traditional', 'attendant', 'daayan', 'dai'],
    relatives: ['relative', 'others'],
  };
  return (map[key] || []).some((token) => v.includes(token));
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

export function birthAddress(data: BirthFormData): AddressValues {
  return {
    houseNo: str(data, 'birth_houseNo'),
    locality: str(data, 'birth_locality'),
    wardNo: str(data, 'birth_wardNo'),
    town: str(data, 'birth_town'),
    subDist: str(data, 'birth_subDistrict'),
    district: str(data, 'birth_district'),
    state: str(data, 'birth_state'),
    pinCode: str(data, 'birth_pinCode'),
  };
}

export function permAddress(data: BirthFormData): AddressValues {
  return {
    houseNo: str(data, 'perm_houseNo'),
    locality: str(data, 'perm_locality'),
    wardNo: str(data, 'perm_wardNo'),
    town: str(data, 'perm_town'),
    subDist: str(data, 'perm_subDistrict'),
    district: str(data, 'perm_district'),
    state: str(data, 'perm_state'),
    pinCode: str(data, 'perm_pinCode'),
  };
}

export function placeAddress(data: BirthFormData): AddressValues {
  const placeType = normPlaceType(str(data, 'placeOfBirthType'));
  const fromBirth = birthAddress(data);
  const instAddr = str(data, 'institutionAddress');
  const addr: AddressValues = {
    houseNo: str(data, 'place_houseNo') || (placeType === 'house' ? fromBirth.houseNo : ''),
    locality: str(data, 'place_locality') || (placeType === 'house' ? fromBirth.locality : ''),
    wardNo: str(data, 'place_wardNo') || (placeType === 'house' ? fromBirth.wardNo : ''),
    town: str(data, 'place_town') || (placeType === 'house' ? fromBirth.town : ''),
    subDist: str(data, 'place_subDistrict') || (placeType === 'house' ? fromBirth.subDist : ''),
    district: str(data, 'place_district') || (placeType === 'house' ? fromBirth.district : ''),
    state: str(data, 'place_state') || (placeType === 'house' ? fromBirth.state : ''),
    pinCode: str(data, 'place_pinCode') || (placeType === 'house' ? fromBirth.pinCode : ''),
  };
  if ((placeType === 'hospital' || placeType === 'other') && instAddr && !addr.locality && !addr.town) {
    addr.locality = instAddr;
  }
  return addr;
}

export function informantAddress(data: BirthFormData): AddressValues {
  const full = str(data, 'informantAddress');
  const structured: AddressValues = {
    houseNo: str(data, 'informant_houseNo'),
    locality: str(data, 'informant_locality'),
    wardNo: str(data, 'informant_wardNo'),
    town: str(data, 'informant_town'),
    subDist: str(data, 'informant_subDistrict'),
    district: str(data, 'informant_district'),
    state: str(data, 'informant_state'),
    pinCode: str(data, 'informant_pinCode'),
  };
  const hasStructured = Object.values(structured).some(Boolean);
  if (hasStructured) return structured;
  if (full) return { ...structured, locality: full };
  return structured;
}
