// PPT 타이틀 슬라이드 — 1:1 비율, 팔레트 적응형 배경, 태그 + 대형 제목 + 서브타이틀
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PptTitleScene } from '@/types/infographic';
import { springIn, sceneFadeOut, type SceneColorSystem } from '../lib/animation-utils';

interface Props {
  scene: PptTitleScene;
  colors: SceneColorSystem;
  totalScenes: number;
  sceneIndex: number;
}

// 밝기 판별 — 밝으면 true
function isLightColor(hex: string): boolean {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return (r * 299 + g * 587 + b * 114) / 1000 > 140;
}

export const PptTitleSlide: React.FC<Props> = ({ scene, colors, totalScenes, sceneIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

  const tagProgress = springIn(frame, fps, 5);
  const titleProgress = springIn(frame, fps, 12);
  const lineProgress = springIn(frame, fps, 18);
  const subtitleProgress = springIn(frame, fps, 22);
  const footerProgress = springIn(frame, fps, 30);

  // 팔레트 기반 색상 — highlight(밝은색)을 배경, background(어두운색)을 텍스트로
  const bgColor = colors.title;            // highlight (보통 가장 밝음)
  const darkColor = colors.background;     // dark (가장 어두움)
  const accentColor = colors.accent[0];    // bright (액센트)
  const midColor = colors.surface;         // mid

  // 배경이 밝은지 판단해서 텍스트 색상 결정
  const bgIsLight = isLightColor(bgColor);
  const textPrimary = bgIsLight ? darkColor : bgColor;
  const textSecondary = bgIsLight ? `${darkColor}99` : `${bgColor}99`;
  const textMuted = bgIsLight ? `${darkColor}55` : `${bgColor}55`;
  const slideBg = bgIsLight ? bgColor : darkColor;
  const slideText = bgIsLight ? darkColor : bgColor;

  const pageNum = `${String(sceneIndex + 1).padStart(2, '0')} / ${String(totalScenes).padStart(2, '0')}`;

  return (
    <AbsoluteFill style={{ backgroundColor: slideBg, opacity: fadeOut }}>
      <div style={{ padding: '64px 72px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top row: tag + page number */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 48,
            opacity: tagProgress,
            transform: `translateY(${(1 - tagProgress) * -12}px)`,
          }}
        >
          {scene.tag ? (
            <div
              style={{
                backgroundColor: slideText,
                color: slideBg,
                fontSize: 20,
                fontWeight: 700,
                padding: '10px 24px',
                borderRadius: 22,
                letterSpacing: '0.02em',
              }}
            >
              {scene.tag}
            </div>
          ) : (
            <div />
          )}
          <span style={{ color: textMuted, fontSize: 20, fontWeight: 500, letterSpacing: '0.08em' }}>
            {pageNum}
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            color: slideText,
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: 28,
            opacity: titleProgress,
            transform: `translateY(${(1 - titleProgress) * 20}px)`,
          }}
        >
          {scene.title}
        </h1>

        {/* Accent line */}
        <div
          style={{
            width: `${lineProgress * 100}px`,
            height: 4,
            borderRadius: 2,
            backgroundColor: accentColor,
            marginBottom: 28,
          }}
        />

        {/* Subtitle */}
        <p
          style={{
            color: textSecondary,
            fontSize: 30,
            lineHeight: 1.65,
            maxWidth: 900,
            opacity: subtitleProgress,
            transform: `translateY(${(1 - subtitleProgress) * 12}px)`,
          }}
        >
          {scene.subtitle}
        </p>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `1px solid ${textMuted}`,
            paddingTop: 18,
            opacity: footerProgress * 0.5,
          }}
        >
          <span style={{ color: textMuted, fontSize: 16, fontWeight: 600 }}>Animated Infographic</span>
          <span style={{ color: textMuted, fontSize: 15 }}>AI Generated</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
