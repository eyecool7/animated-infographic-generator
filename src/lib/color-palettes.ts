// ColorHunt 팔레트 시스템 — 서버/클라이언트 공용 (remotion 의존 없음)

// =================================================================
// ColorHunt 팔레트
// 각 팔레트: [dark, mid, bright, highlight] 4색 조합
// https://colorhunt.co/ 인기 팔레트 기반 큐레이션
// =================================================================

export const COLOR_PALETTES = [
  { name: 'Midnight Teal', colors: ['#222831', '#393E46', '#00ADB5', '#EEEEEE'] },
  { name: 'Neon Noir', colors: ['#1A1A2E', '#16213E', '#0F3460', '#E94560'] },
  { name: 'Deep Ocean', colors: ['#1B262C', '#0F4C75', '#3282B8', '#BBE1FA'] },
  { name: 'Gold Rush', colors: ['#303841', '#3A4750', '#F6C90E', '#EEEEEE'] },
  { name: 'Warm Sunset', colors: ['#2D4059', '#EA5455', '#F07B3F', '#FFD460'] },
  { name: 'Berry Night', colors: ['#2B2E4A', '#E84545', '#903749', '#53354A'] },
  { name: 'Cyber Punk', colors: ['#252A34', '#08D9D6', '#FF2E63', '#EAEAEA'] },
  { name: 'Steel Blue', colors: ['#27374D', '#526D82', '#9DB2BF', '#DDE6ED'] },
  { name: 'Forest Deep', colors: ['#2C3333', '#2E4F4F', '#0E8388', '#CBE4DE'] },
  { name: 'Vivid Pop', colors: ['#364F6B', '#3FC1C9', '#F5F5F5', '#FC5185'] },
  { name: 'Purple Dream', colors: ['#2D033B', '#810CA8', '#C147E9', '#E5B8F4'] },
  { name: 'Emerald Glow', colors: ['#1A3C40', '#1FAB89', '#62D2A2', '#9DF3C4'] },
  { name: 'Coral Blue', colors: ['#1B2430', '#51557E', '#816797', '#D6D5A8'] },
  { name: 'Crimson Mono', colors: ['#0F0E0E', '#2D2D2D', '#FF2E63', '#EAEAEA'] },
  { name: 'Lavender Night', colors: ['#1F1D36', '#3F3351', '#864879', '#E9A6A6'] },
  { name: 'Mint Fresh', colors: ['#1B2021', '#30475E', '#00B7C2', '#E8F0F2'] },
  { name: 'Amber Navy', colors: ['#0B1E33', '#1B3A5C', '#F0A500', '#E6D5B8'] },
  { name: 'Electric Blue', colors: ['#000000', '#14213D', '#FCA311', '#E5E5E5'] },
  { name: 'Rose Gold', colors: ['#2B2024', '#805E73', '#C9B1BD', '#F2D7D9'] },
  { name: 'Tropical Vibes', colors: ['#0B3954', '#087E8B', '#BFD7EA', '#FF5A5F'] },
] as const;

export type ColorPalette = (typeof COLOR_PALETTES)[number]['colors'];

// --- 씬 컬러 시스템 인터페이스 ---
export interface SceneColorSystem {
  background: string;
  surface: string;
  surfaceLight: string;
  title: string;
  body: string;
  muted: string;
  accent: string[];
  gradients: string[];
}

// 밝기 조절 헬퍼 (hex 기반)
function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xFF) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xFF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xFF) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

// 기본 컬러 (팔레트 없을 때 폴백)
const DEFAULT_SCENE_COLORS: SceneColorSystem = {
  background: '#0f172a',
  surface: '#1e293b',
  surfaceLight: '#334155',
  title: '#f8fafc',
  body: '#e2e8f0',
  muted: '#94a3b8',
  accent: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'],
  gradients: [
    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    'linear-gradient(135deg, #10b981, #06b6d4)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #ec4899, #8b5cf6)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #ef4444, #f59e0b)',
  ],
};

// 하위 호환을 위한 기본 export
export const SCENE_COLORS = DEFAULT_SCENE_COLORS;

// --- 팔레트에서 씬 컬러 시스템 빌드 ---
export function buildSceneColors(palette?: readonly string[]): SceneColorSystem {
  if (!palette || palette.length < 4) {
    return DEFAULT_SCENE_COLORS;
  }

  const [dark, mid, bright, highlight] = palette;

  return {
    background: dark,
    surface: mid,
    surfaceLight: adjustBrightness(mid, 20),
    title: highlight,
    body: adjustBrightness(highlight, -15),
    muted: adjustBrightness(mid, 40),
    accent: [bright, highlight, adjustBrightness(bright, 20), adjustBrightness(highlight, -30), mid, bright, highlight],
    gradients: [
      `linear-gradient(135deg, ${bright}, ${highlight})`,
      `linear-gradient(135deg, ${mid}, ${bright})`,
      `linear-gradient(135deg, ${highlight}, ${bright})`,
      `linear-gradient(135deg, ${bright}, ${mid})`,
      `linear-gradient(135deg, ${adjustBrightness(bright, 15)}, ${highlight})`,
      `linear-gradient(135deg, ${highlight}, ${adjustBrightness(mid, 30)})`,
    ],
  };
}

// --- 랜덤 팔레트 선택 ---
export function pickRandomPalette(): { name: string; colors: readonly string[] } {
  const index = Math.floor(Math.random() * COLOR_PALETTES.length);
  return COLOR_PALETTES[index];
}
