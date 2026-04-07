import { proxyToBackend } from '@/lib/backend-proxy';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const res = await proxyToBackend('/members/me');

  if (res.ok) {
    const hasOnboarded = request.cookies.get('onboarded');
    if (!hasOnboarded) {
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
  }

  return res;
}
