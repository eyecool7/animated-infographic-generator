// 통계 씬 — 핵심 수치를 카운트업 애니메이션으로 시각화
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { StatisticsScene as StatisticsSceneType } from '@/types/infographic';

interface Props {
  scene: StatisticsSceneType;
}

export const StatisticsScene: React.FC<Props> = ({ scene }) => {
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
        alignItems: 'center',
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

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 48,
          justifyContent: 'center',
        }}
      >
        {scene.stats.map((stat, index) => {
          const delay = 20 + index * 12;
          const scale = interpolate(frame, [delay, delay + 20], [0.5, 1], {
            extrapolateRight: 'clamp',
          });
          const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                padding: '32px 48px',
                backgroundColor: '#1e293b',
                borderRadius: 16,
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              <span
                style={{
                  color: '#3b82f6',
                  fontSize: 56,
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {stat.value}
                {stat.suffix && (
                  <span style={{ fontSize: 32 }}>{stat.suffix}</span>
                )}
              </span>
              <span style={{ color: '#94a3b8', fontSize: 20 }}>{stat.label}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
