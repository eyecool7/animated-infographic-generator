// 타임라인 씬 — 라인 성장 + 스프링 노드 + 글로우
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { TimelineScene as TimelineSceneType } from '@/types/infographic';
import {
  titleEntrance, springIn, staggerDelay, fadeSlideUp, sceneFadeOut, type SceneColorSystem,
} from '../lib/animation-utils';

interface Props {
  scene: TimelineSceneType;
  colors: SceneColorSystem;
}

export const TimelineScene: React.FC<Props> = ({ scene, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

  const lineHeight = interpolate(
    frame,
    [10, 10 + scene.events.length * 15],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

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

      <div style={{ position: 'relative', paddingLeft: 50 }}>
        <div
          style={{
            position: 'absolute',
            left: 19,
            top: 0,
            width: 2,
            height: `${lineHeight}%`,
            background: `linear-gradient(180deg, ${colors.accent[0]}, ${colors.accent[1]})`,
          }}
        />

        {scene.events.map((event, index) => {
          const delay = staggerDelay(index, 20, 15);
          const progress = springIn(frame, fps, delay);
          const nodeScale = springIn(frame, fps, delay + 3);
          const accentColor = colors.accent[index % colors.accent.length];

          return (
            <div
              key={index}
              style={{
                ...fadeSlideUp(progress),
                display: 'flex',
                alignItems: 'flex-start',
                gap: 28,
                marginBottom: 36,
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: -44,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  border: `2px solid ${accentColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `scale(${nodeScale})`,
                  boxShadow: `0 0 ${12 * nodeScale}px ${accentColor}40`,
                  marginTop: 4,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: accentColor }} />
              </div>

              <div>
                <span
                  style={{
                    color: accentColor,
                    fontSize: 28,
                    fontWeight: 700,
                    display: 'block',
                    marginBottom: 6,
                  }}
                >
                  {event.year}
                </span>
                <span style={{ color: colors.body, fontSize: 22, lineHeight: 1.4 }}>
                  {event.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
