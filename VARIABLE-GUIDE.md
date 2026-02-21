# CLAUDE.md.template 변수 치환 가이드

> project-setup SKILL.md 2단계에서 이 가이드를 참조하여 변수를 채운다.

## 필수 변수 (모든 프로젝트)

| 변수 | 소스 | 예시 |
|------|------|------|
| `{{PROJECT_NAME}}` | package.json name 또는 디렉토리명 | `Newsletter Automation App` |
| `{{ROLE_DESCRIPTION}}` | 프로젝트 복잡도 기반 자동 생성 | `시니어 풀스택 개발자. 코드 작성 전 반드시 Plan Mode에서 계획 수립.` |
| `{{RESPONSE_LANGUAGE}}` | 사용자 설정 또는 기존 코드 주석 언어 감지 | `한국어` |
| `{{STACK_DETAIL}}` | package.json dependencies 분석 | 아래 형식 참조 |
| `{{PHILOSOPHY_RULES}}` | 프로젝트 아키텍처에서 추출 | 아래 형식 참조 |
| `{{CODE_QUALITY_RULES}}` | 기존 코드 패턴 + 공통 규칙 | 아래 형식 참조 |
| `{{ERROR_HANDLING_SUMMARY}}` | 에러 패턴 분석 | 아래 형식 참조 |
| `{{KEY_PATHS}}` | 디렉토리 구조 스캔 | 아래 형식 참조 |
| `{{CORE_FLOWS_TABLE}}` | routes/pages/api 스캔 | 테이블 행 |
| `{{DEV_COMMANDS}}` | package.json scripts | `npm run dev  # 개발 서버` |
| `{{ALLOW_LIST}}` | PKG_MANAGER + 프레임워크 기반 | `build, test, lint, ...` |
| `{{ASK_LIST}}` | PKG_MANAGER 기반 | `git push, npm install` |
| `{{DENY_EXTRAS}}` | ORM 감지 시 추가 | `, prisma migrate --force` |

## 조건부 변수

| 변수 | 조건 | 소스 |
|------|------|------|
| `{{#IF_API}}...{{/IF_API}}` | 외부 API 사용 시 | dependencies에 axios/fetch/API 키 감지 |
| `{{SECURITY_RULES}}` | IF_API 내부 | 프레임워크별 보안 규칙 |
| `{{#IF_FRONTEND}}...{{/IF_FRONTEND}}` | HAS_FRONTEND=true | React/Next/Vue 등 감지 |
| `{{#IF_TEAM}}...{{/IF_TEAM}}` | TEAM_MODE=true | 1단계 판단 결과 |

---

## 변수별 생성 형식

### {{STACK_DETAIL}}

```markdown
- **프레임워크**: Next.js 14 (App Router) 풀스택
- **DB**: PostgreSQL + Prisma ORM
- **AI**: OpenAI API (키워드 확장, 큐레이션)
- **이메일**: Resend
- **패키지**: bun (bunx로 도구 실행)
```

**생성 규칙:**
- dependencies에서 주요 기술만 추출 (devDependencies 제외)
- 카테고리별 1줄: 프레임워크, DB/ORM, 외부 API, CSS, 패키지 매니저
- 버전은 메이저만 (14, 아닌 14.2.3)

### {{PHILOSOPHY_RULES}}

프로젝트 아키텍처에서 핵심 원칙 2-3개 추출:

```markdown
- IMPORTANT: API Route에 로직 직접 작성 금지 → 반드시 services/ 분리
- 외부 API 실패 시 전체 중단 금지 → 해당 소스만 스킵하거나 캐시 fallback
```

**생성 규칙:**
- routes/와 services/ 분리 패턴 감지 → "로직 분리" 원칙 추가
- 외부 API 2개 이상 → "fallback" 원칙 추가
- 모노레포 → "패키지 경계 존중" 원칙 추가
- 각 원칙에 `IMPORTANT:` 또는 `-` 접두사

### {{CODE_QUALITY_RULES}}

기존 코드에서 패턴 감지 + AI 공통 실수:

```markdown
- `any` 타입 절대 금지 → `unknown` + 타입 가드
- 파일명: kebab-case, 컴포넌트: PascalCase, 함수/변수: camelCase
- import 순서: React/Next → 외부 라이브러리 → 내부 모듈(@/) → 타입 → 스타일
- 주석은 "왜(why)"만. "무엇(what)"은 코드 자체로 표현
- ORM 생성 타입 재사용: `import { Article } from '@prisma/client'`
```

**생성 규칙:**
- TypeScript 프로젝트 → `any` 금지 항상 포함
- 기존 코드에서 네이밍 패턴 감지 → 해당 컨벤션 명시
- ORM 사용 시 → 타입 재사용 규칙 추가
- 최대 5줄. "AI가 자주 틀리는 것" 우선

### {{ERROR_HANDLING_SUMMARY}}

에러 처리 패턴 요약 (상세는 rules/로 위임):

```markdown
- 모든 에러는 AppError 클래스 사용 (VALIDATION | AUTH | NOT_FOUND | INTERNAL)
- 외부 서비스별 fallback: OpenAI→캐시, API→재시도 3회
```

**생성 규칙:**
- 기존 에러 클래스 감지 → 해당 클래스 명시
- 없으면 → AppError 패턴 제안
- 외부 API별 fallback 전략 1줄
- 최대 3줄. 상세는 `.claude/rules/backend/error-handling.md` 포인터

### {{KEY_PATHS}}

핵심 디렉토리 5개 이내:

```
src/app/api/        → API Routes (라우팅만, 로직은 services/)
src/services/       → 비즈니스 로직
src/components/     → UI 컴포넌트
src/lib/            → 유틸리티
prisma/schema.prisma → DB 모델
```

**생성 규칙:**
- `find src -type d -maxdepth 2`로 핵심 디렉토리 추출
- 각 디렉토리의 역할 1줄 설명
- 금지 사항이 있으면 괄호로 추가 (예: "라우팅만, 로직은 services/")
- 최대 5줄

---

## 치환 후 예상 줄 수

| 프로젝트 타입 | 예상 줄 수 | 조건부 블록 |
|-------------|-----------|-----------|
| 솔로 + 백엔드만 | ~65줄 | IF_FRONTEND=off, IF_TEAM=off |
| 솔로 + 풀스택 | ~75줄 | IF_FRONTEND=on, IF_TEAM=off |
| 팀 + 백엔드만 | ~72줄 | IF_FRONTEND=off, IF_TEAM=on |
| 팀 + 풀스택 | ~92줄 | IF_FRONTEND=on, IF_TEAM=on |

**목표: 모든 조합에서 100줄 이하**
