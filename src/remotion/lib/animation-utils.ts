// Remotion 애니메이션 유틸리티 — 공통 스프링/이징/전환 함수
import type React from 'react';
import { spring, interpolate } from 'remotion';

// 팔레트/컬러 시스템은 서버에서도 사용 가능하도록 별도 파일에서 재export
export {
  COLOR_PALETTES,
  SCENE_COLORS,
  buildSceneColors,
  pickRandomPalette,
  type SceneColorSystem,
  type ColorPalette,
} from '@/lib/color-palettes';

// --- Spring 입장 애니메이션 ---
export function springIn(frame: number, fps: number, delay: number = 0): number {
  if (frame < delay) return 0;
  return spring({ frame: frame - delay, fps, config: { damping: 12, mass: 0.5 }, durationInFrames: 30 });
}

// --- 아이템별 지연 계산 ---
export function staggerDelay(index: number, baseDelay: number = 20, gap: number = 8): number {
  return baseDelay + index * gap;
}

// --- 입장 스타일 빌더 ---
export function fadeSlideUp(progress: number, distance: number = 30): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * distance}px)`,
  };
}

export function fadeSlideLeft(progress: number, distance: number = 40): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateX(${-(1 - progress) * distance}px)`,
  };
}

export function fadeScaleIn(progress: number, startScale: number = 0.8): React.CSSProperties {
  const scale = startScale + progress * (1 - startScale);
  return {
    opacity: progress,
    transform: `scale(${scale})`,
  };
}

// --- 숫자 카운트업 (easeOutCubic) ---
export function countUp(frame: number, target: number, delay: number = 20, duration: number = 40): number {
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const eased = 1 - Math.pow(1 - progress, 3);
  return Math.round(eased * target);
}

// --- 스프링 기반 바 너비 ---
export function animateBar(frame: number, fps: number, targetPercent: number, delay: number): number {
  if (frame < delay) return 0;
  const progress = spring({ frame: frame - delay, fps, config: { damping: 15, mass: 0.8 }, durationInFrames: 35 });
  return progress * targetPercent;
}

// --- 씬 페이드아웃 (크로스 디졸브용) ---
export function sceneFadeOut(frame: number, durationInFrames: number, fadeFrames: number = 15): number {
  return interpolate(frame, [durationInFrames - fadeFrames, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

// --- 타이틀 입장 (5개 씬 공통) ---
export function titleEntrance(frame: number, fps: number): React.CSSProperties {
  const progress = springIn(frame, fps, 0);
  return {
    opacity: progress,
    transform: `translateY(${(1 - progress) * -20}px)`,
  };
}
