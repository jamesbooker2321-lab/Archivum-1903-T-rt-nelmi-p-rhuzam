import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { GROUP_META, HERO_IMAGES } from '../data/archiveData';
import { FUTURE_2147_HERO, FUTURE_2147_META } from '../data/future2147Data';
import type { ContentFilter, EraMode } from '../types/archive';
import { formatHungarianCount } from '../utils/archiveLogic';

interface HeroSectionProps {
  eraMode: EraMode;
  filter: ContentFilter;
  searchQuery: string;
  onEraModeChange: (mode: EraMode) => void;
  onFilterChange: (filter: ContentFilter) => void;
  onSearchChange: (q: string) => void;
}

export function HeroSection({
  eraMode,
  filter,
  searchQuery,
  onEraModeChange,
  onFilterChange,
  onSearchChange,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const is2147 = eraMode === '2147';
  const activeEra = eraMode === '2026' ? '2026' : '1905';
  const meta = is2147
    ? FUTURE_2147_META
    : activeEra === '2026'
      ? GROUP_META.era2026
      : GROUP_META.era1905;
  const heroImage = is2147
    ? FUTURE_2147_HERO
    : activeEra === '2026'
      ? HERO_IMAGES.era2026
      : HERO_IMAGES.era1905;
  const is2026 = activeEra === '2026' && !is2147;

  return (
    <section
      id="top"
      className={`border-b era-transition ${
        is2147
          ? 'border-[#c9d6dc] bg-[#f4f7f9]'
          : is2026
            ? 'border-stone-200 bg-white'
            : 'border-[#d6cebe] bg-[#fbf9f5]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-8 sm:px-6 lg:pt-12 lg:pb-10">
        {/* Two-column editorial marquee hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
                {is2147
                  ? FUTURE_2147_META.eyebrow
                  : activeEra === '2026'
                    ? 'II. Kiállítás · 2026 · Korabeli tükörkép'
                    : 'I. Kiállítás · 1903–1912 · Titkos csoportarchívum'}
              </p>

              <h1
                className="font-display mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-tight text-stone-900"
                style={{ textWrap: 'balance' }}
              >
                {meta.title}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-700 sm:text-[17px]">
                {meta.introLead}
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-700">
                Az időutazás alapja{' '}
                <a
                  href="https://www.facebook.com/share/p/1JRgquCg7K/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-stone-950"
                >
                  Gabor Fodor eredeti Facebook-bejegyzése
                </a>. A történet mellett szereplőket, párbeszédeket, poénokat és reakciószámokat is átvettünk tőle.
              </p>
            </div>

            {/* Clean unboxed archival metadata row */}
            <div className="mt-8 border-t border-stone-300/80 pt-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-600 font-mono-meta">
                <span>{meta.privacy}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {is2147
                    ? FUTURE_2147_META.catalogCode
                    : `${formatHungarianCount((meta as typeof GROUP_META.era1905).memberCount)} tag`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{meta.location}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.founded}</span>
              </div>
            </div>
          </div>

          {/* Right archival exhibition photograph */}
          <div className="lg:col-span-6">
            <figure className="relative h-full min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] w-full overflow-hidden border border-stone-300/80 bg-stone-200">
              {!imageError ? (
                <img
                  key={heroImage}
                  src={heroImage}
                  alt={
                    is2147
                      ? '2147-es budapesti múzeumi kiállítóterem a Duna-parton a Parlament látképével és egy üveglapba zárt régi bejegyzéssel'
                      : is2026
                        ? 'Modern budapesti iroda panorámája a Dunára és a Parlamentre egy zsebórával az asztalon'
                        : '1905-ös budapesti Andrássy út lovas bérkocsikkal és egy korai rézlámpás automobillal'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#e7e0d2] to-[#d6cebe] p-6 text-center text-stone-700">
                  <span className="font-display text-xl font-medium">{meta.title}</span>
                  <span className="mt-2 font-mono-meta text-xs text-stone-500">
                    {meta.location} · {meta.founded}
                  </span>
                </div>
              )}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 py-3 text-xs italic text-stone-100">
                {is2147
                  ? FUTURE_2147_META.caption
                  : is2026
                    ? 'Budapesti látkép, 2026 — Több mint 120 évvel az első bérkocsi-vita után.'
                    : 'Budapest, 1905 — Konflisok és az első automobilok közös utcaképe.'}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Workspace toolbar below hero: Era segmented control, content filter, search */}
        <div
          className={`mt-8 flex flex-col gap-4 border-t pt-5 md:flex-row md:items-center md:justify-between ${
            is2026 ? 'border-stone-200' : 'border-[#d6cebe]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            {/* Era Segmented Control */}
            <div
              role="tablist"
              aria-label="Idősík választó"
              className={`inline-flex flex-wrap items-center gap-1 rounded-sm p-1 ${
                is2147
                  ? 'bg-[#e3ebef]'
                  : is2026
                    ? 'bg-stone-100'
                    : 'bg-[#ece6da]'
              }`}
            >
              {(
                [
                  { id: '1905', label: '1905–1912' },
                  { id: '2026', label: '2026 · MI' },
                  { id: '2147', label: '2147 · Lelet' },
                  { id: 'parallel', label: 'Párhuzam' },
                ] as Array<{ id: EraMode; label: string }>
              ).map((tab) => {
                const active = eraMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onEraModeChange(tab.id)}
                    className={`rounded-sm px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Category filter tabs (shown when viewing 1905/2026 feeds) */}
            {eraMode !== 'parallel' && !is2147 && (
              <div
                className="flex flex-wrap items-center gap-x-1 gap-y-1"
                role="group"
                aria-label="Tartalom szűrő"
              >
                {(
                  [
                    { id: 'all', label: 'Összes' },
                    { id: 'post', label: 'Bejegyzések' },
                    { id: 'poll', label: 'Szavazás' },
                    { id: 'pinned', label: 'Kiemelt' },
                  ] as Array<{ id: ContentFilter; label: string }>
                ).map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onFilterChange(item.id)}
                      className={`border-b-2 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? is2026
                            ? 'border-[#1e3a8a] text-[#1e3a8a]'
                            : 'border-[#78350f] text-[#78350f]'
                          : 'border-transparent text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <a
                  href="#kalandjatek"
                  className={`border-b-2 border-transparent px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
                    is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
                  }`}
                >
                  Kalandjáték →
                </a>
              </div>
            )}
          </div>

          {/* Search input */}
          {eraMode !== 'parallel' && !is2147 && (
            <div className="relative w-full md:w-64">
              <label htmlFor="archive-search" className="sr-only">
                Keresés a csoportarchívumban
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                id="archive-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  is2026
                    ? 'Keresés (pl. AI, Balogh)…'
                    : 'Keresés (pl. Ford, Balogh)…'
                }
                className={`w-full rounded-sm border py-1.5 pl-8 pr-8 text-xs placeholder:text-stone-400 focus:outline-none focus:ring-1 ${
                  is2026
                    ? 'border-stone-200 bg-stone-50 text-stone-900 focus:border-[#1e3a8a] focus:ring-[#1e3a8a]'
                    : 'border-[#d6cebe] bg-[#f7f3eb] text-stone-900 focus:border-[#78350f] focus:ring-[#78350f]'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Keresés törlése"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
