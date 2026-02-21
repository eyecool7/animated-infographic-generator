// 렌더링 컨트롤 컴포넌트 — MP4 렌더링 + 진행률 + 다운로드
'use client';

import { useState, useEffect, useRef } from 'react';
import type { InfographicData } from '@/types/infographic';

interface RenderControlsProps {
  data: InfographicData;
  onReset: () => void;
}

type RenderState = 'idle' | 'rendering' | 'done' | 'error';

export function RenderControls({ data, onReset }: RenderControlsProps) {
  const [renderState, setRenderState] = useState<RenderState>('idle');
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, []);

  const handleRender = async () => {
    setRenderState('rendering');
    setProgress(0);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      });

      if (!response.ok) throw new Error('Render request failed');

      const { jobId } = await response.json();

      pollingRef.current = setInterval(async () => {
        const statusRes = await fetch(`/api/render/${jobId}`);
        const status = await statusRes.json();

        setProgress(status.progress);

        if (status.status === 'done') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          setRenderState('done');
          setDownloadUrl(status.downloadUrl);
        } else if (status.status === 'error') {
          if (pollingRef.current) clearInterval(pollingRef.current);
          setRenderState('error');
          setErrorMessage(status.error || 'Render failed');
        }
      }, 2000);
    } catch (err) {
      setRenderState('error');
      setErrorMessage(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-6">
        <div className="flex justify-center gap-3">
          {/* Reset button */}
          <button
            onClick={onReset}
            aria-label="새 스크립트 입력"
            className="flex items-center gap-2 rounded-lg border border-slate-600/50 px-5 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.05]"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            새로 시작
          </button>

          {/* Render / Download button */}
          {renderState === 'idle' && (
            <button
              onClick={handleRender}
              aria-label="MP4 영상 렌더링 시작"
              className="rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20 transition-all hover:from-green-500 hover:to-emerald-500"
            >
              MP4 다운로드
            </button>
          )}

          {renderState === 'done' && downloadUrl && (
            <a
              href={downloadUrl}
              download
              className="animate-[subtle-pulse_2s_ease-in-out_infinite] rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-green-500/20"
            >
              다운로드
            </a>
          )}
        </div>

        {/* Progress bar */}
        {renderState === 'rendering' && (
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-400 border-t-transparent" />
                렌더링 중...
              </span>
              <span className="font-mono">{progress}%</span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
              {/* Shimmer overlay */}
              <div className="absolute inset-0 animate-[shimmer_2s_ease-in-out_infinite]">
                <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {renderState === 'error' && (
          <p className="mt-4 text-center text-sm text-red-400">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}
