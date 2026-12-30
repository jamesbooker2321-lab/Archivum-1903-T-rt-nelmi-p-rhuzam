import { Check, RotateCcw } from 'lucide-react';
import { GROUP_META } from '../data/archiveData';
import type { ArchivePoll, ArchivePost } from '../types/archive';
import { computeReadProgress } from '../utils/archiveLogic';

interface SidebarRailProps {
  era: '1905' | '2026';
  posts: ArchivePost[];
  poll: ArchivePoll;
  readPostIds: string[];
  hasUserData: boolean;
  onJumpToItem: (id: string) => void;
  onResetArchive: () => void;
}

export function SidebarRail({
  era,
  posts,
  poll,
  readPostIds,
  hasUserData,
  onJumpToItem,
  onResetArchive,
}: SidebarRailProps) {
  const is2026 = era === '2026';
  const meta = is2026 ? GROUP_META.era2026 : GROUP_META.era1905;
  const totalItems = posts.length + 1;
  const progressPct = computeReadProgress(readPostIds, totalItems);

  const timelineItems = [
    ...posts.map((p, idx) => ({
      id: p.id,
      sortYear: p.year,
      sortOrder: idx + 1,
      year: is2026 ? 2026 : p.year,
      label: is2026 ? p.era2026.author : p.era1905.author,
      sub: is2026 ? p.era2026.dateLabel : p.era1905.dateLabel,
    })),
    {
      id: poll.id,
      sortYear: 1908,
      sortOrder: 0,
      year: is2026 ? 2026 : 1908,
      label: 'Csoportszavazás',
      sub: is2026 ? poll.date2026 : poll.date1905,
    },
  ].sort((a, b) => a.sortYear - b.sortYear || a.sortOrder - b.sortOrder);

  return (
    <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
      {/* About section */}
      <section
        className={`border-b pb-6 ${
          is2026 ? 'border-stone-200' : 'border-[#d6cebe]'
        }`}
      >
        <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
          A csoport névjegye
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-700">
          {meta.about}
        </p>
      </section>

      {/* Group Rules */}
      <section
        id="szabalyok"
        className={`scroll-mt-24 border-b pb-6 ${
          is2026 ? 'border-stone-200' : 'border-[#d6cebe]'
        }`}
      >
        <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
          Csoportszabályok
        </h2>
        <ol className="mt-3 divide-y divide-stone-200/80">
          {meta.rules.map((rule, idx) => (
            <li
              key={idx}
              className="flex items-baseline gap-3 py-2 text-sm leading-snug text-stone-800"
            >
              <span className="font-mono-meta text-xs text-stone-400 shrink-0">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs italic text-stone-500">
          A hozzászólás-űrlap a fenti szabályok közül az 1–4. pontot élőben ellenőrzi.
        </p>
      </section>

      {/* Quick timeline index */}
      <section
        className={`border-b pb-6 ${
          is2026 ? 'border-stone-200' : 'border-[#d6cebe]'
        }`}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
            Időrendi jegyzék
          </h2>
          <span className="font-mono-meta text-xs text-stone-500">
            {progressPct}%
          </span>
        </div>

        <ul className="mt-3 space-y-1">
          {timelineItems.map((item) => {
            const read = readPostIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onJumpToItem(item.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-left text-xs hover:bg-stone-200/60 transition-colors cursor-pointer"
                >
                  <span className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono-meta text-stone-400 shrink-0">
                      {item.year}
                    </span>
                    <span className="truncate font-medium text-stone-800">
                      {item.label}
                    </span>
                  </span>
                  {read && (
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 ${
                        is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
                      }`}
                      aria-label="Megtekintve"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Reset state control */}
      {hasUserData && (
        <div>
          <button
            type="button"
            onClick={onResetArchive}
            className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-stone-900 underline underline-offset-4 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reakciók és szavazat alaphelyzetbe</span>
          </button>
        </div>
      )}
    </aside>
  );
}
