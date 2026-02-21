// 키 포인트 씬 — 핵심 내용을 리스트로 시각화
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { KeyPointsScene as KeyPointsSceneType } from '@/types/infographic';

interface Props {
  scene: KeyPointsSceneType;
}

export const KeyPointsScene: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        padding: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <h2
        style={{
          color: '#f8fafc',
          fontSize: 48,
          fontWeight: 700,
          marginBottom: 60,
          opacity: titleOpacity,
        }}
      >
        {scene.title}
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {scene.points.map((point, index) => {
          const delay = 20 + index * 12;
          const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const translateX = interpolate(frame, [delay, delay + 15], [-40, 0], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                opacity,
                transform: `translateX(${translateX}px)`,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {point.icon || '•'}
              </div>
              <span style={{ color: '#e2e8f0', fontSize: 26 }}>{point.text}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
