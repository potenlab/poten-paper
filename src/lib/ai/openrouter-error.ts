import { NextResponse } from 'next/server';

/**
 * OpenRouter 호출 실패를 **우리 쪽** 상태코드로 변환한다.
 *
 * ⚠️ 업스트림 status 를 그대로 흘려보내면 안 된다.
 * OpenRouter 는 **우리 OpenRouter 계정 잔액이 부족**할 때 402 를 돌려준다.
 * 그걸 그대로 클라이언트에 전달하면 클라이언트가 "유저 크레딧 부족" 으로
 * 오인해서 `잔액 0c / 필요 100c` 크레딧 모달을 띄운다 (유저 크레딧은 멀쩡한데도).
 *
 * → 402 는 오직 `consume_credits` 의 `insufficient_credits` 에만 쓴다.
 *   AI 공급자 쪽 실패는 여기서 429 / 502 / 503 으로 매핑한다.
 */
export function openrouterErrorResponse(
  status: number,
  errorText: string,
  phase: string,
): NextResponse {
  console.error(`[openrouter] ${phase} failed (status ${status}):`, errorText.slice(0, 1000));

  // 402: OpenRouter 계정 잔액 소진 → 운영 이슈. 유저 크레딧 문제가 아니다.
  if (status === 402) {
    return NextResponse.json(
      {
        error: 'ai_provider_out_of_credits',
        message: 'AI 서비스가 일시적으로 중단됐습니다. 운영팀에 알려주시면 바로 복구할게요. (회원님의 크레딧은 차감되지 않았습니다)',
        provider_status: status,
        phase,
      },
      { status: 503 },
    );
  }

  // 401/403: OPENROUTER_API_KEY 만료·권한 문제
  if (status === 401 || status === 403) {
    return NextResponse.json(
      {
        error: 'ai_provider_auth_failed',
        message: 'AI 서비스 연결에 문제가 있습니다. 잠시 후 다시 시도해주세요. (회원님의 크레딧은 차감되지 않았습니다)',
        provider_status: status,
        phase,
      },
      { status: 503 },
    );
  }

  // 429: 레이트리밋 → 재시도하면 되는 케이스라 그대로 429
  if (status === 429) {
    return NextResponse.json(
      {
        error: 'ai_provider_rate_limited',
        message: '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.',
        provider_status: status,
        phase,
      },
      { status: 429 },
    );
  }

  // 그 외 (5xx, 타임아웃 등)
  return NextResponse.json(
    {
      error: 'ai_provider_error',
      message: 'AI 생성에 실패했습니다. 잠시 후 다시 시도해주세요. (회원님의 크레딧은 차감되지 않았습니다)',
      provider_status: status,
      phase,
    },
    { status: 502 },
  );
}
