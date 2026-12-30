import { RotateCcw, Compass, ArrowRight, Award } from 'lucide-react';
import { GAME_ENDINGS, GAME_SCENES } from '../data/gameData';
import type { GameState, PersistedGameProgress } from '../types/game';
import { formatDeltaLabel } from '../utils/gameLogic';
import { NewspaperResultCard } from './NewspaperResultCard';

interface AdventureGameProps {
  gameState: GameState;
  progress: PersistedGameProgress;
  is2026Accent: boolean;
  onChoose: (choiceId: string) => void;
  onRestart: () => void;
}

const STANCE_LABELS: Record<'adapt' | 'resist' | 'hybrid', string> = {
  adapt: 'Alkalmazkodás',
  resist: 'Ellenállás',
  hybrid: 'Középút',
};

export function AdventureGame({
  gameState,
  progress,
  is2026Accent,
  onChoose,
  onRestart,
}: AdventureGameProps) {
  const currentScene = GAME_SCENES[gameState.currentSceneIndex];
  const completedEnding = gameState.completedEndingId
    ? GAME_ENDINGS[gameState.completedEndingId]
    : null;
  const totalEndings = Object.keys(GAME_ENDINGS).length;
  const accentText = is2026Accent ? 'text-[#1e3a8a]' : 'text-[#78350f]';
  const accentBg = is2026Accent
    ? 'bg-[#1e3a8a] text-white hover:bg-[#172f70]'
    : 'bg-[#78350f] text-[#fbf9f5] hover:bg-[#5c280b]';
  const surfaceBorder = is2026Accent ? 'border-stone-200' : 'border-[#d6cebe]';

  return (
    <section
      id="kalandjatek"
      className={`scroll-mt-20 border-t py-14 sm:py-20 era-transition ${
        is2026Accent
          ? 'border-stone-200 bg-white'
          : 'border-[#d6cebe] bg-[#f7f3eb]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Szöveges kalandjáték · 1905–1912 · Budapest</span>
            </p>
            <h2
              className="font-display mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900"
              style={{ textWrap: 'balance' }}
            >
              A konflis és a gép: túléled-e a fordulatot?
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-stone-700">
              Te vagy Kovács József, tizenkét éve hűséges pesti bérkocsis. Öt sorsdöntő fordulón át döntheted el, hogyan reagálsz az automobilok terjedésére.
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs text-stone-600 font-mono-meta shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Befejezések: {progress.unlockedEndingIds.length} / {totalEndings}
              </span>
            </span>
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-950 underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Újrakezdés</span>
            </button>
          </div>
        </div>

        {/* Clean unboxed stat bar */}
        <div
          className={`mt-8 grid grid-cols-1 gap-4 border-y py-4 sm:grid-cols-3 ${surfaceBorder}`}
        >
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
              Pénztárca
            </p>
            <p className="mt-1 font-mono-meta text-xl font-medium text-stone-900">
              {gameState.stats.money} korona
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                Hírnév a céhben
              </span>
              <span className="font-mono-meta text-sm font-medium text-stone-900">
                {gameState.stats.guildReputation}%
              </span>
            </div>
            <div className="mt-2 h-[5px] w-full bg-stone-200/90 overflow-hidden">
              <div
                className="h-full bg-stone-700 transition-all duration-300"
                style={{ width: `${gameState.stats.guildReputation}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                Alkalmazkodás
              </span>
              <span className="font-mono-meta text-sm font-medium text-stone-900">
                {gameState.stats.adaptability}%
              </span>
            </div>
            <div className="mt-2 h-[5px] w-full bg-stone-200/90 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  is2026Accent ? 'bg-[#1e3a8a]' : 'bg-[#78350f]'
                }`}
                style={{ width: `${gameState.stats.adaptability}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main 2-column layout: Active Scene / Ending + Decision Journal */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Previous turn consequence notice */}
            {gameState.lastOutcome && (
              <div
                className={`mb-5 border p-4 text-sm leading-relaxed ${
                  is2026Accent
                    ? 'border-stone-200 bg-stone-50 text-stone-800'
                    : 'border-[#d6cebe] bg-[#fbf9f5] text-stone-800'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                    Előző döntésed eredménye ({gameState.lastOutcome.year})
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 font-mono-meta text-[11px] text-stone-600">
                    {[
                      formatDeltaLabel(gameState.lastOutcome.delta.money, 'K'),
                      formatDeltaLabel(
                        gameState.lastOutcome.delta.guildReputation,
                        'hírnév'
                      ),
                      formatDeltaLabel(
                        gameState.lastOutcome.delta.adaptability,
                        'alkalmazkodás'
                      ),
                    ]
                      .filter(Boolean)
                      .map((item, i) => (
                        <span key={i}>{item}</span>
                      ))}
                  </div>
                </div>
                <p className="mt-1.5">{gameState.lastOutcome.consequence}</p>
              </div>
            )}

            {/* Ending screen OR Active turn */}
            {completedEnding ? (
              <div
                className={`border p-6 sm:p-8 ${
                  is2026Accent
                    ? 'border-[#1e3a8a]/40 bg-blue-50/20'
                    : 'border-[#78350f]/40 bg-[#fbf9f5]'
                }`}
              >
                <p className={`font-mono-meta text-xs uppercase tracking-[0.14em] ${accentText}`}>
                  Végjáték · {completedEnding.yearLabel}
                </p>
                <h3 className="font-display mt-3 text-2xl sm:text-3xl font-semibold text-stone-900">
                  {completedEnding.title}
                </h3>
                <p className="mt-4 text-base font-medium leading-relaxed text-stone-900">
                  {completedEnding.summary}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-700">
                  {completedEnding.epilogue}
                </p>
                <p className="mt-6 border-t border-stone-300/80 pt-4 font-display italic text-lg text-stone-800">
                  „{completedEnding.moral}”
                </p>

                <NewspaperResultCard
                  ending={completedEnding}
                  stats={gameState.stats}
                />

                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-stone-200/90 pt-5">
                  <button
                    type="button"
                    onClick={onRestart}
                    className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-medium cursor-pointer transition-colors ${accentBg}`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Új életút kezdése (1905)</span>
                  </button>
                  <span className="font-mono-meta text-xs text-stone-500">
                    Próbálj ki másik stratégiát más befejezéshez ({progress.unlockedEndingIds.length}/{totalEndings} feloldva).
                  </span>
                </div>
              </div>
            ) : currentScene ? (
              <div
                className={`border p-6 sm:p-8 ${
                  is2026Accent
                    ? 'border-stone-200 bg-white'
                    : 'border-[#d6cebe] bg-[#fbf9f5]'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono-meta text-xs uppercase tracking-[0.12em] text-stone-500">
                    {currentScene.turnNumber} / {GAME_SCENES.length}. forduló · {currentScene.year}. {currentScene.monthLabel}
                  </p>
                  <p className="text-xs italic text-stone-500">
                    {currentScene.location}
                  </p>
                </div>

                <h3 className="font-display mt-3 text-2xl sm:text-[1.75rem] font-semibold leading-snug text-stone-900">
                  {currentScene.title}
                </h3>

                <div className="mt-4 max-w-[66ch] space-y-3 text-[15.5px] leading-[1.7] text-stone-800">
                  {currentScene.narrative.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-7 space-y-2.5" role="group" aria-label="Választási lehetőségek">
                  <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
                    Mit teszel?
                  </p>
                  {currentScene.choices.map((choice, idx) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => onChoose(choice.id)}
                      className={`group flex w-full items-start justify-between gap-4 border p-4 text-left cursor-pointer transition-colors ${
                        is2026Accent
                          ? 'border-stone-200 bg-stone-50/60 hover:border-[#1e3a8a] hover:bg-blue-50/30'
                          : 'border-[#d8cebc] bg-[#f4eee2]/70 hover:border-[#78350f] hover:bg-[#efe6d4]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="font-mono-meta text-[11px] text-stone-500">
                          {idx + 1}. választás · {STANCE_LABELS[choice.stance]}
                        </span>
                        <span className="mt-1 block text-sm sm:text-[15px] font-medium leading-snug text-stone-900">
                          {choice.label}
                        </span>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-stone-400 transition-transform group-hover:translate-x-0.5 group-hover:text-stone-900"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right column: Archival Decision Journal */}
          <aside className="lg:col-span-4">
            <div className={`border-b pb-3 ${surfaceBorder}`}>
              <h3 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-stone-500">
                Útinapló ({gameState.history.length}/{GAME_SCENES.length})
              </h3>
            </div>

            {gameState.history.length === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                Még nem hoztál döntést. Válassz az első forduló lehetőségei közül, és itt követheted Kovács József történetének fordulópontjait.
              </p>
            ) : (
              <ol className="mt-2 divide-y divide-stone-200/80">
                {gameState.history.map((entry) => (
                  <li key={entry.sceneId} className="py-3.5 text-sm">
                    <p className="font-mono-meta text-[11px] text-stone-500">
                      {entry.year} · {entry.sceneTitle} · {STANCE_LABELS[entry.stance]}
                    </p>
                    <p className="mt-1 leading-snug text-stone-800">
                      {entry.journalNote}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
