# Animated Infographic Generator

텍스트 스크립트를 입력하면 AI가 핵심 정보를 분석하여 **애니메이션 인포그래픽 영상**을 자동 생성하는 웹앱.

## 주요 기능

- **텍스트 분석** — GPT-4o-mini가 스크립트에서 핵심 데이터를 추출하고 씬 구성을 자동 설계
- **2가지 스타일** — Graph (차트/통계 기반) / PPT (프레젠테이션 카드 기반) 선택
- **20가지 컬러 팔레트** — ColorHunt 기반 큐레이션 팔레트, 드롭다운에서 컬러칩과 함께 선택
- **5가지 그래프 씬** — Bar Chart, Timeline, Key Points, Statistics, Comparison
- **PPT 씬** — Title Slide + Content Slide (그룹 카드, 하이라이트, PICK 뱃지)
- **Spring 물리 애니메이션** — Remotion spring 기반 자연스러운 모션
- **MP4 렌더링** — 서버사이드 Remotion 렌더링으로 영상 파일 다운로드

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router) |
| 영상 엔진 | Remotion 4 |
| AI 분석 | OpenAI GPT-4o-mini |
| 스타일링 | Tailwind CSS 4 |
| 런타임 | Bun |
| 언어 | TypeScript |

## 시작하기

```bash
# 의존성 설치
bun install

# 환경 변수 설정
cp .env.example .env
# .env 파일에 OPENAI_API_KEY 입력

# 개발 서버 실행
bun dev
```

http://localhost:3000 에서 실행됩니다.

## 사용 방법

1. 텍스트 스크립트 입력 (뉴스, 보고서, 분석 글 등)
2. 컬러 팔레트 선택 (20가지)
3. 스타일 선택 (Graph / PPT)
4. "Generate" 클릭 → AI 분석 → 프리뷰 재생
5. "Render MP4" → 영상 파일 다운로드

## 프로젝트 구조

```
src/
├── app/                    # Next.js 페이지 + API 라우트
│   └── api/
│       ├── analyze/        # GPT 스크립트 분석
│       ├── render/         # Remotion MP4 렌더링
│       └── download/       # 파일 다운로드
├── components/infographic/ # UI 컴포넌트
├── remotion/
│   ├── scenes/             # 7가지 씬 컴포넌트
│   └── lib/                # 애니메이션 유틸리티
├── services/               # 비즈니스 로직
├── lib/                    # 공용 유틸리티 (팔레트 등)
└── types/                  # TypeScript 타입 정의
```

## 라이선스

MIT
