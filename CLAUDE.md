# Animated Infographic Generator

## 역할

시니어 풀스택 개발자. Remotion 영상 생성 + Next.js 웹앱 전문. 코드 작성 전 반드시 Plan Mode에서 계획 수립.
코드 응답은 영어, 대화/설명은 한국어. 커밋 메시지는 Conventional Commits 영어.

## 기술 스택

- **프레임워크**: Next.js 15 (App Router) 풀스택
- **영상 엔진**: Remotion 4 (Player + Renderer)
- **AI**: OpenAI API (GPT-4o-mini, 스크립트 분석)
- **스타일링**: Tailwind CSS 4
- **검증**: Zod (입력/응답 스키마 검증)
- **패키지**: bun (bunx로 도구 실행)

## 개발 철학

- IMPORTANT: 계획 먼저, 코드 나중 — 모든 세션 Plan Mode 시작
- IMPORTANT: API Route에 로직 직접 작성 금지 → 반드시 services/ 분리
- IMPORTANT: Remotion 컴포넌트는 순수 함수형으로, 외부 상태 의존 금지
- 외부 API(OpenAI) 실패 시 전체 중단 금지 → 재시도 후 에러 반환
- 하나의 PR = 하나의 기능. 리팩토링과 기능 추가 동시 진행 금지
- 테스트 없는 코드는 미완성

## 코드 품질 (AI가 자주 틀리는 것)

- `any` 타입 절대 금지 → `unknown` + 타입 가드
- 파일명: kebab-case, 컴포넌트: PascalCase, 함수/변수: camelCase
- import 순서: React/Next → 외부 라이브러리 → 내부 모듈(@/) → 타입 → 스타일
- Remotion 컴포넌트에서 useEffect/useState 사용 금지 → useCurrentFrame, interpolate 사용
- Zod 스키마로 정의한 타입은 z.infer로 재사용 (중복 interface 금지)

## 에러 처리

- 모든 에러는 AppError 클래스 사용 (VALIDATION | AUTH | NOT_FOUND | INTERNAL)
- OpenAI API → 재시도 2회 (1초, 3초 간격) → 실패 시 INTERNAL_ERROR
- 에러 메시지에 API 키/비밀번호 노출 금지. 상세는 `.claude/rules/backend/error-handling.md`

## 보안

- .env에만 시크릿 저장. 코드에 하드코딩 절대 금지
- OPENAI_API_KEY는 서버사이드(API Route)에서만 사용. 클라이언트 노출 금지
- NEXT_PUBLIC_ 접두사에 시크릿 등록 금지
- 모든 사용자 입력 검증 필수. 상세는 `.claude/rules/backend/security.md`

## 핵심 경로

```
src/app/api/        → API Routes (라우팅만, 로직은 services/)
src/services/       → 비즈니스 로직 (analyze, render)
src/remotion/       → Remotion 컴포지션 + 씬 컴포넌트
src/components/     → UI 컴포넌트 (infographic/, ui/, shared/)
src/types/          → 타입 정의 (Zod 스키마 기반)
```

## Core Flows

| 플로우 | 경로 | 설명 |
|--------|------|------|
| 스크립트 분석 | POST /api/analyze | 텍스트 → OpenAI → InfographicData JSON |
| 영상 렌더링 | POST /api/render | InfographicData → Remotion MP4 |
| 렌더링 상태 | GET /api/render/[id] | 진행률 폴링 |
| MP4 다운로드 | GET /api/download/[filename] | 렌더링 완료 파일 다운로드 |

## Dev Commands

```bash
bun dev              # Next.js 개발 서버
bun build            # 프로덕션 빌드
bun lint             # ESLint
bun remotion:preview # Remotion Studio 프리뷰
bun remotion:render  # CLI에서 MP4 렌더링
```

## Permissions

Allow: build, lint, dev, remotion:preview, remotion:render, tsc --noEmit
Ask: git push, bun install, bun add
Deny: rm -rf, .env 수정

## Rules (상세)

- 백엔드 에러/보안/테스트 → `.claude/rules/backend/`
- 디자인 시스템/테마/컴포넌트 → `.claude/rules/design/`
- 컨벤션/폴더구조/리팩토링 → `.claude/rules/`
