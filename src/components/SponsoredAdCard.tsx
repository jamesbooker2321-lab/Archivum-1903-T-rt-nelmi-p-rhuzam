import { useState } from 'react';
import { CheckCircle2, GraduationCap } from 'lucide-react';
import type { SponsoredAd } from '../types/archive';

interface SponsoredAdCardProps {
  ad: SponsoredAd;
  era: '1905' | '2026';
  enrolledOrg: string | null;
  onOpenEnroll: () => void;
}

export function SponsoredAdCard({
  ad,
  era,
  enrolledOrg,
  onOpenEnroll,
}: SponsoredAdCardProps) {
  const [imageError, setImageError] = useState(false);
  const is2026 = era === '2026';

  const title = is2026 ? ad.title2026 : ad.title1905;
  const subtitle = is2026 ? ad.subtitle2026 : ad.subtitle1905;
  const bullets = is2026 ? ad.bullets2026 : ad.bullets1905;
  const org = is2026 ? ad.org2026 : ad.org1905;
  const tagline = is2026 ? ad.tagline2026 : ad.tagline1905;

  return (
    <aside
      id={ad.id}
      aria-label="Szponzorált hirdetés"
      className={`border era-transition ${
        is2026
          ? 'border-stone-300 bg-stone-50'
          : 'border-[#c8bba4] bg-[#f2ece0]'
      }`}
    >
      <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
        <div className="md:col-span-5 relative overflow-hidden bg-stone-200 border-b md:border-b-0 md:border-r border-stone-300/80">
          {!imageError ? (
            <img
              src={ad.image}
              alt={ad.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full min-h-[200px] w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[200px] items-center justify-center bg-[#e6decb] p-6 text-center">
              <GraduationCap className="h-8 w-8 text-stone-600" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone-500">
              Szponzorált hirdetés · {org}
            </p>
            <h2 className="font-display mt-2 text-xl sm:text-2xl font-semibold leading-snug text-stone-900">
              {title}
            </h2>
            <p
              className={`mt-1 text-base font-semibold ${
                is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
              }`}
            >
              {subtitle}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-stone-700 sm:grid-cols-2">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-stone-400">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300/70 pt-4">
            <p className="text-xs italic text-stone-600">
              {org} — {tagline}
            </p>

            {enrolledOrg ? (
              <button
                type="button"
                onClick={onOpenEnroll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-900 hover:underline underline-offset-4 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Jelentkezés rögzítve</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenEnroll}
                className={`rounded-sm px-5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  is2026
                    ? 'bg-[#1e3a8a] text-white hover:bg-[#172f70]'
                    : 'bg-[#78350f] text-[#fbf9f5] hover:bg-[#5c280b]'
                }`}
              >
                Jelentkezem
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
