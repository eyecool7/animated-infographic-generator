// 메인 페이지 — 스크립트 입력 → AI 분석 → 프리뷰 → 다운로드
'use client';

import { useState } from 'react';
import { ScriptInput } from '@/components/infographic/script-input';
import { VideoPreview } from '@/components/infographic/video-preview';
import { RenderControls } from '@/components/infographic/render-controls';
import type { InfographicData } from '@/types/infographic';

type AppState = 'input' | 'analyzing' | 'preview' | 'rendering';

export default function Home() {
  const [state, setState] = useState<AppState>('input');
  const [infographicData, setInfographicData] = useState<InfographicData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (script: string) => {
    setState('analyzing');
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details?.message || 'Analysis failed');
      }

      const { data } = await response.json();
      setInfographicData(data);
      setState('preview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setState('input');
    }
  };

  const handleReset = () => {
    setState('input');
    setInfographicData(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Animated Infographic Generator
          </h1>
          <p className="mt-3 text-lg text-slate-400">
            스크립트를 입력하면 AI가 핵심 정보를 분석하여 모션 그래픽 영상을 자동 생성합니다.
          </p>
        </header>

        {error && (
          <div
            className="mb-8 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300"
            role="alert"
          >
            {error}
          </div>
        )}

        {(state === 'input' || state === 'analyzing') && (
          <ScriptInput
            onSubmit={handleAnalyze}
            isLoading={state === 'analyzing'}
          />
        )}

        {state === 'preview' && infographicData && (
          <div className="space-y-8">
            <VideoPreview data={infographicData} />
            <RenderControls
              data={infographicData}
              onReset={handleReset}
            />
          </div>
        )}
      </div>
    </main>
  );
}
