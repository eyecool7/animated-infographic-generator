// 바 차트 씬 — 수치 비교를 막대 그래프로 시각화
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { BarChartScene as BarChartSceneType } from '@/types/infographic';

const DEFAULT_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

interface Props {
  scene: BarChartSceneType;
}

export const BarChartScene: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const maxValue = Math.max(...scene.data.map((d) => d.value));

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

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {scene.data.map((item, index) => {
          const barDelay = 15 + index * 10;
          const barWidth = interpolate(
            frame,
            [barDelay, barDelay + 30],
            [0, (item.value / maxValue) * 100],
            { extrapolateRight: 'clamp' }
          );

          const color = item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length];

          return (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <span
                style={{
                  color: '#94a3b8',
                  fontSize: 24,
                  width: 200,
                  textAlign: 'right',
                }}
              >
                {item.label}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 40,
                  backgroundColor: '#1e293b',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${barWidth}%`,
                    height: '100%',
                    backgroundColor: color,
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: 12,
                  }}
                >
                  <span style={{ color: '#fff', fontSize: 18, fontWeight: 600 }}>
                    {barWidth > 10 ? item.value : ''}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
