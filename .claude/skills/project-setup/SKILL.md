---
name: project-setup
description: Project setup and initialization. Use when user says "setup", "init", "configure project", "세팅", "프로젝트 시작", "새 프로젝트". PRD/OpenSpec → 분석 → 템플릿 커스터마이징 → 파일 생성.
---

# Project Setup Skill

> 이 스킬은 v3-templates/ 범용 템플릿을 프로젝트에 맞게 커스터마이징하여 .claude/ 설정을 생성한다.
> 최초 실행: 사용자가 자연어로 요청 → Claude가 이 SKILL.md 직접 참조
> 이후 재실행: /setup 명령어 (commands/setup.md 래퍼)

## 전체 흐름에서의 위치

이 스킬은 **"세팅할 때 (1회)"** 실행된다.
세팅 완료 후 매 세션의 10단계 흐름(session-start → CLAUDE.md → rules → hooks → commands → agents)은 이 스킬이 생성한 파일들이 담당한다.

---

## 0단계: 목표 정의 (PRD + OpenSpec)

> 원칙 4 "목표 기반 실행" — 바로 코딩하지 않고, 뭘 만들지/어떻게 만들지 먼저 정리한다.

사용자에게 질문하여 PRD → OpenSpec 순서로 작성:

- **PRD 템플릿:** `references/prd-template.md` 읽어서 변수 채움
- **OpenSpec 템플릿:** `references/openspec-template.md` 읽어서 변수 채움

**저장 위치:** `.claude/cache/prd.md`, `.claude/cache/openspec.md`
**이후 모든 단계가 이 문서를 참조하여 변수를 채운다.**

---

## 1단계: 프로젝트 분석

### 1-1. 프로젝트 타입 판단

```bash
# 프론트엔드 감지
grep -E "react|next|vue|svelte|angular" package.json

# 백엔드 감지
grep -E "express|fastify|nest|koa|hono" package.json

# 모노레포 감지
ls turbo.json lerna.json pnpm-workspace.yaml 2>/dev/null

# 포맷터 감지
ls .prettierrc .prettierrc.json prettier.config.js biome.json .eslintrc* 2>/dev/null

# 패키지 매니저 감지
ls bun.lockb pnpm-lock.yaml yarn.lock package-lock.json 2>/dev/null
```

**결과 변수:**
- `HAS_FRONTEND` = true/false
- `HAS_BACKEND` = true/false
- `IS_MONOREPO` = true/false — 모노레포 감지 시 패키지 간 의존성 분석 추가
- `HAS_FORMATTER` = true/false + 포맷터 종류
- `PKG_MANAGER` = bun/pnpm/yarn/npm

### 1-2. 팀모드 판단 (프로젝트 규모/복잡도)

> **중요 분기점**: 솔로 vs 팀에 따라 전체 작업 방식이 변경된다.
> 솔로 = AI 하나가 순차 코딩, 팀 = 리더가 계획 → 팀원 병렬 코딩

신규 프로젝트는 PRD/OpenSpec 기능 복잡도로 판단:

**판단 기준:**
- 핵심 기능 5개 이상
- 독립 서비스 2개 이상
- DB 모델 5개 이상
- 외부 API 연동 3개 이상
- 프론트+백엔드 동시 개발 필요
- **3개 이상 해당 → 팀모드 추천** (최종 결정은 사용자)
- 사용자가 직접 요청 → 무조건 활성화

**결과 변수:**
- `TEAM_MODE` = true/false

### 1-3. 기술 스택 확인

PRD 기술 제약 + OpenSpec 아키텍처에서 추출:
- 프레임워크, DB/ORM, 테스트 도구, CSS 방식, 외부 API 등

---

## 2단계: CLAUDE.md 생성

`CLAUDE.md.template`에서 변수 치환. **0단계 PRD/OpenSpec을 참조하여 변수를 채운다.**

### 필수 변수 (모든 프로젝트)

| 변수 | 소스 | 예시 |
|------|------|------|
| `{{PROJECT_NAME}}` | PRD 한 줄 요약 | `Newsletter Automation App` |
| `{{ROLE_DESCRIPTION}}` | PRD에서 생성 | `시니어 풀스택 개발자. ...` |
| `{{RESPONSE_LANGUAGE}}` | 사용자 설정 | `한국어` |
| `{{STACK_DETAIL}}` | 1-3 기술 스택 | `- **프레임워크**: Next.js 14 ...` |
| `{{PHILOSOPHY_RULES}}` | OpenSpec 아키텍처 핵심 원칙 2-3개 | `- IMPORTANT: API Route에 로직 금지` |
| `{{CODE_QUALITY_RULES}}` | AI 공통 실수 기반 | `- any 타입 절대 금지` |
| `{{ERROR_HANDLING_SUMMARY}}` | OpenSpec 에러 전략 요약 | `- AppError 클래스 사용 (7종)` |
| `{{KEY_PATHS}}` | OpenSpec 아키텍처, 핵심 5개 | `src/services/ → 비즈니스 로직` |
| `{{CORE_FLOWS_TABLE}}` | OpenSpec API 설계 | 테이블 행 |
| `{{DEV_COMMANDS}}` | PKG_MANAGER 기반 | `bun dev  # 개발 서버` |
| `{{ALLOW_LIST}}` | PKG_MANAGER + 프레임워크 | `build, test, lint, ...` |
| `{{ASK_LIST}}` | PKG_MANAGER 기반 | `git push, bun install` |
| `{{DENY_EXTRAS}}` | ORM 감지 시 추가 | `, prisma migrate --force` |

