import { NextRequest, NextResponse } from 'next/server';
import { listSubmissions, type CertificateType } from '@/lib/api/submissions';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') as CertificateType | null;
  const search = searchParams.get('search') || undefined;

  const records = await listSubmissions({
    type: type === 'birth' || type === 'death' ? type : undefined,
    search,
  });

  return NextResponse.json({ records });
}
