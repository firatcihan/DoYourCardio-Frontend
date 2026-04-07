import { proxyToBackend } from '@/lib/backend-proxy';
import type { NextRequest } from 'next/server';

export async function GET() {
  return proxyToBackend('/clubs');
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  return proxyToBackend('/clubs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
}
