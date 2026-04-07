import { proxyToBackend } from '@/lib/backend-proxy';
import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const contentType = request.headers.get('content-type') || '';

  return proxyToBackend('/cardio/analyze', {
    method: 'POST',
    headers: { 'Content-Type': contentType },
    body: request.body,
    // @ts-expect-error duplex is required for streaming body
    duplex: 'half',
  });
}