### 조건부 변수

| 변수 | 조건 | 소스 |
|------|------|------|
| `{{#IF_API}}...{{/IF_API}}` | 외부 API 사용 시 | OpenSpec |
| `{{SECURITY_RULES}}` | IF_API 내부 | API 키 보호 규칙 |
| `{{#IF_FRONTEND}}` | HAS_FRONTEND=true | React/Next/Vue 등 |
| `{{#IF_BACKEND}}` | HAS_BACKEND=true | Express/Fastify 등 |
| `{{#IF_TEAM}}` | TEAM_MODE=true | 1-2 판단 결과 |

### 생성 규칙

**{{PHILOSOPHY_RULES}}** — OpenSpec 아키텍처에서 핵심 원칙 추출:
- routes/와 services/ 분리 패턴 → "로직 분리" 원칙
- 외부 API 2개 이상 → "fallback" 원칙
- 모노레포 → "패키지 경계 존중" 원칙

**{{CODE_QUALITY_RULES}}** — AI 공통 실수 기반:
- TypeScript → `any` 금지 항상 포함
- 네이밍 패턴 → 해당 컨벤션 명시
- ORM → 생성 타입 재사용 규칙
- **최대 5줄. "AI가 자주 틀리는 것" 우선**

**{{ERROR_HANDLING_SUMMARY}}** — OpenSpec 에러 전략 요약:
- AppError 패턴 제안
- 외부 API별 fallback 1줄
- **최대 3줄. 상세는 rules/ 포인터**

**{{KEY_PATHS}}** — 핵심 디렉토리 5개. **최대 5줄**

### 목표 줄 수

| 프로젝트 타입 | 예상 줄 수 |
|-------------|-----------|
| 솔로 + 백엔드만 | ~65줄 |
| 솔로 + 풀스택 | ~75줄 |
| 팀 + 백엔드만 | ~72줄 |
| 팀 + 풀스택 | ~92줄 |

**IMPORTANT: 모든 조합에서 100줄 이하.**

---

## 3단계: 컨텍스트 캐시 생성

`.claude/cache/project-context.md` 생성 (~100줄 이내):

```markdown
## Architecture
(ASCII 다이어그램, 15줄 이내 — OpenSpec에서 가져옴)

## Key Entry Points
| 경로 | 설명 |
|------|------|

## Common Patterns
(반복되는 코드 패턴)

## DB Models
(스키마 요약 — OpenSpec에서 가져옴)
```

**줄 수 기준으로 검증:** 100줄 초과하면 압축.

---

## 4단계: 훅 설정

범용 템플릿에서 훅 파일 복사:
- `hooks/session-start.sh` → 항상
- `hooks/post-edit-reminder.sh` → 항상
- `hooks/edit-monitor.sh` → 항상
- `hooks/auto-format.sh` → `HAS_FORMATTER=true`일 때만

auto-format.sh 포맷터 명령어 감지된 포맷터에 맞게 수정:
- prettier → `bunx prettier --write`
- biome → `bunx biome format --write`
- eslint만 → `bunx eslint --fix`

---

## 5단계: 커스텀 명령어 생성

범용 템플릿에서 commands/ 전체 복사 (7개):
- setup.md, refresh.md, check.md, add-mistake.md
- review.md, create-skill.md, commit-push-pr.md

check.md는 `{{PKG_MANAGER}}`에 맞게 명령어 치환.

---

## 6단계: 프로젝트 위생 설정

### .gitignore
기존 파일 확인 후 누락 항목만 추가:
```
.claude/cache/edit-log.jsonl
.claude/cache/.config-hash
```

### .config-hash 최초 생성
```bash
md5sum CLAUDE.md .claude/settings.json | md5sum > .claude/cache/.config-hash
```

### 빈 캐시 파일 초기화
```bash
echo "# Architecture Decisions" > .claude/cache/decisions.md
echo "# Learned Patterns" > .claude/cache/learned-patterns.md
touch .claude/cache/edit-log.jsonl
```

---

## 6-2단계: MCP 연결 확인

PRD/OpenSpec에서 감지된 외부 서비스 기반 안내:
- DB 사용 → db MCP 안내 (read-only)
- Slack 사용 → slack MCP 안내
- Sentry 사용 → sentry MCP 안내

