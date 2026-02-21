// Remotion Root — 컴포지션 정의
import React from 'react';
import { AbsoluteFill, Composition, Sequence } from 'remotion';
import type { InfographicData } from '@/types/infographic';
import { BarChartScene } from './scenes/bar-chart-scene';
import { TimelineScene } from './scenes/timeline-scene';
import { KeyPointsScene } from './scenes/key-points-scene';
import { StatisticsScene } from './scenes/statistics-scene';
import { ComparisonScene } from './scenes/comparison-scene';

const InfographicComp: React.FC<Record<string, unknown>> = (props) => {
  const data = props.data as InfographicData;
  let currentFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {data.scenes.map((scene, index) => {
        const from = currentFrame;
        currentFrame += scene.durationInFrames;

        return (
          <Sequence key={index} from={from} durationInFrames={scene.durationInFrames}>
            {scene.type === 'barChart' && <BarChartScene scene={scene} />}
            {scene.type === 'timeline' && <TimelineScene scene={scene} />}
            {scene.type === 'keyPoints' && <KeyPointsScene scene={scene} />}
            {scene.type === 'statistics' && <StatisticsScene scene={scene} />}
            {scene.type === 'comparison' && <ComparisonScene scene={scene} />}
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
      width={1920}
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
