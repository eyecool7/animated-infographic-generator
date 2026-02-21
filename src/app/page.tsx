// 메인 페이지 — 스크립트 입력 → AI 분석 → 프리뷰 → 다운로드
'use client';

import { useState } from 'react';
import { ScriptInput } from '@/components/infographic/script-input';
import { VideoPreview } from '@/components/infographic/video-preview';
import { RenderControls } from '@/components/infographic/render-controls';
import type { InfographicData, InfographicStyle } from '@/types/infographic';

type AppState = 'input' | 'analyzing' | 'preview' | 'rendering';

const STEPS = [
  { key: 'input', label: 'Script' },
  { key: 'analyzing', label: 'AI Analysis' },
  { key: 'preview', label: 'Preview' },
  { key: 'rendering', label: 'Export' },
] as const;

function StepIndicator({ current }: { current: AppState }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);
  return (
    <div className="mb-10 flex items-center justify-center gap-2">
      {STEPS.map((step, i) => {
        const isActive = i === currentIndex;
        const isDone = i < currentIndex;
        return (
          <div key={step.key} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : isDone
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-white/5 text-slate-500'
              }`}
            >
              {isDone ? '✓' : i + 1}
            </div>
            <span
              className={`text-sm font-medium ${
                isActive ? 'text-blue-400' : isDone ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {step.label}
            </span>
            {i < STEPS.length - 1 && (
              <div
                className={`mx-1 h-px w-8 ${isDone ? 'bg-blue-500/40' : 'bg-white/10'}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [state, setState] = useState<AppState>('input');
  const [infographicData, setInfographicData] = useState<InfographicData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (script: string, paletteIndex: number, style: InfographicStyle) => {
    setState('analyzing');
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script, paletteIndex, style }),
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
    <main className="relative min-h-screen overflow-hidden text-slate-100">
      {/* Gradient background */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black" />
      {/* Subtle grid texture */}
      <div
        className="fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        {/* Header with glow */}
        <header className="mb-6 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 blur-3xl opacity-20 bg-gradient-to-r from-blue-500 to-violet-500" />
            <h1 className="relative text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Animated Infographic Generator
            </h1>
          </div>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            스크립트를 입력하면 AI가 핵심 정보를 분석하여 모션 그래픽 영상을 자동 생성합니다.
          </p>
        </header>

        <StepIndicator current={state} />

        {/* Glass container */}
        <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] p-8">
          {error && (
            <div
              className="mb-8 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300 animate-[shake_0.4s_ease-in-out]"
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
      </div>
    </main>
  );
}
