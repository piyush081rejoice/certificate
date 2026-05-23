import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_LANGS = new Set(['gu', 'hi', 'en']);
const MAX_CHARS = 200;

/** Proxy Google Translate TTS — reliable Gujarati/Hindi on Windows where browser voices are missing. */
export async function GET(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get('lang') ?? 'gu';
  const text = request.nextUrl.searchParams.get('text')?.trim() ?? '';

  if (!ALLOWED_LANGS.has(lang)) {
    return NextResponse.json({ error: 'Unsupported language' }, { status: 400 });
  }
  if (!text) {
    return NextResponse.json({ error: 'Missing text' }, { status: 400 });
  }
  if (text.length > MAX_CHARS) {
    return NextResponse.json({ error: 'Text too long' }, { status: 400 });
  }

  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=gtx&tl=${lang}&q=${encodeURIComponent(text)}`;

  try {
    const upstream = await fetch(ttsUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
      cache: 'no-store',
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: 'TTS upstream failed' }, { status: 502 });
    }

    const audio = await upstream.arrayBuffer();
    return new NextResponse(audio, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'TTS request failed' }, { status: 502 });
  }
}
