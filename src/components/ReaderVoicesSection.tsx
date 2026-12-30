import { MessageSquareQuote } from 'lucide-react';
import { REAL_COMMENT_ECHOES } from '../data/archiveData';

interface ReaderVoicesSectionProps {
  is2026Accent: boolean;
}

export function ReaderVoicesSection({ is2026Accent }: ReaderVoicesSectionProps) {
  return (
    <section
      id="visszhangok"
      className={`scroll-mt-20 border-t py-14 sm:py-16 era-transition ${
        is2026Accent
          ? 'border-stone-200 bg-stone-50'
          : 'border-[#d6cebe] bg-[#fbf9f5]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
            <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Komment-visszhangok · 2026. december</span>
          </p>
          <h2
            className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900"
            style={{ textWrap: 'balance' }}
          >
            Ami a valódi kommentekben is elhangzott
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            A párhuzam persze sosem tökéletes — és az olvasók pontosan rá is mutattak a legélesebb ellenvetésekre és a legjobb poénokra.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {REAL_COMMENT_ECHOES.map((echo) => (
            <article
              key={echo.id}
              className={`border-t pt-4 ${
                is2026Accent ? 'border-stone-300' : 'border-[#d6cebe]'
              }`}
            >
              <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                {echo.theme}
              </p>
              <blockquote className="mt-2 font-display text-lg font-medium leading-snug text-stone-900">
                „{echo.quote}”
              </blockquote>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {echo.reflection}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
