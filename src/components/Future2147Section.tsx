import { useState } from 'react';
import { Archive, ArrowLeftRight } from 'lucide-react';
import {
  FUTURE_2147_CLOSING,
  FUTURE_2147_EXHIBITS,
  FUTURE_2147_POLL,
} from '../data/future2147Data';

interface Future2147SectionProps {
  onJumpToEra: (era: '1905' | '2026') => void;
}

export function Future2147Section({ onJumpToEra }: Future2147SectionProps) {
  const [selectedVote, setSelectedVote] = useState<string | null>(null);

  return (
    <section
      id="csoportfal"
      className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Main archaeological dossier feed */}
        <div className="space-y-6 lg:col-span-8">
          {FUTURE_2147_EXHIBITS.map((exhibit) => (
            <article
              key={exhibit.id}
              className="border border-[#c9d6dc] bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 font-mono-meta text-xs uppercase tracking-[0.12em] text-[#0f4c5c]">
                  <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{exhibit.code}</span>
                </p>
                <p className="text-xs italic text-slate-500">{exhibit.eraLabel}</p>
              </div>

              <h2 className="font-display mt-3 text-2xl font-semibold leading-snug text-slate-900">
                {exhibit.title}
              </h2>

              <blockquote className="mt-4 border-y border-slate-200/90 bg-[#f4f7f9] px-4 py-3.5 font-display italic text-lg leading-relaxed text-slate-900">
                {exhibit.artifactQuote}
              </blockquote>

              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                {exhibit.archaeologistNote}
              </p>

              {/* 2147 museum comments */}
              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-mono-meta text-[11px] uppercase tracking-wider text-slate-500">
                  Kutatói megjegyzések (2147)
                </p>
                <ul className="mt-3 divide-y divide-slate-200/80">
                  {exhibit.comments.map((comment) =>
                    comment.isAdminAction ? (
                      <li
                        key={comment.id}
                        className="py-2.5 text-xs italic text-[#0f4c5c]"
                      >
                        <strong className="font-semibold">{comment.author}:</strong>{' '}
                        {comment.text}
                      </li>
                    ) : (
                      <li key={comment.id} className="py-3 text-sm leading-snug">
                        <p className="font-medium text-slate-900">
                          {comment.author}
                          {comment.role && (
                            <span className="ml-2 font-normal text-xs text-slate-500">
                              {comment.role}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-slate-700">{comment.text}</p>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </article>
          ))}

          {/* 2147 reconstructed poll */}
          <article className="border border-[#c9d6dc] bg-white p-6 sm:p-7">
            <p className="font-mono-meta text-xs uppercase tracking-[0.12em] text-[#0f4c5c]">
              LELET 2026/04 · Közönségszavazás rekonstrukció
            </p>
            <h2 className="font-display mt-3 text-xl sm:text-2xl font-semibold leading-snug text-slate-900">
              {FUTURE_2147_POLL.question}
            </h2>
            <p className="mt-1.5 text-xs text-slate-500">
              Kattints egy válaszra a 2147-es kiállítás látogatói között!
            </p>

            <div className="mt-5 space-y-2.5">
              {FUTURE_2147_POLL.options.map((opt) => {
                const isSelected = selectedVote === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setSelectedVote((prev) => (prev === opt.id ? null : opt.id))
                    }
                    className={`w-full border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#0f4c5c] bg-[#edf3f6]'
                        : 'border-slate-200 bg-slate-50/60 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="font-medium text-slate-900">{opt.label}</span>
                      <span className="font-mono-meta text-xs font-medium text-slate-700 shrink-0">
                        {opt.pct}%
                      </span>
                    </div>
                    <div className="mt-2 h-[5px] w-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-[#0f4c5c] transition-all duration-300"
                        style={{ width: `${opt.pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 font-mono-meta text-[11px] text-slate-500">
              {FUTURE_2147_POLL.totalLabel}
              {selectedVote ? ' · Szavazatod rögzítve a tárlaton.' : ''}
            </p>
          </article>
        </div>

        {/* Right curatorial sidebar */}
        <aside className="space-y-8 lg:col-span-4 lg:sticky lg:top-20 lg:self-start">
          <section className="border-b border-[#c9d6dc] pb-6">
            <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-slate-500">
              A tárlatról (2147)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              A Digitális Régészeti Intézet különleges időtávlatból mutatja be, hogyan
              reagáltak 2026 emberei azokra az eszközökre, amelyek ma már az ivóvízhez
              hasonlóan természetes részei a mindennapoknak.
            </p>
          </section>

          <section className="border-b border-[#c9d6dc] pb-6">
            <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-slate-500">
              {FUTURE_2147_CLOSING.label}
            </h2>
            <blockquote className="mt-3 font-display italic text-lg leading-snug text-slate-900">
              „{FUTURE_2147_CLOSING.quote}”
            </blockquote>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-slate-500">
              Visszaugrás a forrásokhoz
            </h2>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onJumpToEra('2026')}
                className="inline-flex items-center justify-between rounded-sm border border-[#c9d6dc] bg-white px-3.5 py-2.5 text-xs font-medium text-slate-900 hover:border-[#0f4c5c] cursor-pointer transition-colors"
              >
                <span>2026 · MI-vita csoportfal</span>
                <ArrowLeftRight className="h-3.5 w-3.5 text-[#0f4c5c]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToEra('1905')}
                className="inline-flex items-center justify-between rounded-sm border border-[#c9d6dc] bg-white px-3.5 py-2.5 text-xs font-medium text-slate-900 hover:border-[#78350f] cursor-pointer transition-colors"
              >
                <span>1905 · Fogathajtók archívuma</span>
                <ArrowLeftRight className="h-3.5 w-3.5 text-[#78350f]" aria-hidden="true" />
              </button>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