**MCP vs 제품 코드 구분:**
- MCP = Claude가 개발 중 외부 서비스 조회 도구 (예: DB 스키마 확인)
- 제품 코드 = 앱 사용자가 호출하는 API (예: Resend로 이메일 발송)
- 같은 서비스라도 용도가 다름. MCP 불필요 시 스킵.

---

## 7단계: 조건부 확장

### 7-1. 프로젝트 타입별 확장

**`HAS_FRONTEND=true`일 때:**
- `rules/design/` 3개 파일 복사
- `skills/new-component/` + `resources/` 복사
- `agents/verify-app.md` 복사

**`TEAM_MODE=true`일 때:**
- `skills/team-lead/SKILL.md` 복사
- CI/CD 설정 안내
- 백그라운드 작업 가이드 안내

**솔로 + 백엔드만 → 위 항목 전부 스킵**

### 7-2. 외부 스킬 검색 + 추천

> 아웃풋 완성도는 스킬을 얼마나 잘 쓰느냐로 결정된다.
> 내부에 없는 스킬은 검증된 외부 소스에서 가져온다.

**검증된 외부 스킬 소스 (2개):**

| 소스 | URL | 설치 방법 |
|------|-----|----------|
| Anthropic 공식 | github.com/anthropics/skills | `/plugin install {skill}@anthropic-agent-skills` |
| aitmpl.com (커뮤니티) | github.com/davila7/claude-code-templates | `npx claude-code-templates@latest --skills {skill}` |

**스킬 추천 흐름:**

1. PRD/OpenSpec에서 필요 기능 추출
2. 내부 skills/ 매칭 시도
3. 미매칭 → 외부 레지스트리 검색

**매핑 테이블:**

| 감지된 기능 | 내부 스킬 | 외부 추천 | 품질 개선 |
|-----------|---------|---------|---------|
| API 엔드포인트 | ✅ new-api-endpoint/ | — | — |
| 컴포넌트 추가 | ✅ new-component/ | — | — |
| DB 마이그레이션 | ✅ database-migration/ | — | — |
| PDF/문서 생성 | ❌ | Anthropic → document-skills | 문서 품질 ↑ |
| 이메일 템플릿 | ❌ | aitmpl → email-template | 디자인 일관성 ↑ |
| 결제 연동 | ❌ | aitmpl → stripe-integration | 보안 패턴 ↑ |
| 프론트엔드 디자인 | ❌ | Anthropic → frontend-design | 디자인 시스템 ↑ |

**추천 출력:**
```
📦 외부 스킬 추천:
  1. [PDF 생성] Anthropic → document-skills
     /plugin install document-skills@anthropic-agent-skills
  2. [이메일] aitmpl → email-template
     npx claude-code-templates@latest --skills email-template

설치하시겠습니까? (Y/n/선택)
```

- 사용자 승인한 스킬만 설치 → .claude/skills/에 배치 → 자동 매칭
- 설치 안 해도 세팅 완료에 영향 없음
- 매핑에 없는 기능 → 추천 스킵

### 코딩 중 외부 스킬 검색 (세팅 이후)

> 세팅 완료 후에도 동일한 외부 스킬 검색 플로우가 작동한다.
> 새로운 작업 유형이 발생할 때마다 자동으로 스킬 매칭을 시도한다.

**트리거 → 검색 → 제안 → 설치 흐름:**

1. **사용자 지시 수신** (예: "PDF로 뉴스레터 만들어줘")
2. **.claude/skills/ 스캔** → 매칭 스킬 없음
3. **제안 출력:**
   ```
   ⚠️ PDF 생성 스킬이 설치되어 있지 않습니다.
   외부 레지스트리에서 검색할까요? (Y/n)
   ```
4. **승인 시:** 외부 레지스트리 검색 → 추천 → 설치 → .claude/skills/에 배치 → 스킬 기반으로 작업 수행
5. **거절 시:** AI 일반 지식으로 작업 수행 (품질 저하 가능성 안내)

**주의:** 매핑 테이블에 없는 기능은 제안하지 않음. 사용자가 명시적으로 검색을 요청한 경우에만 매핑 외 검색 실행.

---

## 8단계: 설정 완료 요약

```
✅ 프로젝트 세팅 완료

📋 목표 문서: prd.md, openspec.md
📁 생성: CLAUDE.md({{LINE_COUNT}}줄) + rules/({{N}}) + skills/({{N}})
         + agents/({{N}}) + commands/(7) + hooks/({{N}})
⚙️ 모드: {{SOLO/TEAM}}
📦 외부 스킬: {{INSTALLED_LIST}}
🔌 MCP: {{CONFIGURED_LIST}}

💡 다음 단계:
  1. PRD/OpenSpec 검토 후 수정
  2. rules/design/ TODO 채우기 (프론트엔드 시)
  3. .env 환경 변수 설정
  4. /check로 상태 확인
```
