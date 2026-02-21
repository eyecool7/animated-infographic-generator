#!/bin/bash
# 파일 편집 후 관련 규칙 리마인더 출력
FILE="$1"

case "$FILE" in
  src/app/api/*)
    echo "REMINDER: API Route에 로직 직접 작성 금지 → services/ 호출만"
    ;;
  src/remotion/*)
    echo "REMINDER: Remotion 컴포넌트는 순수 함수형. useEffect/useState 금지, useCurrentFrame + interpolate 사용"
    ;;
  src/services/*)
    echo "REMINDER: 외부 API 호출 시 재시도 + fallback 전략 필수"
    ;;
  src/types/*)
    echo "REMINDER: Zod 스키마 정의 → z.infer로 타입 추출. 중복 interface 금지"
    ;;
esac
