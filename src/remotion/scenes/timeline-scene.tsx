// 타임라인 씬 — 시간순 이벤트를 타임라인으로 시각화
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { TimelineScene as TimelineSceneType } from '@/types/infographic';

interface Props {
  scene: TimelineSceneType;
}

export const TimelineScene: React.FC<Props> = ({ scene }) => {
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

      <div style={{ position: 'relative', paddingLeft: 40 }}>
        <div
          style={{
            position: 'absolute',
            left: 15,
            top: 0,
            bottom: 0,
            width: 2,
            backgroundColor: '#3b82f6',
          }}
        />

        {scene.events.map((event, index) => {
          const delay = 20 + index * 15;
          const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const translateY = interpolate(frame, [delay, delay + 15], [20, 0], {
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 24,
                marginBottom: 32,
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 8,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  backgroundColor: '#3b82f6',
                  marginTop: 4,
                }}
              />
              <div>
                <span
                  style={{
                    color: '#3b82f6',
                    fontSize: 28,
                    fontWeight: 700,
                    display: 'block',
                    marginBottom: 4,
                  }}
                >
                  {event.year}
                </span>
                <span style={{ color: '#cbd5e1', fontSize: 22 }}>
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
