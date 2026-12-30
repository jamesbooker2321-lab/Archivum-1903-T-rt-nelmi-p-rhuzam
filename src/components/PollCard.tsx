import { useState } from 'react';
import { ArrowLeftRight, BarChart3, Check } from 'lucide-react';
import type { ArchivePoll } from '../types/archive';
import {
  computePollPercentages,
  formatHungarianCount,
} from '../utils/archiveLogic';

interface PollCardProps {
  poll: ArchivePoll;
  era: '1905' | '2026';
  userVoteOptionId: string | null;
  onVote: (optionId: string) => void;
}

export function PollCard({
  poll,
  era,
  userVoteOptionId,
  onVote,
}: PollCardProps) {
  const [showMirror, setShowMirror] = useState(false);
  const is2026 = era === '2026';

  const author = is2026 ? poll.author2026 : poll.author1905;
  const dateLabel = is2026 ? poll.date2026 : poll.date1905;
  const question = is2026 ? poll.question2026 : poll.question1905;
  const closingNote = is2026 ? poll.closingNote2026 : poll.closingNote1905;

  const { totalVotes, results } = computePollPercentages(
    poll.options,
    userVoteOptionId
  );

  return (
    <article
      id={poll.id}
      tabIndex={-1}
      className={`scroll-mt-20 border p-5 sm:p-7 era-transition ${
        is2026
          ? 'border-stone-200 bg-white'
          : 'border-[#d6cebe] bg-[#fbf9f5]'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono-meta text-xs uppercase tracking-[0.12em] text-stone-500">
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Csoportszavazás · {author}</span>
          </p>
          <p className="mt-1 font-mono-meta text-xs text-stone-500">
            {dateLabel} ·{' '}
            {is2026
              ? poll.accessionCode.replace(/19\d\d/, '2026')
              : poll.accessionCode}
          </p>
        </div>
      </div>

      <h2 className="font-display mt-4 max-w-[60ch] text-xl sm:text-2xl font-semibold leading-snug text-stone-900">
        {question}
      </h2>

      <p className="mt-1.5 text-xs text-stone-600">
        {userVoteOptionId
          ? 'Időutazó szavazatod rögzítve lett a történeti adatok mellett. Bármikor módosíthatod.'
          : 'Kattints egy válaszra, és add le az időutazó szavazatodat a történeti eredmény mellé.'}
      </p>

      <div className="mt-5 space-y-2.5" role="group" aria-label={question}>
        {poll.options.map((opt, idx) => {
          const res = results[idx];
          const label = is2026 ? opt.label2026 : opt.label1905;
          const selected = res.isUserVote;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onVote(opt.id)}
              aria-pressed={selected}
              className={`group relative block w-full border px-4 py-3 text-left cursor-pointer transition-colors ${
                selected
                  ? is2026
                    ? 'border-[#1e3a8a] bg-blue-50/40'
                    : 'border-[#78350f] bg-[#f4ebdc]'
                  : is2026
                    ? 'border-stone-200 bg-stone-50/50 hover:border-stone-400'
                    : 'border-[#dfd8c9] bg-[#f7f3eb]/70 hover:border-[#b5a58d]'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 text-sm font-medium text-stone-900 min-w-0">
                  {selected && (
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span className="leading-snug">{label}</span>
                </span>
                <span className="font-mono-meta flex items-baseline gap-2.5 shrink-0">
                  <span className="hidden sm:inline text-xs text-stone-500">
                    {formatHungarianCount(res.votes)} szavazat
                  </span>
                  <span className="text-sm font-medium text-stone-900 w-10 text-right">
                    {res.percentage}%
                  </span>
                </span>
              </div>

              {/* Clean bottom archival bar track — zero collision with numbers */}
              <div
                aria-hidden="true"
                className={`mt-2.5 h-[5px] w-full overflow-hidden ${
                  is2026 ? 'bg-stone-200/80' : 'bg-[#e5dccb]'
                }`}
              >
                <div
                  className={`h-full transition-all duration-300 ${
                    selected
                      ? is2026
                        ? 'bg-[#1e3a8a]'
                        : 'bg-[#78350f]'
                      : is2026
                        ? 'bg-stone-500'
                        : 'bg-[#9b8870]'
                  }`}
                  style={{ width: `${res.percentage}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200/90 pt-3 text-xs text-stone-600">
        <span className="font-mono-meta">
          {formatHungarianCount(totalVotes)} szavazat ·{' '}
          {userVoteOptionId
            ? 'Az eredeti szavazás lezárult (+1 időutazó voks)'
            : 'A szavazás lezárult.'}
        </span>
        <span className="italic text-stone-700">{closingNote}</span>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowMirror((prev) => !prev)}
          aria-expanded={showMirror}
          className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer hover:underline underline-offset-4 ${
            is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{showMirror ? 'Tükörkép elrejtése' : 'Miért ilyen egyoldalú ez az eredmény?'}</span>
        </button>
        {showMirror && (
          <p className="mt-2.5 border border-stone-200 bg-stone-50/80 p-3.5 text-xs leading-relaxed text-stone-700">
            <strong className="font-medium text-stone-900">{poll.mirrorHeadline}</strong>{' '}
            {poll.mirrorNote}
          </p>
        )}
      </div>
    </article>
  );
}
