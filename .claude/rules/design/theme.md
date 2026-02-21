# Theme Tokens

> ⚠️ 조건부 파일: 프론트엔드 포함 프로젝트에서만 생성

## 색상 토큰

Tailwind CSS 4 기본 색상 사용 + 프로젝트 커스텀:

```
colors: {
  primary: slate-950 (배경), slate-900 (카드/입력)
  secondary: blue-500/600 (CTA, 링크, 강조)
  accent: green-600 (다운로드/성공), red-400 (에러)
  text: slate-100 (메인), slate-400 (보조), slate-500 (placeholder)
}
```

Remotion 영상 내부 색상:
- 배경: #0f172a (slate-900 계열)
- 차트: #3b82f6, #10b981, #f59e0b, #ef4444, #8b5cf6, #ec4899

## 폰트 사이즈 스케일

<!-- TODO: 프레임워크 기본 또는 커스텀 -->
- xs (12px) — 메타 정보
- sm (14px) — 보조 텍스트
- base (16px) — 본문
- lg (18px) — 카드 제목
- xl (20px) — 섹션 제목
- 2xl~ — 히어로/강조

## 브레이크포인트

```
sm: 640px    — 모바일
md: 768px    — 태블릿
lg: 1024px   — 데스크탑
xl: 1280px   — 와이드
```

## 그림자/라운딩

- 카드: rounded-lg shadow-sm hover:shadow-md
- 모달: rounded-lg shadow-xl
- 배지: rounded-full
- 버튼: rounded-md
