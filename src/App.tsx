import { useEffect, useMemo, useState } from 'react';
import { AcademyModal } from './components/AcademyModal';
import { AdventureGame } from './components/AdventureGame';
import { EpilogueSection } from './components/EpilogueSection';
import { Future2147Section } from './components/Future2147Section';
import { HeroSection } from './components/HeroSection';
import { ParallelMatrix } from './components/ParallelMatrix';
import { PollCard } from './components/PollCard';
import { PostCard } from './components/PostCard';
import { ReaderVoicesSection } from './components/ReaderVoicesSection';
import { SidebarRail } from './components/SidebarRail';
import { SponsoredAdCard } from './components/SponsoredAdCard';
import { TopBar } from './components/TopBar';
import { ARCHIVE_POLL, ARCHIVE_POSTS, SPONSORED_AD } from './data/archiveData';
import type {
  ContentFilter,
  EraMode,
  ReactionKey,
  UserArchiveState,
} from './types/archive';
import type { GameState, PersistedGameProgress } from './types/game';
import {
  buildUserComment,
  filterArchivePosts,
  toggleReactionState,
} from './utils/archiveLogic';
import { applyGameChoice, createInitialGameState } from './utils/gameLogic';

const STORAGE_KEY = 'archivum-1903-state-v1';
const GAME_PROGRESS_KEY = 'archivum-1903-game-progress-v1';

const DEFAULT_GAME_PROGRESS: PersistedGameProgress = {
  unlockedEndingIds: [],
  bestMoney: 120,
  runsCompleted: 0,
};

function loadGameProgress(): PersistedGameProgress {
  try {
    const raw = window.localStorage.getItem(GAME_PROGRESS_KEY);
    if (!raw) return DEFAULT_GAME_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedGameProgress>;
    return {
      unlockedEndingIds: Array.isArray(parsed.unlockedEndingIds)
        ? parsed.unlockedEndingIds
        : [],
      bestMoney: typeof parsed.bestMoney === 'number' ? parsed.bestMoney : 120,
      runsCompleted:
        typeof parsed.runsCompleted === 'number' ? parsed.runsCompleted : 0,
    };
  } catch {
    return DEFAULT_GAME_PROGRESS;
  }
}

const DEFAULT_USER_STATE: UserArchiveState = {
  userReactions: {},
  pollVoteOptionId: null,
  userComments: {},
  readPostIds: ['post-1905-kovacs'],
  academyEnrollment: null,
};

