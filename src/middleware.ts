import { NextResponse, type NextRequest } from 'next/server';
import { CLOSED_MESSAGE, SERVICE_CLOSED, isClosedApi, isClosedPage } from '@/lib/closure';
import { createClient } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (SERVICE_CLOSED) {
    if (isClosedApi(pathname)) {
      return NextResponse.json({ error: CLOSED_MESSAGE, code: 'SERVICE_CLOSED' }, { status: 410 });
    }
    if (isClosedPage(pathname)) {
      return NextResponse.rewrite(new URL('/closed', request.url));
    }
  }

  // 저장된 문서의 "대시보드로 돌아가기"가 v1 주소(`/mypage`)를 가리킨다
  if (pathname === '/mypage') {
    return NextResponse.redirect(new URL('/poten-paper/my', request.url));
  }

  // Skip for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Refresh Supabase auth session (keeps cookies alive)
  const { response } = await createClient(request);

  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/api/:path*'],
};
