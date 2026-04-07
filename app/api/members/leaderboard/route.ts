import { proxyToBackend } from '@/lib/backend-proxy';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const search = request.nextUrl.search;
  return proxyToBackend(`/members/leaderboard${search}`);
}