function loadPersistedState(): UserArchiveState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<UserArchiveState>;
    return {
      userReactions: parsed.userReactions ?? {},
      pollVoteOptionId: parsed.pollVoteOptionId ?? null,
      userComments: parsed.userComments ?? {},
      readPostIds: Array.isArray(parsed.readPostIds) ? parsed.readPostIds : [],
      academyEnrollment: parsed.academyEnrollment ?? null,
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export default function App() {
  const [eraMode, setEraMode] = useState<EraMode>('1905');
  const [filter, setFilter] = useState<ContentFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);
  const [academyModalOpen, setAcademyModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [userState, setUserState] = useState<UserArchiveState>(() => loadPersistedState());
  const [gameState, setGameState] = useState<GameState>(() => createInitialGameState());
  const [gameProgress, setGameProgress] = useState<PersistedGameProgress>(() =>
    loadGameProgress()
  );

  const activeFeedEra: '1905' | '2026' = eraMode === '2026' ? '2026' : '1905';
  const is2026Accent = eraMode === '2026';
  const is2147Mode = eraMode === '2147';

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // Ignore storage quota issues
    }
  }, [userState]);

  useEffect(() => {
    try {
      window.localStorage.setItem(GAME_PROGRESS_KEY, JSON.stringify(gameProgress));
    } catch {
      // Ignore storage quota issues
    }
  }, [gameProgress]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredPosts = useMemo(
    () => filterArchivePosts(ARCHIVE_POSTS, filter, searchQuery, activeFeedEra),
    [filter, searchQuery, activeFeedEra]
  );

  const showPoll = useMemo(() => {
    if (filter === 'pinned' || filter === 'post') return false;
    const q = searchQuery.trim().toLocaleLowerCase('hu-HU');
    if (!q) return true;
    const text =
      activeFeedEra === '2026'
        ? `${ARCHIVE_POLL.author2026} ${ARCHIVE_POLL.question2026} ${ARCHIVE_POLL.options.map((o) => o.label2026).join(' ')}`
        : `${ARCHIVE_POLL.author1905} ${ARCHIVE_POLL.question1905} ${ARCHIVE_POLL.options.map((o) => o.label1905).join(' ')}`;
    return text.toLocaleLowerCase('hu-HU').includes(q);
  }, [filter, searchQuery, activeFeedEra]);

  const hasUserData =
    Object.values(userState.userReactions).some((arr) => arr.length > 0) ||
    userState.pollVoteOptionId !== null ||
    Object.values(userState.userComments).some((arr) => arr.length > 0) ||
    userState.academyEnrollment !== null;

  const markRead = (postId: string) => {
    setUserState((prev) => {
      if (prev.readPostIds.includes(postId)) return prev;
      return {
        ...prev,
        readPostIds: [...prev.readPostIds, postId],
      };
    });
  };

  const handleToggleReaction = (postId: string, reaction: ReactionKey) => {
    setUserState((prev) => ({
      ...prev,
      userReactions: toggleReactionState(prev.userReactions, postId, reaction),
    }));
  };

  const handleVotePoll = (optionId: string) => {
    setUserState((prev) => ({
      ...prev,
      pollVoteOptionId: prev.pollVoteOptionId === optionId ? null : optionId,
      readPostIds: prev.readPostIds.includes(ARCHIVE_POLL.id)
        ? prev.readPostIds
        : [...prev.readPostIds, ARCHIVE_POLL.id],
    }));
  };

  const handleAddComment = (postId: string, author: string, text: string) => {
    const newComment = buildUserComment(
      `user-${Date.now()}`,
      author,
      activeFeedEra === '2026' ? 'Időutazó olvasó (2026)' : 'Időutazó látogató',
      text
    );
    setUserState((prev) => ({
      ...prev,
      userComments: {
        ...prev.userComments,
        [postId]: [...(prev.userComments[postId] ?? []), newComment],
      },
    }));
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setUserState((prev) => ({
      ...prev,
      userComments: {
        ...prev.userComments,
        [postId]: (prev.userComments[postId] ?? []).filter((c) => c.id !== commentId),
      },
    }));
  };

  const handleResetArchive = () => {
    setUserState(DEFAULT_USER_STATE);
    setSearchQuery('');
    setFilter('all');
  };

  const handleGameChoice = (choiceId: string) => {
    const next = applyGameChoice(gameState, choiceId);
    setGameState(next);
    if (next.completedEndingId && !gameState.completedEndingId) {
      const endingId = next.completedEndingId;
      setGameProgress((prev) => ({
        unlockedEndingIds: prev.unlockedEndingIds.includes(endingId)
          ? prev.unlockedEndingIds
          : [...prev.unlockedEndingIds, endingId],
        bestMoney: Math.max(prev.bestMoney, next.stats.money),
        runsCompleted: prev.runsCompleted + 1,
      }));
    }
  };

  const handleRestartGame = () => {
    setGameState(createInitialGameState());
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'csoportfal' && eraMode === 'parallel') {
      setEraMode('1905');
    }
    if (sectionId === 'parhuzam') {
      document.getElementById('parhuzam')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const handleJumpToPost = (postId: string) => {
    if (eraMode === 'parallel') {
      setEraMode('1905');
    }
    setFilter('all');
    setSearchQuery('');
    setHighlightedPostId(postId);
    markRead(postId);
    setTimeout(() => {
      const el = document.getElementById(postId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.focus({ preventScroll: true });
      }
    }, 60);
    setTimeout(() => {
      setHighlightedPostId((curr) => (curr === postId ? null : curr));
    }, 2800);
  };

  const earlyPosts = filteredPosts
    .filter((p) => p.year < 1908)
    .sort((a, b) => a.year - b.year);
  const laterPosts = filteredPosts
    .filter((p) => p.year >= 1908)
    .sort((a, b) => a.year - b.year);

  return (
    <div
      className={`min-h-screen overflow-x-clip era-transition ${
        is2147Mode
          ? 'bg-[#f4f7f9] text-slate-900'
          : is2026Accent
            ? 'bg-white text-stone-900'
            : 'bg-[#fbf9f5] text-[#1c1917]'
      }`}
    >
      <TopBar
        eraMode={eraMode}
        scrollProgress={scrollProgress}
        onToggleEra={() =>
          setEraMode((prev) => (prev === '2026' ? '1905' : '2026'))
        }
        onNavigateSection={handleNavigateSection}
      />

      <main>
        <HeroSection
          eraMode={eraMode}
          filter={filter}
          searchQuery={searchQuery}
          onEraModeChange={(mode) => {
            setEraMode(mode);
            if (mode === 'parallel') {
              setTimeout(() => {
                document
                  .getElementById('parhuzam')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }, 30);
            }
          }}
          onFilterChange={setFilter}
          onSearchChange={setSearchQuery}
        />

        {/* 2147 reverse time-travel archaeological exhibition */}
        {is2147Mode && (
          <Future2147Section
            onJumpToEra={(era) => {
              setEraMode(era);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Main Archival Feed + Curatorial Sidebar */}
        {eraMode !== 'parallel' && !is2147Mode && (
          <section
            id="csoportfal"
            className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-6 lg:col-span-8">
                {earlyPosts.map((post) => (
                  <PostCard
                    key={`${post.id}-${activeFeedEra}`}
                    post={post}
                    era={activeFeedEra}
                    activeReactions={userState.userReactions[post.id] ?? []}
                    userComments={userState.userComments[post.id] ?? []}
                    isHighlighted={highlightedPostId === post.id}
                    isRead={userState.readPostIds.includes(post.id)}
                    onToggleReaction={handleToggleReaction}
                    onAddComment={handleAddComment}
                    onDeleteUserComment={handleDeleteComment}
                    onMarkRead={markRead}
                  />
                ))}

                {showPoll && (
                  <PollCard
                    poll={ARCHIVE_POLL}
                    era={activeFeedEra}
                    userVoteOptionId={userState.pollVoteOptionId}
                    onVote={handleVotePoll}
                  />
                )}

                {laterPosts.map((post) => (
                  <PostCard
                    key={`${post.id}-${activeFeedEra}`}
                    post={post}
                    era={activeFeedEra}
                    activeReactions={userState.userReactions[post.id] ?? []}
                    userComments={userState.userComments[post.id] ?? []}
                    isHighlighted={highlightedPostId === post.id}
                    isRead={userState.readPostIds.includes(post.id)}
                    onToggleReaction={handleToggleReaction}
                    onAddComment={handleAddComment}
                    onDeleteUserComment={handleDeleteComment}
                    onMarkRead={markRead}
                  />
                ))}

                {filteredPosts.length === 0 && !showPoll && (
                  <div className="border border-stone-300 bg-stone-50/70 p-10 text-center">
                    <p className="font-display text-lg font-medium text-stone-900">
                      Nincs találat a jelenlegi szűrésre
                    </p>
                    <p className="mt-1 text-sm text-stone-600">
                      Próbálj meg másik kifejezést keresni, vagy töröld a szűrőket.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFilter('all');
                        setSearchQuery('');
                      }}
                      className="mt-4 rounded-sm bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
                    >
                      Szűrők törlése
                    </button>
                  </div>
                )}

                {/* Sponsored Academy Ad */}
                {filter === 'all' && !searchQuery.trim() && (
                  <SponsoredAdCard
                    ad={SPONSORED_AD}
                    era={activeFeedEra}
                    enrolledOrg={
                      userState.academyEnrollment
                        ? userState.academyEnrollment.era === '2026'
                          ? 'Prompt Akadémia'
                          : 'Automobil Akadémia'
                        : null
                    }
                    onOpenEnroll={() => setAcademyModalOpen(true)}
                  />
                )}
              </div>

              <div className="lg:col-span-4">
                <SidebarRail
                  era={activeFeedEra}
                  posts={ARCHIVE_POSTS}
                  poll={ARCHIVE_POLL}
                  readPostIds={userState.readPostIds}
                  hasUserData={hasUserData}
                  onJumpToItem={handleJumpToPost}
                  onResetArchive={handleResetArchive}
                />
              </div>
            </div>
          </section>
        )}

        {/* Interactive 1905 Budapest coachman text adventure */}
        <AdventureGame
          gameState={gameState}
          progress={gameProgress}
          is2026Accent={is2026Accent}
          onChoose={handleGameChoice}
          onRestart={handleRestartGame}
        />

        {/* Parallel comparison table (always accessible, prominent in Parallel mode) */}
        <ParallelMatrix
          is2026Accent={is2026Accent}
          onJumpToPost={handleJumpToPost}
        />

        {/* Synthesized real comment echoes from the 2026 discussion */}
        <ReaderVoicesSection is2026Accent={is2026Accent} />

        {/* Epilogue pull quote & 20-year horizon curve */}
        <EpilogueSection is2026Accent={is2026Accent} />
      </main>

      <footer
        className={`border-t py-8 text-xs text-stone-500 ${
          is2026Accent
            ? 'border-stone-200 bg-stone-50'
            : 'border-[#d6cebe] bg-[#f2eee6]'
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <p>
            Archívum 1903 — Szatirikus történelmi gondolatkísérlet (1905 ↔ 2026)
          </p>
          <p className="font-mono-meta">
            Képzeletbeli csoportbeszélgetés · Osztrák–Magyar Monarchia / Budapest
          </p>
        </div>
      </footer>

      <AcademyModal
        open={academyModalOpen}
        era={activeFeedEra}
        existingEnrollment={userState.academyEnrollment}
        onClose={() => setAcademyModalOpen(false)}
        onSubmitEnrollment={(payload) =>
          setUserState((prev) => ({
            ...prev,
            academyEnrollment: {
              ...payload,
              enrolledAt: new Date().toISOString(),
            },
          }))
        }
        onClearEnrollment={() =>
          setUserState((prev) => ({
            ...prev,
            academyEnrollment: null,
          }))
        }
      />
    </div>
  );
}
