import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';

export type CertificateType = 'birth' | 'death';

export interface CertificateSubmission {
  id: string;
  type: CertificateType;
  applicationNo: string;
  language: string;
  data: Record<string, unknown>;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

const DATA_DIR = path.join(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

async function ensureStore(): Promise<CertificateSubmission[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, 'utf-8');
    return JSON.parse(raw) as CertificateSubmission[];
  } catch {
    return [];
  }
}

async function writeStore(records: CertificateSubmission[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

export function generateApplicationNo(type: CertificateType): string {
  const prefix = type === 'birth' ? 'BIR' : 'DTH';
  const year = new Date().getFullYear();
  const seq = String(Math.floor(Math.random() * 900000) + 100000);
  return `BNP/${prefix}/${year}/${seq}`;
}

export async function saveSubmission(
  type: CertificateType,
  language: string,
  data: Record<string, unknown>
): Promise<CertificateSubmission> {
  const records = await ensureStore();
  const submission: CertificateSubmission = {
    id: crypto.randomUUID(),
    type,
    applicationNo: generateApplicationNo(type),
    language,
    data,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  };
  records.unshift(submission);
  await writeStore(records);
  return submission;
}

export async function listSubmissions(filters?: {
  type?: CertificateType;
  search?: string;
}): Promise<CertificateSubmission[]> {
  let records = await ensureStore();
  if (filters?.type) {
    records = records.filter((r) => r.type === filters.type);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    records = records.filter(
      (r) =>
        r.applicationNo.toLowerCase().includes(q) ||
        JSON.stringify(r.data).toLowerCase().includes(q)
    );
  }
  return records;
}

export async function getSubmissionById(id: string): Promise<CertificateSubmission | null> {
  const records = await ensureStore();
  return records.find((r) => r.id === id) ?? null;
}
