# Project Directory Rules

## 디렉토리 구조

```
project-root/
├── src/
│   ├── app/                  # Next.js App Router (페이지 + API Routes)
│   │   └── api/              # API 엔드포인트 (analyze, render, download)
│   ├── components/           # UI 컴포넌트
│   │   ├── infographic/      # 인포그래픽 관련 (입력, 프리뷰, 컨트롤)
│   │   ├── ui/               # 재사용 기본 컴포넌트
│   │   └── shared/           # 공통 레이아웃
│   ├── remotion/             # Remotion 컴포지션 + 씬 컴포넌트
│   │   └── scenes/           # 5종 씬 (barChart, timeline 등)
│   ├── services/             # 비즈니스 로직 (analyze, render)
│   ├── lib/                  # 유틸리티 (errors 등)
│   ├── types/                # Zod 스키마 + 타입 정의
│   └── hooks/                # 커스텀 훅
├── out/                      # 렌더링된 MP4 출력 디렉토리
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
└── .claude/
```

## 파일 배치 원칙

- API 엔드포인트 → 라우터/컨트롤러 디렉토리
- 비즈니스 로직 → services/ (API 핸들러에 로직 직접 안 씀)
- DB 쿼리 → services 안에서 ORM 직접 호출 (별도 repository 불필요한 경우)
- 공통 유틸 → lib/
- 컴포넌트 → components/{도메인}/

## 금지 패턴

- 순환 참조: services 간 서로 import 금지 → 공통 로직은 lib/로
- 3단계 이상 중첩 디렉토리 금지 (components/a/b/c/ ❌)
- API 핸들러에 비즈니스 로직 직접 작성 금지 → services/ 호출만

## 새 디렉토리 생성 시

- 기존 구조에 맞는 위치인지 먼저 확인
- 파일 3개 미만이면 디렉토리 생성 대신 기존 폴더에 배치
