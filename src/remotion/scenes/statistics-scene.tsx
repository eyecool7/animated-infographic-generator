// 통계 씬 — 카운트업 + SVG 링 차트 + 스프링 입장
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { StatisticsScene as StatisticsSceneType } from '@/types/infographic';
import {
  titleEntrance, springIn, staggerDelay, fadeScaleIn, countUp, sceneFadeOut, type SceneColorSystem,
} from '../lib/animation-utils';

interface Props {
  scene: StatisticsSceneType;
  colors: SceneColorSystem;
}

function parseNumericValue(value: string): { prefix: string; num: number; decimal: number; suffix: string } {
  const match = value.match(/^([^\d]*?)([\d,.]+)(.*)$/);
  if (!match) return { prefix: '', num: 0, decimal: 0, suffix: value };
  const numStr = match[2].replace(/,/g, '');
  const dotIndex = numStr.indexOf('.');
  const decimal = dotIndex >= 0 ? numStr.length - dotIndex - 1 : 0;
  return { prefix: match[1], num: parseFloat(numStr) || 0, decimal, suffix: match[3] };
}

export const StatisticsScene: React.FC<Props> = ({ scene, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

  const columns = scene.stats.length <= 2 ? scene.stats.length : scene.stats.length <= 4 ? 2 : 3;

  return (
    <AbsoluteFill
      style={{
        padding: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <h2 style={{ ...titleEntrance(frame, fps), color: colors.title, fontSize: 48, fontWeight: 700, marginBottom: 60 }}>
        {scene.title}
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: 36,
          justifyContent: 'center',
        }}
      >
        {scene.stats.map((stat, index) => {
          const delay = staggerDelay(index, 20, 12);
          const progress = springIn(frame, fps, delay);
          const ringProgress = springIn(frame, fps, delay + 8);
          const accentColor = colors.accent[index % colors.accent.length];
          const gradient = colors.gradients[index % colors.gradients.length];

          const parsed = parseNumericValue(stat.value);
          const animatedNum = countUp(frame, parsed.num * Math.pow(10, parsed.decimal), delay, 40) / Math.pow(10, parsed.decimal);
          const displayValue = parsed.num > 0
            ? `${parsed.prefix}${animatedNum.toFixed(parsed.decimal)}${parsed.suffix}`
            : stat.value;

          const radius = 44;
          const circumference = 2 * Math.PI * radius;
          const dashOffset = circumference * (1 - ringProgress * 0.75);

          return (
            <div
              key={index}
              style={{
                ...fadeScaleIn(progress),
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                padding: '36px 48px',
                backgroundColor: colors.surface,
                borderRadius: 20,
                borderTop: `3px solid ${accentColor}`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
              }}
            >
              <svg
                width="100"
                height="100"
                style={{ position: 'absolute', top: -8, right: -8, opacity: 0.15 }}
              >
                <circle
                  cx="50" cy="50" r={radius}
                  stroke={accentColor}
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>

              <span
                style={{
                  background: gradient,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: 56,
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {displayValue}
                {stat.suffix && (
                  <span style={{ fontSize: 32 }}>{stat.suffix}</span>
                )}
              </span>
              <span style={{ color: colors.muted, fontSize: 20 }}>{stat.label}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
