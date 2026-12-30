import { useState } from 'react';
import { Check, Copy, Download, Share2 } from 'lucide-react';
import type { GameEnding, GameStats } from '../types/game';
import {
  buildFacebookShareUrl,
  buildNewspaperHeadline,
  buildNewspaperShareText,
  downloadNewspaperPng,
  isSecretEnding,
} from '../utils/newspaperCard';

interface NewspaperResultCardProps {
  ending: GameEnding;
  stats: GameStats;
}

export function NewspaperResultCard({ ending, stats }: NewspaperResultCardProps) {
  const [playerName, setPlayerName] = useState('Kovács József');
  const [copied, setCopied] = useState(false);

  const secret = isSecretEnding(ending.id);
  const headline = buildNewspaperHeadline(playerName, ending.title);
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : '';
  const shareText = buildNewspaperShareText({
    playerName,
    ending,
    stats,
    siteUrl: shareUrl,
  });
  const facebookUrl = buildFacebookShareUrl(shareUrl || 'https://example.com', shareText);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-6 border-t border-stone-300/80 pt-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone-500">
            Megosztható újságkivágás
          </p>
          <p className="mt-0.5 text-xs text-stone-600">
            Írd be a neved, és töltsd le a korabeli különkiadást PNG-ként.
          </p>
        </div>

        <div className="w-full sm:w-56">
          <label
            htmlFor="newspaper-player-name"
            className="block font-mono-meta text-[10px] uppercase tracking-wider text-stone-500"
          >
            Név a címlapon
          </label>
          <input
            id="newspaper-player-name"
            type="text"
            value={playerName}
            maxLength={40}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Kovács József"
            className="mt-1 w-full rounded-sm border border-[#c9bda7] bg-white px-2.5 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#78350f] focus:outline-none focus:ring-1 focus:ring-[#78350f]"
          />
        </div>
      </div>

      {/* Live broadsheet clipping preview */}
      <div className="mt-4 border-2 border-[#29221d] bg-[#f5eee0] p-1.5">
        <div className="relative border border-[#29221d] px-4 py-5 text-center sm:px-8 sm:py-6">
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#1c1917]">
            PESTI HÍRLAP
          </p>
          <p className="mt-1.5 border-y border-[#29221d]/70 py-1 font-mono-meta text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#4a4037]">
            1912. november 15. · Különkiadás · Ára: 4 fillér
          </p>

          {secret && (
            <p className="mt-3 inline-block border border-[#8f1d1d] px-2.5 py-0.5 font-mono-meta text-[10px] font-medium uppercase tracking-[0.12em] text-[#8f1d1d]">
              Titkos befejezés · 1 / 243 útvonal
            </p>
          )}

          <h4 className="font-display mt-4 text-xl sm:text-2xl font-bold leading-snug text-[#1c1917]">
            {headline}
          </h4>

          <div className="mt-5 grid grid-cols-3 divide-x divide-[#c8beaa] border-y border-[#b9ad99] py-3">
            <div className="px-1">
              <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[#6c6155]">
                Alkalmazkodás
              </p>
              <p className="mt-1 font-display text-base sm:text-xl font-bold text-[#1c1917]">
                {stats.adaptability}%
              </p>
            </div>
            <div className="px-1">
              <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[#6c6155]">
                Céhes hírnév
              </p>
              <p className="mt-1 font-display text-base sm:text-xl font-bold text-[#1c1917]">
                {stats.guildReputation}%
              </p>
            </div>
            <div className="px-1">
              <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[#6c6155]">
                Vagyon
              </p>
              <p className="mt-1 font-display text-base sm:text-xl font-bold text-[#1c1917]">
                {stats.money} korona
              </p>
            </div>
          </div>

          <p className="mt-4 font-display italic text-sm text-[#5a4e43]">
            Te túlélted volna az automobilok megjelenését? · Archívum 1903
          </p>
        </div>
      </div>

      {/* Download & share actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => downloadNewspaperPng({ playerName, ending, stats })}
          className="inline-flex items-center gap-2 rounded-sm bg-[#1c1917] px-3.5 py-2 text-xs font-medium text-[#fbf9f5] hover:bg-[#3a332e] cursor-pointer transition-colors whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kép letöltése (PNG)</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-sm border border-[#c9bda7] bg-white px-3.5 py-2 text-xs font-medium text-stone-800 hover:border-stone-500 cursor-pointer transition-colors whitespace-nowrap"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#78350f]" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? 'Eredmény másolva!' : 'Szöveg másolása'}</span>
        </button>

        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-sm border border-[#c9bda7] bg-white px-3.5 py-2 text-xs font-medium text-stone-800 hover:border-[#1e3a8a] hover:text-[#1e3a8a] transition-colors whitespace-nowrap"
        >
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Megosztás Facebookon</span>
        </a>
      </div>
    </div>
  );
}
