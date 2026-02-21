// 메인 인포그래픽 영상 컴포넌트 — 씬 순서대로 렌더링 + 크로스 디졸브 + 팔레트
import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import type { InfographicData } from '@/types/infographic';
import { BarChartScene } from './scenes/bar-chart-scene';
import { TimelineScene } from './scenes/timeline-scene';
import { KeyPointsScene } from './scenes/key-points-scene';
import { StatisticsScene } from './scenes/statistics-scene';
import { ComparisonScene } from './scenes/comparison-scene';
import { PptTitleSlide } from './scenes/ppt-title-slide';
import { PptContentSlide } from './scenes/ppt-content-slide';
import { buildSceneColors } from './lib/animation-utils';

const OVERLAP = 15;

interface Props {
  data: InfographicData;
}

export const InfographicVideo: React.FC<Props> = ({ data }) => {
  const colors = useMemo(() => buildSceneColors(data.colorPalette), [data.colorPalette]);

  let currentFrame = 0;

  return (
    <AbsoluteFill>
      {/* Static linear gradient background */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${colors.background} 0%, ${colors.surface} 50%, ${colors.background} 100%)`,
        }}
      />

      {/* Scenes with overlap transitions */}
      {data.scenes.map((scene, index) => {
        const from = currentFrame;
        currentFrame +=
          scene.durationInFrames - (index < data.scenes.length - 1 ? OVERLAP : 0);

        return (
          <Sequence key={index} from={from} durationInFrames={scene.durationInFrames}>
            {scene.type === 'barChart' && <BarChartScene scene={scene} colors={colors} />}
            {scene.type === 'timeline' && <TimelineScene scene={scene} colors={colors} />}
            {scene.type === 'keyPoints' && <KeyPointsScene scene={scene} colors={colors} />}
            {scene.type === 'statistics' && <StatisticsScene scene={scene} colors={colors} />}
            {scene.type === 'comparison' && <ComparisonScene scene={scene} colors={colors} />}
            {scene.type === 'pptTitle' && <PptTitleSlide scene={scene} colors={colors} totalScenes={data.scenes.length} sceneIndex={index} />}
            {scene.type === 'pptContent' && <PptContentSlide scene={scene} colors={colors} totalScenes={data.scenes.length} sceneIndex={index} />}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
