import { Fragment, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { PARALLEL_ROWS } from '../data/archiveData';

interface ParallelMatrixProps {
  is2026Accent: boolean;
  onJumpToPost: (postId: string) => void;
}

export function ParallelMatrix({
  is2026Accent,
  onJumpToPost,
}: ParallelMatrixProps) {
  const [expandedId, setExpandedId] = useState<string | null>(PARALLEL_ROWS[0].id);

  return (
    <section
      id="parhuzam"
      className={`scroll-mt-20 border-t py-14 sm:py-20 era-transition ${
        is2026Accent
          ? 'border-stone-200 bg-stone-50'
          : 'border-[#d6cebe] bg-[#f2eee6]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
            Történelmi összevetés · Több mint 120 év távlatából
          </p>
          <h2
            className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900"
            style={{ textWrap: 'balance' }}
          >
            Két korszak, kilenc kísértetiesen hasonló mondat
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-700">
            Kattints bármelyik sorra, és nézd meg, mi történt húsz évvel később a fogathajtók világában — és mi maradt nyitott kérdés 2026-ban.
          </p>
        </div>

        {/* Mobile stacked comparison list */}
        <div className="mt-8 space-y-3 md:hidden">
          {PARALLEL_ROWS.map((row, idx) => {
            const isOpen = expandedId === row.id;
            return (
              <div
                key={row.id}
                className="border border-stone-300/90 bg-white/95 p-4"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) => (prev === row.id ? null : row.id))
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="min-w-0 space-y-2">
                    <p className="font-mono-meta text-[11px] text-stone-400">
                      {String(idx + 1).padStart(2, '0')} · 1905 ↔ 2026
                    </p>
                    <p className="text-[15px] font-medium text-stone-900">
                      {row.left1905}
                    </p>
                    <p className="text-sm text-stone-700 border-t border-stone-200/80 pt-2">
                      {row.right2026}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-stone-500">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-stone-200 pt-3">
                    <div>
                      <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                        Húsz évvel később (1925)
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-700">
                        {row.twentyYearsLater}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                        A mai kérdés (2026 → 2046)
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-stone-700">
                        {row.openQuestion2026}
                      </p>
                    </div>
                    {row.linkedPostId && (
                      <button
                        type="button"
                        onClick={() => onJumpToPost(row.linkedPostId!)}
                        className={`inline-flex items-center gap-1 text-xs font-medium hover:underline underline-offset-4 cursor-pointer ${
                          is2026Accent ? 'text-[#1e3a8a]' : 'text-[#78350f]'
                        }`}
                      >
                        <span>Kapcsolódó bejegyzés</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop side-by-side archival comparison table */}
        <div className="mt-10 hidden overflow-x-auto border border-stone-300/90 bg-white/95 md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-300 bg-stone-100/80 text-xs font-mono-meta uppercase tracking-[0.1em] text-stone-600">
                <th scope="col" className="w-12 px-4 py-3 font-medium">
                  #
                </th>
                <th scope="col" className="w-[42%] px-4 py-3 font-medium">
                  1905 — Automobil
                </th>
                <th scope="col" className="w-[42%] px-4 py-3 font-medium">
                  2026 — Mesterséges intelligencia
                </th>
                <th scope="col" className="w-14 px-4 py-3 text-right font-medium">
                  <span className="sr-only">Részletek</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {PARALLEL_ROWS.map((row, idx) => {
                const isOpen = expandedId === row.id;
                return (
                  <Fragment key={row.id}>
                    <tr
                      className={`transition-colors ${
                        isOpen ? 'bg-stone-50' : 'hover:bg-stone-50/70'
                      }`}
                    >
                      <td className="px-4 py-4 font-mono-meta text-xs text-stone-400 align-top">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-4 text-[15px] font-medium text-stone-900 align-top">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === row.id ? null : row.id))
                          }
                          aria-expanded={isOpen}
                          className="w-full text-left cursor-pointer hover:underline underline-offset-4"
                        >
                          {row.left1905}
                        </button>
                      </td>
                      <td className="px-4 py-4 text-[15px] text-stone-800 align-top">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === row.id ? null : row.id))
                          }
                          aria-expanded={isOpen}
                          className="w-full text-left cursor-pointer hover:underline underline-offset-4"
                        >
                          {row.right2026}
                        </button>
                      </td>
                      <td className="px-4 py-4 text-right align-top">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === row.id ? null : row.id))
                          }
                          aria-label={`Elemzés ${isOpen ? 'bezárása' : 'megnyitása'}: ${row.left1905}`}
                          aria-expanded={isOpen}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 cursor-pointer"
                        >
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </td>
                    </tr>

                    {isOpen && (
                      <tr className="bg-[#fbf9f5]">
                        <td />
                        <td colSpan={3} className="px-4 pt-1 pb-5 pr-8">
                          <div className="grid grid-cols-1 gap-5 border-t border-stone-200/80 pt-4 md:grid-cols-2">
                            <div>
                              <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                                Húsz évvel később (1925)
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                                {row.twentyYearsLater}
                              </p>
                            </div>
                            <div>
                              <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                                A mai kérdés (2026 → 2046)
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                                {row.openQuestion2026}
                              </p>
                            </div>
                          </div>

                          {row.linkedPostId && (
                            <div className="mt-4">
                              <button
                                type="button"
                                onClick={() => onJumpToPost(row.linkedPostId!)}
                                className={`inline-flex items-center gap-1 text-xs font-medium hover:underline underline-offset-4 cursor-pointer ${
                                  is2026Accent ? 'text-[#1e3a8a]' : 'text-[#78350f]'
                                }`}
                              >
                                <span>Kapcsolódó bejegyzés megtekintése</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
