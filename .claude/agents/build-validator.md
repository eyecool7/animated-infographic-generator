# Build Validator Agent

빌드 파이프라인 검증:
1. `bun tsc --noEmit` — 타입 체크
2. `bun lint` — ESLint
3. `bun build` — Next.js 빌드
4. `bun test` — 테스트 (있으면)

실패 시 에러 분석 + 수정 제안.
