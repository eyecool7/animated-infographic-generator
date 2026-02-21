// 렌더링 컨트롤 컴포넌트 — MP4 렌더링 시작 + 진행률 + 다운로드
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
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-3">
        <button
          onClick={onReset}
          aria-label="새 스크립트 입력"
          className="rounded-md border border-slate-600 px-6 py-3 text-slate-300 transition-colors hover:bg-slate-800"
        >
          새로 시작
        </button>

        {renderState === 'idle' && (
          <button
            onClick={handleRender}
            aria-label="MP4 영상 렌더링 시작"
            className="rounded-md bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
          >
            MP4 다운로드
          </button>
        )}

        {renderState === 'done' && downloadUrl && (
          <a
            href={downloadUrl}
            download
            className="rounded-md bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
          >
            다운로드
          </a>
        )}
      </div>

      {renderState === 'rendering' && (
        <div className="w-full max-w-md">
          <div className="mb-2 flex justify-between text-sm text-slate-400">
            <span>렌더링 중...</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {renderState === 'error' && (
        <p className="text-red-400">{errorMessage}</p>
      )}
    </div>
  );
}
