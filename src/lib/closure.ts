/**
 * 서비스 종료 스위치.
 *
 * 켜면 새로 만들기와 수정이 화면과 API 양쪽에서 막힌다(`src/middleware.ts`).
 * 로그인, 마이페이지, 저장된 결과, 관리자 화면은 계속 열려 있다.
 * 되돌리려면 이 값만 false 로 바꾼다.
 */
export const SERVICE_CLOSED: boolean = true;

export const CLOSED_MESSAGE =
  '서비스가 종료되어 새로 만들거나 수정할 수 없어요. 저장한 문서는 마이페이지에서 볼 수 있어요.';

/** 종료 안내 화면을 대신 보여 줄 주소. 저장된 결과(`/poten-paper/:id` 등)는 넣지 않는다. */
const CLOSED_PAGES = [
  '/',
  '/poten-paper',
  '/poten-paper/new',
  '/poten-checker',
  '/poten-checker/new',
  '/idea-validator/new',
  '/bm-canvas/new',
  '/swot/new',
  '/positioning-map/new',
  '/competitors/new',
  '/pricing',
];

export function isClosedPage(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return CLOSED_PAGES.includes(path);
}

/** 이 앱의 API 는 전부 AI 생성이라 예외 없이 막는다. */
export function isClosedApi(pathname: string) {
  return pathname.startsWith('/api/');
}
