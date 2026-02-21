// 스크립트 입력 컴포넌트 — 텍스트 입력 + 분석 버튼
'use client';

import { useState } from 'react';

interface ScriptInputProps {
  onSubmit: (script: string) => void;
  isLoading: boolean;
}

const PLACEHOLDER = `여기에 스크립트를 입력하세요. 예시:

2024년 글로벌 AI 시장은 1,840억 달러 규모에 도달했습니다.
이 중 생성형 AI가 45%를 차지하며, 2020년 대비 5배 성장했습니다.
주요 성장 동력은 엔터프라이즈 도입(35%), 의료 AI(25%), 자율주행(20%)입니다.
2025년까지 전 세계 기업의 75%가 AI를 도입할 것으로 전망됩니다.`;

export function ScriptInput({ onSubmit, isLoading }: ScriptInputProps) {
  const [script, setScript] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (script.trim()) {
      onSubmit(script.trim());
    }
  };

  const characterCount = script.length;
  const isOverLimit = characterCount > 5000;

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
      <div className="relative">
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder={PLACEHOLDER}
          rows={12}
          maxLength={5100}
          disabled={isLoading}
          aria-label="스크립트 입력"
          className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
        />
        <span
          className={`absolute bottom-3 right-3 text-sm ${
            isOverLimit ? 'text-red-400' : 'text-slate-500'
          }`}
        >
          {characterCount}/5000
        </span>
      </div>

      <button
        type="submit"
        disabled={!script.trim() || isOverLimit || isLoading}
        aria-label="스크립트 분석 시작"
        className="mt-4 w-full rounded-md bg-blue-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            AI 분석 중...
          </span>
        ) : (
          '인포그래픽 생성'
        )}
      </button>
    </form>
  );
}
