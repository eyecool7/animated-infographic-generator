# Animated Infographic Generator OpenSpec

## 아키텍처

```
┌─────────────────────────────────────────────────┐
│                   Next.js App                    │
│                                                  │
│  ┌──────────┐    ┌──────────┐    ┌───────────┐  │
│  │  Input    │───▶│  API     │───▶│  Remotion  │  │
│  │  Page     │    │  Routes  │    │  Player    │  │
│  │          │    │          │    │  (Preview) │  │
│  └──────────┘    └────┬─────┘    └───────────┘  │
│                       │                          │
│                  ┌────▼─────┐                    │
│                  │ Services │                    │
│                  ├──────────┤                    │
│                  │ analyze  │──▶ OpenAI API      │
│                  │ render   │──▶ Remotion Bundle  │
│                  └──────────┘                    │
└─────────────────────────────────────────────────┘
```

## 핵심 기능 상세

### 기능 1: 스크립트 입력
- 입력: 사용자가 textarea에 스크립트 텍스트 입력 (최대 5000자)
- 처리: 클라이언트 유효성 검사 (빈 값, 길이 제한)
- 출력: 스크립트 텍스트를 API로 전송
- 에러: 빈 입력 → VALIDATION_ERROR, 길이 초과 → VALIDATION_ERROR

### 기능 2: AI 스크립트 분석
- 입력: 스크립트 텍스트 (string)
- 처리: OpenAI API에 구조화된 프롬프트 전송 → JSON 응답 파싱
- 출력: InfographicData (씬 배열, 각 씬에 타입/데이터/애니메이션 정보)
- 에러: OpenAI 응답 실패 → 재시도 2회 → INTERNAL_ERROR
- 에러: JSON 파싱 실패 → 재시도 1회 → INTERNAL_ERROR

### 기능 3: 인포그래픽 영상 생성
- 입력: InfographicData (구조화된 씬 데이터)
- 처리: Remotion 컴포지션에 데이터 바인딩 → 씬별 애니메이션 컴포넌트 렌더링
- 출력: Remotion Player에서 실시간 프리뷰
- 씬 타입: BarChart, Timeline, KeyPoints, Statistics, Comparison

### 기능 4: MP4 렌더링 + 다운로드
- 입력: InfographicData + 렌더링 설정 (해상도, fps)
- 처리: API Route에서 Remotion renderMedia 호출 → MP4 생성
- 출력: MP4 파일 다운로드 URL
- 에러: 렌더링 실패 → INTERNAL_ERROR, 타임아웃(5분) → INTERNAL_ERROR

## API 설계

| 메서드 | 경로 | 설명 |
|--------|------|------|
| POST | /api/analyze | 스크립트 텍스트 → AI 분석 → InfographicData 반환 |
| POST | /api/render | InfographicData → MP4 렌더링 → 다운로드 URL 반환 |
| GET | /api/render/[id] | 렌더링 상태 조회 (진행률) |
| GET | /api/download/[filename] | 렌더링 완료된 MP4 파일 다운로드 |

## 데이터 모델 (TypeScript 타입)

```typescript
// AI 분석 결과
interface InfographicData {
  title: string;
  scenes: Scene[];
  totalDurationInFrames: number;
}

type Scene =
  | BarChartScene
  | TimelineScene
  | KeyPointsScene
  | StatisticsScene
  | ComparisonScene;

interface BaseScene {
  type: string;
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
}

interface BarChartScene extends BaseScene {
  type: 'barChart';
  data: { label: string; value: number; color?: string }[];
}

interface TimelineScene extends BaseScene {
  type: 'timeline';
  events: { year: string; description: string }[];
}

interface KeyPointsScene extends BaseScene {
  type: 'keyPoints';
  points: { icon?: string; text: string }[];
}

interface StatisticsScene extends BaseScene {
  type: 'statistics';
  stats: { label: string; value: string; suffix?: string }[];
}

interface ComparisonScene extends BaseScene {
  type: 'comparison';
  items: { label: string; values: number[] }[];
  categories: string[];
}
```

## 에러 전략

| 서비스 | 에러 상황 | Fallback |
|--------|----------|----------|
| OpenAI API | 응답 실패/타임아웃 | 재시도 2회 (1초, 3초 간격) → 실패 시 에러 반환 |
| OpenAI API | JSON 파싱 실패 | 재시도 1회 (프롬프트 강화) → 실패 시 에러 반환 |
| Remotion 렌더링 | 렌더링 실패 | 에러 반환 + 로그 기록 |
| Remotion 렌더링 | 타임아웃 (5분) | 프로세스 종료 + 임시 파일 정리 |
