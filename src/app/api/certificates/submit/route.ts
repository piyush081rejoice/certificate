import { NextRequest, NextResponse } from 'next/server';
import { saveSubmission, type CertificateType } from '@/lib/api/submissions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const type = body.type as CertificateType;
    const language = (body.language as string) || 'en';
    const data = (body.data as Record<string, unknown>) || {};

    if (type !== 'birth' && type !== 'death') {
      return NextResponse.json({ error: 'Invalid certificate type' }, { status: 400 });
    }

    const submission = await saveSubmission(type, language, data);

    return NextResponse.json({
      success: true,
      applicationNo: submission.applicationNo,
      id: submission.id,
      submittedAt: submission.submittedAt,
    });
  } catch (err) {
    console.error('Certificate submit error:', err);
    return NextResponse.json({ error: 'Failed to save submission' }, { status: 500 });
  }
}
