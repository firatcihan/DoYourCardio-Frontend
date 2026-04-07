import { proxyToBackend } from '@/lib/backend-proxy';
import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const res = await proxyToBackend('/members/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });

  if (res.ok) {
    const resBody = await res.text();
    return new Response(resBody, {
      status: res.status,
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie':
          'onboarded=true; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure',
      },
    });
  }

  return res;
}
