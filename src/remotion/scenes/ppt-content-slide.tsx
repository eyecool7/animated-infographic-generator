// PPT 콘텐츠 슬라이드 — 1:1, 팔레트 적응형, 사이드바이사이드 카드, PICK 뱃지, 푸터
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { PptContentScene } from '@/types/infographic';
import { springIn, staggerDelay, sceneFadeOut, type SceneColorSystem } from '../lib/animation-utils';

interface Props {
  scene: PptContentScene;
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

export const PptContentSlide: React.FC<Props> = ({ scene, colors, totalScenes, sceneIndex }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeOut = sceneFadeOut(frame, scene.durationInFrames);

  const titleProgress = springIn(frame, fps, 5);
  const subtitleProgress = springIn(frame, fps, 10);
  const footerProgress = springIn(frame, fps, 35);

  // 팔레트 기반 색상
  const bgColor = colors.title;            // highlight (보통 가장 밝음)
  const darkColor = colors.background;     // dark (가장 어두움)
  const accentColor = colors.accent[0];    // bright (액센트)
  const midColor = colors.surface;         // mid

  const bgIsLight = isLightColor(bgColor);
  const slideBg = bgIsLight ? bgColor : darkColor;
  const slideText = bgIsLight ? darkColor : bgColor;
  const textSecondary = bgIsLight ? `${darkColor}88` : `${bgColor}88`;
  const textMuted = bgIsLight ? `${darkColor}55` : `${bgColor}55`;

  // 하이라이트 카드 색상 — 배경과 대비되는 색
  const highlightBg = bgIsLight ? darkColor : accentColor;
  const highlightText = bgIsLight ? bgColor : darkColor;
  const highlightSub = bgIsLight ? `${bgColor}aa` : `${darkColor}88`;

  // 일반 카드 — 배경보다 약간 밝거나 어두운 반투명
  const normalCardBg = bgIsLight ? '#ffffff' : `${midColor}`;
  const normalCardBorder = bgIsLight ? `${darkColor}18` : `${bgColor}18`;

  const pageNum = `${String(sceneIndex + 1).padStart(2, '0')} / ${String(totalScenes).padStart(2, '0')}`;
  const isSideBySide = scene.groups.length === 2;

  return (
    <AbsoluteFill style={{ backgroundColor: slideBg, opacity: fadeOut }}>
      <div style={{ padding: '56px 64px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Page number top-right */}
        <div
          style={{
            position: 'absolute',
            top: 56,
            right: 64,
            color: textMuted,
            fontSize: 20,
            fontWeight: 500,
            opacity: titleProgress,
            letterSpacing: '0.08em',
          }}
        >
          {pageNum}
        </div>

        {/* Title */}
        <h2
          style={{
            color: slideText,
            fontSize: 50,
            fontWeight: 900,
            letterSpacing: '-0.01em',
            marginBottom: 8,
            opacity: titleProgress,
            transform: `translateY(${(1 - titleProgress) * 16}px)`,
          }}
        >
          {scene.title}
        </h2>

        {/* Subtitle */}
        {scene.subtitle && (
          <p
            style={{
              color: textSecondary,
              fontSize: 24,
              marginBottom: 0,
              opacity: subtitleProgress,
            }}
          >
            {scene.subtitle}
          </p>
        )}

        <div style={{ height: 36 }} />

        {/* Cards — side by side or stacked */}
        <div
          style={{
            display: 'flex',
            flexDirection: isSideBySide ? 'row' : 'column',
            gap: isSideBySide ? 24 : 20,
            flex: 1,
            alignItems: 'stretch',
          }}
        >
          {scene.groups.map((group, gIndex) => {
            const delay = staggerDelay(gIndex, 12, 10);
            const cardProgress = springIn(frame, fps, delay);
            const isHighlighted = group.highlight;

            return (
              <div
                key={gIndex}
                style={{
                  flex: isSideBySide ? 1 : undefined,
                  borderRadius: 20,
                  border: isHighlighted ? 'none' : `2px solid ${normalCardBorder}`,
                  backgroundColor: isHighlighted ? highlightBg : normalCardBg,
                  padding: '32px 32px',
                  position: 'relative',
                  opacity: cardProgress,
                  transform: `translateY(${(1 - cardProgress) * 24}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* PICK badge for highlighted */}
                {isHighlighted && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -14,
                      right: 24,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: accentColor,
                        color: isLightColor(accentColor) ? darkColor : '#fff',
                        fontSize: 14,
                        fontWeight: 800,
                        padding: '5px 16px',
                        borderRadius: 12,
                        letterSpacing: '0.04em',
                      }}
                    >
                      PICK
                    </span>
                  </div>
                )}

                {/* Group label */}
                <div
                  style={{
                    color: isHighlighted ? highlightText : slideText,
                    fontSize: 28,
                    fontWeight: 800,
                    marginBottom: 22,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {group.label}
                </div>

                {/* Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
                  {group.items.map((item, iIndex) => {
                    const itemDelay = delay + staggerDelay(iIndex, 6, 4);
                    const itemProgress = springIn(frame, fps, itemDelay);

                    return (
                      <div
                        key={iIndex}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 14,
                          opacity: itemProgress,
                          transform: `translateX(${(1 - itemProgress) * 16}px)`,
                        }}
                      >
                        {/* Bullet/number indicator */}
                        {isHighlighted ? (
                          <span
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: '50%',
                              backgroundColor: `${highlightText}22`,
                              color: highlightText,
                              fontSize: 16,
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              marginTop: 2,
                            }}
                          >
                            {iIndex + 1}
                          </span>
                        ) : (
                          <span
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: '50%',
                              backgroundColor: accentColor,
                              flexShrink: 0,
                              marginTop: 10,
                            }}
                          />
                        )}

                        <div>
                          <span
                            style={{
                              color: isHighlighted ? highlightText : slideText,
                              fontSize: 23,
                              fontWeight: 700,
                              lineHeight: 1.35,
                            }}
                          >
                            {item.heading}
                          </span>
                          {item.description && (
                            <div
                              style={{
                                color: isHighlighted ? highlightSub : textSecondary,
                                fontSize: 19,
                                lineHeight: 1.45,
                                marginTop: 4,
                              }}
                            >
                              {item.description}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ height: 20 }} />

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `1px solid ${textMuted}`,
            paddingTop: 16,
            opacity: footerProgress * 0.45,
          }}
        >
          <span style={{ color: textMuted, fontSize: 15, fontWeight: 600 }}>Animated Infographic</span>
          <span style={{ color: textMuted, fontSize: 14 }}>AI Generated</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
