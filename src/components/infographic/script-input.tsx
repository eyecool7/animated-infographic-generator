// 스크립트 입력 컴포넌트 — 텍스트 입력 + 컬러/스타일 선택
'use client';

import { useState, useRef, useEffect } from 'react';
import { COLOR_PALETTES } from '@/lib/color-palettes';
import type { InfographicStyle } from '@/types/infographic';

interface ScriptInputProps {
  onSubmit: (script: string, paletteIndex: number, style: InfographicStyle) => void;
  isLoading: boolean;
}

const PLACEHOLDER = `여기에 스크립트를 입력하세요. 예시:

2024년 글로벌 AI 시장은 1,840억 달러 규모에 도달했습니다.
이 중 생성형 AI가 45%를 차지하며, 2020년 대비 5배 성장했습니다.
주요 성장 동력은 엔터프라이즈 도입(35%), 의료 AI(25%), 자율주행(20%)입니다.
2025년까지 전 세계 기업의 75%가 AI를 도입할 것으로 전망됩니다.`;

// --- Custom Palette Dropdown ---
function PaletteDropdown({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange: (index: number) => void;
  disabled: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const selected = value >= 0 ? COLOR_PALETTES[value] : null;

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        aria-label="컬러 팔레트 선택"
        className="flex w-full items-center gap-2.5 rounded-lg border border-white/[0.08] bg-slate-900/80 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-white/[0.15] focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/30 disabled:opacity-50"
      >
        {/* Color chips or dice */}
        {selected ? (
          <span className="flex gap-1">
            {selected.colors.map((c, i) => (
              <span
                key={i}
                className="inline-block h-4 w-4 rounded-sm border border-white/10"
                style={{ backgroundColor: c }}
              />
            ))}
          </span>
        ) : (
          <span className="text-base leading-none">🎲</span>
        )}

        <span className="flex-1 text-left truncate">
          {selected ? selected.name : 'Random'}
        </span>

        {/* Chevron */}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="currentColor"
          className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M6 8L1.5 3.5h9L6 8z" />
        </svg>
      </button>

      {/* Dropdown list */}
      {open && (
        <div className="absolute left-0 right-0 z-50 mt-1 max-h-72 overflow-y-auto rounded-lg border border-white/[0.08] bg-slate-900 shadow-xl shadow-black/40">
          {/* Random option */}
          <button
            type="button"
            onClick={() => { onChange(-1); setOpen(false); }}
            className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-white/[0.06] ${
              value === -1 ? 'bg-white/[0.04] text-blue-400' : 'text-slate-300'
            }`}
          >
            <span className="text-base leading-none">🎲</span>
            <span>Random</span>
          </button>

          {/* Palette options */}
          {COLOR_PALETTES.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { onChange(i); setOpen(false); }}
              className={`flex w-full items-center gap-2.5 px-3 py-2 text-sm transition-colors hover:bg-white/[0.06] ${
                value === i ? 'bg-white/[0.04] text-blue-400' : 'text-slate-300'
              }`}
            >
              <span className="flex gap-1">
                {p.colors.map((c, j) => (
                  <span
                    key={j}
                    className="inline-block h-3.5 w-3.5 rounded-sm border border-white/10"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </span>
              <span className="truncate">{p.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ScriptInput({ onSubmit, isLoading }: ScriptInputProps) {
  const [script, setScript] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [paletteIndex, setPaletteIndex] = useState<number>(-1);
  const [style, setStyle] = useState<InfographicStyle>('graph');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (script.trim()) {
      onSubmit(script.trim(), paletteIndex, style);
    }
  };

  const characterCount = script.length;
  const isOverLimit = characterCount > 5000;

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
      {/* Options row — Color + Style */}
      <div className="mb-4 flex gap-3">
        {/* Color palette custom dropdown */}
        <div className="flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            Color
          </label>
          <PaletteDropdown
            value={paletteIndex}
            onChange={setPaletteIndex}
            disabled={isLoading}
          />
        </div>

        {/* Style dropdown */}
        <div className="w-48">
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            Style
          </label>
          <div className="relative">
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as InfographicStyle)}
              disabled={isLoading}
              aria-label="인포그래픽 스타일 선택"
              className="w-full appearance-none rounded-lg border border-white/[0.08] bg-slate-900/80 px-3 py-2.5 pr-8 text-sm text-slate-200 focus:border-blue-500/50 focus:outline-none focus:ring-1 focus:ring-blue-500/30 disabled:opacity-50"
            >
              <option value="graph">📊 Graph</option>
              <option value="ppt">📝 PPT</option>
            </select>
            <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M6 8L1.5 3.5h9L6 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient border wrapper */}
      <div
        className={`rounded-xl p-[1px] transition-all duration-300 ${
          isFocused
            ? 'bg-gradient-to-r from-blue-500/50 to-violet-500/50 shadow-lg shadow-blue-500/10'
            : 'bg-gradient-to-r from-blue-500/20 to-violet-500/20'
        }`}
      >
        <div className="relative rounded-xl bg-slate-900">
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={PLACEHOLDER}
            rows={12}
            maxLength={5100}
            disabled={isLoading}
            aria-label="스크립트 입력"
            className="w-full resize-none rounded-xl bg-transparent px-5 py-4 text-slate-100 placeholder-slate-500 focus:outline-none disabled:opacity-50"
          />
          <span
            className={`absolute bottom-3 right-4 rounded-full px-2 py-0.5 text-xs font-medium ${
              isOverLimit
                ? 'bg-red-500/20 text-red-400'
                : 'bg-slate-800 text-slate-500'
            }`}
          >
            {characterCount}/5000
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={!script.trim() || isOverLimit || isLoading}
        aria-label="스크립트 분석 시작"
        className="mt-4 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-lg font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-500 hover:to-violet-500 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-400 disabled:shadow-none"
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
