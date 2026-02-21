// 바 차트 씬 — 스프링 애니메이션 + 그라데이션 바 + 카운트업
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { BarChartScene as BarChartSceneType } from '@/types/infographic';
import {
  titleEntrance, animateBar, countUp, staggerDelay, sceneFadeOut, type SceneColorSystem,
} from '../lib/animation-utils';

interface Props {
  scene: BarChartSceneType;
  colors: SceneColorSystem;
}

export const BarChartScene: React.FC<Props> = ({ scene, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxValue = Math.max(...scene.data.map((d) => d.value));
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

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
      <h2 style={{ ...titleEntrance(frame, fps), color: colors.title, fontSize: 48, fontWeight: 700, marginBottom: 60 }}>
        {scene.title}
      </h2>

      {/* Gridlines */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {[25, 50, 75, 100].map((pct) => (
          <div
            key={pct}
            style={{
              position: 'absolute',
              left: 220,
              top: 0,
              bottom: 0,
              width: 1,
              borderLeft: '1px dashed rgba(148,163,184,0.1)',
              marginLeft: `${(pct / 100) * 80}%`,
            }}
          />
        ))}

        {scene.data.map((item, index) => {
          const delay = staggerDelay(index, 15, 10);
          const barWidth = animateBar(frame, fps, (item.value / maxValue) * 100, delay);
          const displayValue = countUp(frame, item.value, delay, 35);
          const gradient = colors.gradients[index % colors.gradients.length];

          return (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 200, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                <span style={{ color: colors.body, fontSize: 22 }}>{item.label}</span>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: gradient, flexShrink: 0 }} />
              </div>

              <div style={{ flex: 1, height: 44, backgroundColor: colors.surface, borderRadius: 10, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${barWidth}%`,
                    height: '100%',
                    background: gradient,
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: 14,
                  }}
                >
                  {barWidth > 12 && (
                    <span style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>
                      {displayValue}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
