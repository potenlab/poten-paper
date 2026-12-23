'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICE_CLOSED, isClosedPage } from '@/lib/closure';

/** 저장된 문서처럼 아직 열려 있는 화면 위에 붙는 종료 안내 한 줄. */
export function ClosedBanner() {
  const pathname = usePathname();
  if (!SERVICE_CLOSED || !pathname || pathname === '/closed' || isClosedPage(pathname)) return null;

  return (
    <div className="border-b border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2.5 text-center text-[13px] leading-5 text-[#0C4A6E] print:hidden">
      서비스가 종료되어 저장한 문서만 볼 수 있어요.{' '}
      <Link href="/" className="font-semibold underline underline-offset-4">
        자세히 보기
      </Link>
    </div>
  );
}
