// 메인 인포그래픽 영상 컴포넌트 — 씬을 순서대로 렌더링
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import type { InfographicData } from '@/types/infographic';
import { BarChartScene } from './scenes/bar-chart-scene';
import { TimelineScene } from './scenes/timeline-scene';
import { KeyPointsScene } from './scenes/key-points-scene';
import { StatisticsScene } from './scenes/statistics-scene';
import { ComparisonScene } from './scenes/comparison-scene';

interface Props {
  data: InfographicData;
}

export const InfographicVideo: React.FC<Props> = ({ data }) => {
  let currentFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {data.scenes.map((scene, index) => {
        const from = currentFrame;
        currentFrame += scene.durationInFrames;

        return (
          <Sequence
            key={index}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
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
