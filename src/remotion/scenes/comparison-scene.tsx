// 비교 씬 — 스프링 바 + 그라데이션 + 범례 애니메이션
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { ComparisonScene as ComparisonSceneType } from '@/types/infographic';
import {
  titleEntrance, springIn, animateBar, staggerDelay, countUp, sceneFadeOut, type SceneColorSystem,
} from '../lib/animation-utils';

interface Props {
  scene: ComparisonSceneType;
  colors: SceneColorSystem;
}

export const ComparisonScene: React.FC<Props> = ({ scene, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

  const allValues = scene.items.flatMap((item) => item.values);
  const maxValue = Math.max(...allValues);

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
      <h2 style={{ ...titleEntrance(frame, fps), color: colors.title, fontSize: 48, fontWeight: 700, marginBottom: 40 }}>
        {scene.title}
      </h2>

      <div style={{ display: 'flex', gap: 20, marginBottom: 28 }}>
        {scene.categories.map((cat, i) => {
          const legendProgress = springIn(frame, fps, 8 + i * 6);
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: legendProgress,
                transform: `translateY(${(1 - legendProgress) * 10}px)`,
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 4,
                  background: colors.gradients[i % colors.gradients.length],
                }}
              />
              <span style={{ color: colors.muted, fontSize: 18 }}>{cat}</span>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {scene.items.map((item, index) => {
          const delay = staggerDelay(index, 20, 12);

          return (
            <div key={index}>
              <span style={{ color: colors.body, fontSize: 22, fontWeight: 500, marginBottom: 8, display: 'block' }}>
                {item.label}
              </span>
              <div style={{ display: 'flex', gap: 10 }}>
                {item.values.map((value, vIndex) => {
                  const barDelay = delay + vIndex * 5;
                  const barWidth = animateBar(frame, fps, (value / maxValue) * 100, barDelay);
                  const displayValue = countUp(frame, value, barDelay, 30);
                  const gradient = colors.gradients[vIndex % colors.gradients.length];

                  return (
                    <div
                      key={vIndex}
                      style={{
                        flex: 1,
                        height: 36,
                        backgroundColor: colors.surface,
                        borderRadius: 8,
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${barWidth}%`,
                          height: '100%',
                          background: gradient,
                          borderRadius: 8,
                          display: 'flex',
                          alignItems: 'center',
                          paddingLeft: 10,
                        }}
                      >
                        {barWidth > 15 && (
                          <span style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>
                            {displayValue}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {index < scene.items.length - 1 && (
                <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.04)', marginTop: 24 }} />
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
