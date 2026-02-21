# Claude Code 자동 설정 시스템 v3 — 범용 템플릿

> 이 폴더는 **어떤 프로젝트에도 적용 가능한 원본 템플릿**입니다.
> `skills/project-setup/SKILL.md`가 프로젝트를 분석한 후 이 템플릿을 커스터마이징하여 실제 .claude/ 설정을 생성합니다.

---

## 파일 분류 (34개)

### A. 항상 생성 (25개) — 모든 프로젝트 공통

| # | 경로 | 역할 |
|---|------|------|
| 1 | `CLAUDE.md.template` | 프로젝트 인덱스 골격 (변수 치환) |
| 2 | `rules/backend/error-handling.md` | AppError + 7종 에러 + fallback |
| 3 | `rules/backend/security.md` | 환경 변수, 입력 검증, 인젝션 방어 |
| 4 | `rules/backend/testing.md` | 단위/통합/에러 테스트 규칙 |
| 5 | `rules/conventions.md` | 네이밍, import 순서, 타입, 주석 |
| 6 | `rules/project-directory.md` | 폴더 구조, 파일 배치, 금지 패턴 |
| 7 | `rules/easy-refactoring.md` | 리팩토링 허용/금지/트리거 |
| 8 | `skills/project-setup/SKILL.md` | **셋업 엔진** (8단계) |
| 9 | `skills/new-api-endpoint/SKILL.md` | API 엔드포인트 추가 레시피 |
| 10 | `skills/database-migration/SKILL.md` | DB 마이그레이션 레시피 |
| 11 | `agents/code-reviewer.md` | 코드 리뷰 체크리스트 |
| 12 | `agents/build-validator.md` | 빌드 파이프라인 검증 |
| 13 | `agents/code-simplifier.md` | 리팩토링 에이전트 |
| 14 | `commands/setup.md` | /setup 재실행 래퍼 |
| 15 | `commands/refresh.md` | /refresh 캐시 갱신 |
| 16 | `commands/check.md` | /check 빠른 상태 체크 |
| 17 | `commands/add-mistake.md` | /add-mistake 실수 기록 |
| 18 | `commands/review.md` | /review 코드 리뷰 |
| 19 | `commands/create-skill.md` | /create-skill 스킬 생성 |
| 20 | `commands/commit-push-pr.md` | /commit-push-pr Git 워크플로우 |
| 21 | `hooks/session-start.sh` | 세션 시작 시 컨텍스트 로드 |
| 22 | `hooks/post-edit-reminder.sh` | 파일 전환 시 규칙 리마인더 |
| 23 | `hooks/edit-monitor.sh` | 수정 패턴 모니터링 |
| 24 | `hooks/auto-format.sh` | 자동 포맷팅 (포맷터 감지 시만) |
| 25 | `settings.json` | 훅 등록 + 권한 화이트리스트 |

### B. 조건부: 프론트엔드 포함 시 (6개)

| # | 경로 | 역할 |
|---|------|------|
| 26 | `rules/design/design-system.md` | 색상, 타이포, 스페이싱, 다크모드 |
| 27 | `rules/design/theme.md` | 토큰 값 정의 |
| 28 | `rules/design/component-structure.md` | 컴포넌트 구조/접근성 |
| 29 | `skills/new-component/SKILL.md` | 컴포넌트 추가 레시피 |
| 30 | `skills/new-component/resources/interactive-principles.md` | 인터랙션 원칙 |
| 31 | `agents/verify-app.md` | E2E 검증 + Chrome 확장 |

### C. 조건부: 팀모드 활성화 시 (1개)

| # | 경로 | 역할 |
|---|------|------|
| 32 | `skills/team-lead/SKILL.md` | 역할 분리, 위임, 품질 관리 |

### D. 셋업 시 자동 생성 (파일 2개 + 런타임 4개)

| 경로 | 생성 시점 |
|------|---------|
| `cache/decisions.md` | 6단계 (빈 템플릿) |
| `cache/learned-patterns.md` | 6단계 (빈 템플릿) |
| `cache/project-context.md` | 3단계 (프로젝트 분석 결과) |
| `cache/dependency-map.json` | 1-2단계 (의존성 분석 결과) |
| `cache/edit-log.jsonl` | 6단계 (빈 파일) |
| `cache/.config-hash` | 6단계 (설정 해시) |

---

## 사용 흐름

```
1. 사용자가 새 프로젝트에서 "이 프로젝트 세팅해줘" 요청
2. Claude가 skills/project-setup/SKILL.md 참조
3. 1단계: 프로젝트 분석 (타입, 스택, 규모, 포맷터)
4. 2~8단계: 범용 템플릿 → 프로젝트 맞춤 파일 생성
   - {{변수}} 치환
   - TODO 항목 가능하면 자동 채움
   - 조건부 파일 생성/스킵
5. 결과: 프로젝트 루트에 CLAUDE.md + .claude/ 설정 완성
```

---

## 템플릿 변수

| 변수 | 설명 | 치환 시점 |
|------|------|---------|
| `{{PROJECT_NAME}}` | 프로젝트 이름 | 2단계 |
| `{{STACK_SUMMARY}}` | 기술 스택 한 줄 요약 | 2단계 |
| `{{CORE_FLOWS_TABLE}}` | 주요 플로우 테이블 | 2단계 |
| `{{DEV_COMMANDS}}` | 개발 명령어 | 2단계 |
| `{{PKG_MANAGER}}` | bun/pnpm/yarn/npm | 1단계 |
| `{{#IF_FRONTEND}}` | 프론트엔드 조건부 블록 | 7-1단계 |
| `{{#IF_TEAM}}` | 팀모드 조건부 블록 | 7-1단계 |
| `TODO:` 주석 | 사용자가 채울 항목 | 수동 |

---

## 항목 수 요약

| 카테고리 | 파일 수 | 상세 |
|---------|--------|------|
| rules/ | 9개 | backend 3 + design 3 (조건부) + 공통 3 |
| skills/ | 6개 | setup, api, component (조건부), migration, team-lead (조건부), resources |
| agents/ | 4개 | reviewer, validator, simplifier, verify (조건부) |
| commands/ | 7개 | setup, refresh, check, add-mistake, review, create-skill, commit-push-pr |
| hooks/ | 4개 | session-start, reminder, monitor, format (조건부 활성화) |
| cache/ | 2개 초기 + 4개 런타임 | decisions, patterns + context, dep-map, edit-log, hash |
| 기타 | 2개 | settings.json, CLAUDE.md.template |
| **총계** | **34개** | |
