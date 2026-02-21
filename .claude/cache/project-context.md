# Project Context — Animated Infographic Generator

## Architecture

```
User Input (Script Text)
       │
       ▼
  ┌─────────────┐     ┌──────────────┐
  │ POST /api/  │────▶│ analyze-     │──▶ OpenAI API (GPT-4o-mini)
  │ analyze     │     │ service.ts   │
  └─────────────┘     └──────┬───────┘
                             │ InfographicData (JSON)
                             ▼
  ┌─────────────┐     ┌──────────────┐
  │ Remotion    │◀────│ Client State │
  │ Player      │     │ (React)      │
  └─────────────┘     └──────┬───────┘
                             │ "Download" click
                             ▼
  ┌─────────────┐     ┌──────────────┐
  │ POST /api/  │────▶│ render-      │──▶ Remotion renderMedia
  │ render      │     │ service.ts   │──▶ MP4 file → /out/
  └─────────────┘     └──────────────┘
```

## Key Entry Points

| 경로 | 설명 |
|------|------|
| src/app/page.tsx | 메인 페이지 (입력 → 분석 → 프리뷰 → 다운로드) |
| src/app/api/analyze/route.ts | 스크립트 분석 API |
| src/app/api/render/route.ts | MP4 렌더링 시작 API |
| src/services/analyze-service.ts | OpenAI 호출 + JSON 파싱 로직 |
| src/services/render-service.ts | Remotion 번들링 + 렌더링 로직 |
| src/remotion/infographic-video.tsx | 메인 비디오 컴포지션 (씬 시퀀스) |
| src/remotion/scenes/*.tsx | 5종 씬 컴포넌트 (BarChart, Timeline 등) |

## Common Patterns

- Zod 스키마 정의 → z.infer로 타입 추출 (types/infographic.ts)
- API Route: 입력 검증 → service 호출 → 에러 핸들링 (AppError)
- Remotion 씬: useCurrentFrame + interpolate로 애니메이션
- 렌더링 상태: in-memory Map으로 job 관리 → polling으로 진행률 조회

## Scene Types

| 타입 | 용도 | 핵심 데이터 |
|------|------|-----------|
| barChart | 수치 비교 | label + value 배열 |
| timeline | 연대기 | year + description 배열 |
| keyPoints | 핵심 요약 | icon + text 배열 |
| statistics | 통계 강조 | label + value + suffix 배열 |
| comparison | 다중 비교 | items + categories |
