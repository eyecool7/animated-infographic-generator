// 비디오 프리뷰 컴포넌트 — Remotion Player로 실시간 미리보기
'use client';

import { Player } from '@remotion/player';
import { InfographicVideo } from '@/remotion/infographic-video';
import type { InfographicData } from '@/types/infographic';

interface VideoPreviewProps {
  data: InfographicData;
}

export function VideoPreview({ data }: VideoPreviewProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
      <div className="aspect-video">
        <Player
          component={InfographicVideo}
          inputProps={{ data }}
          durationInFrames={data.totalDurationInFrames}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{ width: '100%', height: '100%' }}
          controls
          autoPlay
          loop
        />
      </div>
    </div>
  );
}
