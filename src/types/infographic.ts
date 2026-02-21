// 인포그래픽 영상 데이터 모델 정의

export interface BarChartScene {
  type: 'barChart';
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  data: { label: string; value: number; color?: string }[];
}

export interface TimelineScene {
  type: 'timeline';
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  events: { year: string; description: string }[];
}

export interface KeyPointsScene {
  type: 'keyPoints';
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  points: { icon?: string; text: string }[];
}

export interface StatisticsScene {
  type: 'statistics';
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  stats: { label: string; value: string; suffix?: string }[];
}

export interface ComparisonScene {
  type: 'comparison';
  title: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  items: { label: string; values: number[] }[];
  categories: string[];
}

// PPT 스타일 씬
export interface PptTitleScene {
  type: 'pptTitle';
  title: string;
  subtitle: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  tag?: string;
}

export interface PptContentScene {
  type: 'pptContent';
  title: string;
  subtitle?: string;
  durationInFrames: number;
  transition: 'fadeIn' | 'slideUp' | 'scaleIn';
  groups: {
    label: string;
    highlight?: boolean;
    items: { icon?: string; heading: string; description: string }[];
  }[];
}

export type InfographicStyle = 'graph' | 'ppt';

export type Scene =
  | BarChartScene
  | TimelineScene
  | KeyPointsScene
  | StatisticsScene
  | ComparisonScene
  | PptTitleScene
  | PptContentScene;

export interface InfographicData {
  title: string;
  scenes: Scene[];
  totalDurationInFrames: number;
  colorPalette?: string[];
  paletteName?: string;
  style?: InfographicStyle;
}

const VALID_TYPES = ['barChart', 'timeline', 'keyPoints', 'statistics', 'comparison', 'pptTitle', 'pptContent'] as const;
const VALID_TRANSITIONS = ['fadeIn', 'slideUp', 'scaleIn'] as const;

function normalizeScene(raw: Record<string, unknown>): Scene | null {
  const type = raw.type as string;
  if (!VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) return null;

  const title = String(raw.title || 'Untitled');
  const durationInFrames = Number(raw.durationInFrames) || 120;
  const transition = VALID_TRANSITIONS.includes(raw.transition as (typeof VALID_TRANSITIONS)[number])
    ? (raw.transition as Scene['transition'])
    : 'fadeIn';

  const base = { title, durationInFrames, transition };

  switch (type) {
    case 'barChart':
      return {
        ...base,
        type: 'barChart',
        data: Array.isArray(raw.data)
          ? raw.data.map((d: Record<string, unknown>) => ({
              label: String(d.label || ''),
              value: Number(d.value) || 0,
              ...(d.color ? { color: String(d.color) } : {}),
            }))
          : [],
      };

    case 'timeline':
      return {
        ...base,
        type: 'timeline',
        events: Array.isArray(raw.events)
          ? raw.events.map((e: Record<string, unknown>) => ({
              year: String(e.year || ''),
              description: String(e.description || ''),
            }))
          : [],
      };

    case 'keyPoints':
      return {
        ...base,
        type: 'keyPoints',
        points: Array.isArray(raw.points)
          ? raw.points.map((p: Record<string, unknown>) => ({
              text: String(p.text || ''),
              ...(p.icon ? { icon: String(p.icon) } : {}),
            }))
          : [],
      };

    case 'statistics':
      return {
        ...base,
        type: 'statistics',
        stats: Array.isArray(raw.stats)
          ? raw.stats.map((s: Record<string, unknown>) => ({
              label: String(s.label || ''),
              value: String(s.value || ''),
              ...(s.suffix ? { suffix: String(s.suffix) } : {}),
            }))
          : [],
      };

    case 'comparison':
      return {
        ...base,
        type: 'comparison',
        items: Array.isArray(raw.items)
          ? raw.items.map((i: Record<string, unknown>) => ({
              label: String(i.label || ''),
              values: Array.isArray(i.values) ? i.values.map(Number) : [],
            }))
          : [],
        categories: Array.isArray(raw.categories) ? raw.categories.map(String) : [],
      };

    case 'pptTitle':
      return {
        ...base,
        type: 'pptTitle',
        subtitle: String(raw.subtitle || ''),
        ...(raw.tag ? { tag: String(raw.tag) } : {}),
      };

    case 'pptContent':
      return {
        ...base,
        type: 'pptContent',
        ...(raw.subtitle ? { subtitle: String(raw.subtitle) } : {}),
        groups: Array.isArray(raw.groups)
          ? raw.groups.map((g: Record<string, unknown>) => ({
              label: String(g.label || ''),
              ...(g.highlight ? { highlight: true } : {}),
              items: Array.isArray(g.items)
                ? (g.items as Record<string, unknown>[]).map((i) => ({
                    heading: String(i.heading || ''),
                    description: String(i.description || ''),
                    ...(i.icon ? { icon: String(i.icon) } : {}),
                  }))
                : [],
            }))
          : [],
      };

    default:
      return null;
  }
}

export function parseInfographicData(raw: unknown): InfographicData {
  const obj = raw as Record<string, unknown>;

  const title = String(obj.title || 'Infographic');
  const rawScenes = Array.isArray(obj.scenes) ? obj.scenes : [];
  const scenes = rawScenes
    .map((s: unknown) => normalizeScene(s as Record<string, unknown>))
    .filter((s): s is Scene => s !== null && hasData(s));

  if (scenes.length === 0) {
    throw new Error('No valid scenes found in GPT response');
  }

  const totalDurationInFrames =
    Number(obj.totalDurationInFrames) || scenes.reduce((sum, s) => sum + s.durationInFrames, 0);

  return { title, scenes, totalDurationInFrames };
}

function hasData(scene: Scene): boolean {
  switch (scene.type) {
    case 'barChart': return scene.data.length > 0;
    case 'timeline': return scene.events.length > 0;
    case 'keyPoints': return scene.points.length > 0;
    case 'statistics': return scene.stats.length > 0;
    case 'comparison': return scene.items.length > 0;
    case 'pptTitle': return scene.title.length > 0;
    case 'pptContent': return scene.groups.length > 0;
  }
}
