import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  return NextResponse.json({
    status: 'ok',
    apiKeyConfigured: !!apiKey && apiKey.length > 0,
    apiKeyPrefix: apiKey ? `${apiKey.slice(0, 10)}...` : 'NOT_SET',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
}
