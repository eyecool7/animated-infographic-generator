// Remotion Root — 컴포지션 정의 (MP4 렌더링용)
import React, { useMemo } from 'react';
import { AbsoluteFill, Composition, Sequence } from 'remotion';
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

const InfographicComp: React.FC<Record<string, unknown>> = (props) => {
  const data = props.data as InfographicData;
  const colors = useMemo(() => buildSceneColors(data.colorPalette), [data.colorPalette]);

  let currentFrame = 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(135deg, ${colors.background} 0%, ${colors.surface} 50%, ${colors.background} 100%)`,
        }}
      />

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

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Infographic"
      component={InfographicComp}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1080}
      defaultProps={{
        data: {
          title: 'Sample Infographic',
          scenes: [],
          totalDurationInFrames: 300,
        },
      }}
      calculateMetadata={({ props }) => ({
        durationInFrames:
          (props.data as InfographicData)?.totalDurationInFrames || 300,
      })}
    />
  );
};
