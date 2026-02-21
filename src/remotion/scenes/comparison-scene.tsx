// 비교 씬 — 여러 항목을 카테고리별로 비교 시각화
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { ComparisonScene as ComparisonSceneType } from '@/types/infographic';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

interface Props {
  scene: ComparisonSceneType;
}

export const ComparisonScene: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const allValues = scene.items.flatMap((item) => item.values);
  const maxValue = Math.max(...allValues);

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
          marginBottom: 40,
          opacity: titleOpacity,
        }}
      >
        {scene.title}
      </h2>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        {scene.categories.map((cat, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                backgroundColor: COLORS[i % COLORS.length],
              }}
            />
            <span style={{ color: '#94a3b8', fontSize: 18 }}>{cat}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {scene.items.map((item, index) => {
          const delay = 20 + index * 12;

          return (
            <div key={index}>
              <span style={{ color: '#cbd5e1', fontSize: 22, marginBottom: 8, display: 'block' }}>
                {item.label}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                {item.values.map((value, vIndex) => {
                  const barWidth = interpolate(
                    frame,
                    [delay + vIndex * 5, delay + vIndex * 5 + 25],
                    [0, (value / maxValue) * 100],
                    { extrapolateRight: 'clamp' }
                  );

                  return (
                    <div
                      key={vIndex}
                      style={{
                        flex: 1,
                        height: 32,
                        backgroundColor: '#1e293b',
                        borderRadius: 6,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: '100%',
                          backgroundColor: COLORS[vIndex % COLORS.length],
                          borderRadius: 6,
                          display: 'flex',
                          alignItems: 'center',
                          paddingLeft: 8,
                        }}
                      >
                        <span style={{ color: '#fff', fontSize: 14, fontWeight: 600 }}>
                          {barWidth > 15 ? value : ''}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
