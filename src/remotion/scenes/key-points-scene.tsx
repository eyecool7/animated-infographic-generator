// 키 포인트 씬 — 카드 레이아웃 + 스프링 입장 + 인덱스 뱃지
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { KeyPointsScene as KeyPointsSceneType } from '@/types/infographic';
import {
  titleEntrance, springIn, staggerDelay, fadeSlideLeft, sceneFadeOut, type SceneColorSystem,
} from '../lib/animation-utils';

interface Props {
  scene: KeyPointsSceneType;
  colors: SceneColorSystem;
}

export const KeyPointsScene: React.FC<Props> = ({ scene, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);
  const useGrid = scene.points.length >= 4;

  return (
    <AbsoluteFill
      style={{
        padding: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: fadeOut,
      }}
    >
      <h2 style={{ ...titleEntrance(frame, fps), color: colors.title, fontSize: 48, fontWeight: 700, marginBottom: 50 }}>
        {scene.title}
      </h2>

      <div
        style={{
          display: useGrid ? 'grid' : 'flex',
          ...(useGrid
            ? { gridTemplateColumns: '1fr 1fr', gap: 24 }
            : { flexDirection: 'column' as const, gap: 24 }),
        }}
      >
        {scene.points.map((point, index) => {
          const delay = staggerDelay(index, 20, 10);
          const progress = springIn(frame, fps, delay);
          const iconProgress = springIn(frame, fps, delay + 5);
          const gradient = colors.gradients[index % colors.gradients.length];

          return (
            <div
              key={index}
              style={{
                ...fadeSlideLeft(progress, 30),
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: 24,
                backgroundColor: colors.surface,
                borderRadius: 16,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 16,
                  color: colors.muted,
                  fontSize: 14,
                  fontWeight: 600,
                  opacity: 0.4,
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  flexShrink: 0,
                  transform: `scale(${iconProgress})`,
                }}
              >
                {point.icon || '→'}
              </div>

              <span style={{ color: colors.body, fontSize: 24, lineHeight: 1.4 }}>
                {point.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
