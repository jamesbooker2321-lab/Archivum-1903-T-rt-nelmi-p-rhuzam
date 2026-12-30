import { useState } from 'react';
import { HORIZON_MILESTONES } from '../data/archiveData';

interface EpilogueSectionProps {
  is2026Accent: boolean;
}

export function EpilogueSection({ is2026Accent }: EpilogueSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = HORIZON_MILESTONES[selectedIndex];

  // Minimal curve plotting perceived progress over 20 years
  const points = HORIZON_MILESTONES.map((m, i) => {
    const x = 32 + i * 112;
    const y = 112 - (m.capabilityRatio / 100) * 86;
    return { x, y, milestone: m, index: i };
  });

  const pathData = `M ${points[0].x} ${points[0].y} C ${points[0].x + 55} ${points[0].y}, ${points[1].x - 45} ${points[1].y + 8}, ${points[1].x} ${points[1].y} S ${points[2].x - 45} ${points[2].y + 10}, ${points[2].x} ${points[2].y} S ${points[3].x - 50} ${points[3].y}, ${points[3].x} ${points[3].y}`;

  return (
    <section
      id="utoszo"
      className={`scroll-mt-16 border-t py-16 sm:py-24 era-transition ${
        is2026Accent
          ? 'border-stone-200 bg-white'
          : 'border-[#d6cebe] bg-[#fbf9f5]'
      }`}
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <p className="text-center font-mono-meta text-xs uppercase tracking-[0.16em] text-stone-500">
          Utószó · A húszéves látóhatár
        </p>

        <blockquote className="mt-8 border-y border-stone-300/90 py-10 text-center">
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] italic leading-[1.35] text-stone-900 mx-auto max-w-3xl">
            „A fogathajtók többsége valószínűleg azt próbálta megjósolni, hogy a jelenlegi automobil mire képes. A jövőjüket viszont az határozta meg, hogy húsz év múlva mire lesz képes.”
          </p>
          <footer className="mt-6 text-sm text-stone-600">
            És talán ma mi is ugyanezt a hibát követjük el.
          </footer>
        </blockquote>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-stone-600">
          A történelmi párhuzam természetesen nem tökéletes, de van benne egy különösen érdekes gondolat. Válaszd ki az időtávot lentebb, és hasonlítsd össze a két korszak átalakulását.
        </p>

        {/* Interactive 20-year horizon switcher */}
        <div className="mt-12 border border-stone-300/90 bg-stone-50/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-stone-900">
              Időtáv: +{active.offsetYears} év
            </h3>

            <div
              role="group"
              aria-label="Húszéves időtáv választó"
              className="inline-flex items-center gap-1 rounded-sm bg-stone-200/70 p-1"
            >
              {HORIZON_MILESTONES.map((m, i) => {
                const isSelected = i === selectedIndex;
                return (
                  <button
                    key={m.offsetYears}
                    type="button"
                    onClick={() => setSelectedIndex(i)}
                    aria-pressed={isSelected}
                    className={`rounded-sm px-3 py-1.5 font-mono-meta text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-white font-medium text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    +{m.offsetYears} év
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle archival curve SVG */}
          <div className="mt-6 overflow-hidden">
            <svg
              viewBox="0 0 420 138"
              className="w-full h-auto max-h-40"
              role="img"
              aria-label="A technológiai érettség és elterjedés görbéje húsz éves időtávon"
            >
              <line
                x1="20"
                y1="112"
                x2="380"
                y2="112"
                stroke="#d6cebe"
                strokeWidth="1"
              />
              <line
                x1="20"
                y1="68"
                x2="380"
                y2="68"
                stroke="#e7e1d6"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <path
                d={pathData}
                fill="none"
                stroke={is2026Accent ? '#1e3a8a' : '#78350f'}
                strokeWidth="2"
              />
              {points.map((pt) => {
                const isSelected = pt.index === selectedIndex;
                return (
                  <g
                    key={pt.index}
                    onClick={() => setSelectedIndex(pt.index)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6 : 4}
                      fill={
                        isSelected
                          ? is2026Accent
                            ? '#1e3a8a'
                            : '#78350f'
                          : '#fbf9f5'
                      }
                      stroke={is2026Accent ? '#1e3a8a' : '#78350f'}
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y="128"
                      textAnchor="middle"
                      fill={isSelected ? '#1c1917' : '#78716c'}
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {pt.milestone.year1905} / {pt.milestone.year2026}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-stone-200 pt-5 md:grid-cols-2">
            <div>
              <p className="font-mono-meta text-xs text-stone-500">
                {active.year1905} · Automobil-korszak
              </p>
              <h4 className="font-display mt-1 text-lg font-semibold text-stone-900">
                {active.title1905}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                {active.detail1905}
              </p>
            </div>
            <div>
              <p className="font-mono-meta text-xs text-stone-500">
                {active.year2026} · MI-korszak
              </p>
              <h4 className="font-display mt-1 text-lg font-semibold text-stone-900">
                {active.title2026}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                {active.detail2026}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
