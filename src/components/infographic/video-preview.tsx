// 비디오 프리뷰 컴포넌트 — 모니터 프레임 + Remotion Player
'use client';

import { Player } from '@remotion/player';
import { InfographicVideo } from '@/remotion/infographic-video';
import type { InfographicData } from '@/types/infographic';

interface VideoPreviewProps {
  data: InfographicData;
}

export function VideoPreview({ data }: VideoPreviewProps) {
  const durationSec = Math.round(data.totalDurationInFrames / 30);

  return (
    <div>
      {/* Info bar */}
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-sm font-medium text-slate-300">{data.title}</h2>
        <div className="flex items-center gap-3">
          {data.colorPalette && (
            <div className="flex items-center gap-1.5">
              {data.colorPalette.map((color, i) => (
                <div
                  key={i}
                  className="h-3.5 w-3.5 rounded-sm border border-white/10"
                  style={{ backgroundColor: color }}
                  title={data.paletteName || 'Custom'}
                />
              ))}
              {data.paletteName && (
                <span className="ml-1 text-xs text-slate-500">{data.paletteName}</span>
              )}
            </div>
          )}
          <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs text-slate-400 font-mono">
            {durationSec}s · {data.scenes.length} scenes
          </span>
        </div>
      </div>

      {/* Monitor frame */}
      <div className="rounded-xl bg-slate-900/80 border border-white/[0.08] shadow-2xl shadow-black/50 overflow-hidden">
        <div className="aspect-square mx-auto max-w-[640px]">
          <Player
            component={InfographicVideo}
            inputProps={{ data }}
            durationInFrames={data.totalDurationInFrames}
            fps={30}
            compositionWidth={1080}
            compositionHeight={1080}
            style={{ width: '100%', height: '100%' }}
            controls
            autoPlay
            loop
          />
        </div>
      </div>

      {/* Reflection effect */}
      <div className="mx-4 h-6 rounded-b-xl bg-gradient-to-b from-white/[0.03] to-transparent" />
    </div>
  );
}
