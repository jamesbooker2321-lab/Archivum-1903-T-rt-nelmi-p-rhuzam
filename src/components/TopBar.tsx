import { ArrowLeftRight } from 'lucide-react';
import type { EraMode } from '../types/archive';

interface TopBarProps {
  eraMode: EraMode;
  scrollProgress: number;
  onToggleEra: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function TopBar({
  eraMode,
  scrollProgress,
  onToggleEra,
  onNavigateSection,
}: TopBarProps) {
  const is2026 = eraMode === '2026';
  const is2147 = eraMode === '2147';

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md era-transition ${
        is2147
          ? 'border-[#c9d6dc] bg-[#f4f7f9]/92 text-slate-900'
          : is2026
            ? 'border-stone-200 bg-white/92 text-stone-900'
            : 'border-[#d6cebe] bg-[#fbf9f5]/92 text-[#1c1917]'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('top');
          }}
          className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          {is2147 ? 'Archívum 2147' : is2026 ? 'Archívum 2026' : 'Archívum 1903'}
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Fő navigáció"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          <a
            href="#csoportfal"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('csoportfal');
            }}
            className="whitespace-nowrap shrink-0 hover:text-stone-950 hover:underline underline-offset-4 transition-colors"
          >
            Csoportfal
          </a>
          <a
            href="#kalandjatek"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('kalandjatek');
            }}
            className="whitespace-nowrap shrink-0 hover:text-stone-950 hover:underline underline-offset-4 transition-colors"
          >
            Kalandjáték
          </a>
          <a
            href="#szabalyok"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('szabalyok');
            }}
            className="whitespace-nowrap shrink-0 hover:text-stone-950 hover:underline underline-offset-4 transition-colors"
          >
            Szabályok
          </a>
          <a
            href="#parhuzam"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('parhuzam');
            }}
            className="whitespace-nowrap shrink-0 hover:text-stone-950 hover:underline underline-offset-4 transition-colors"
          >
            Párhuzam
          </a>
          <a
            href="#utoszo"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('utoszo');
            }}
            className="whitespace-nowrap shrink-0 hover:text-stone-950 hover:underline underline-offset-4 transition-colors"
          >
            Utószó
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleEra}
            className={`inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              is2026
                ? 'bg-[#1e3a8a] text-white hover:bg-[#172f70]'
                : 'bg-[#1c1917] text-[#fbf9f5] hover:bg-[#3a332e]'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{is2026 ? 'Vissza 1905-be' : 'Ugrás 2026-ba'}</span>
          </button>
        </div>
      </div>

      {/* Subtle hairline reading progress bar */}
      <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className={`h-full origin-left transition-transform duration-150 ${
            is2026 ? 'bg-[#1e3a8a]' : 'bg-[#78350f]'
          }`}
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress / 100))})` }}
        />
      </div>
    </header>
  );
}
