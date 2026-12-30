import type {
  ArchivePost,
  CommentItem,
  ContentFilter,
  PollOption,
  ReactionKey,
} from '../types/archive';

/**
 * Formats integer counts in Hungarian archival style:
 * e.g. 14872 -> "14 872", 1200 -> "1,2 E", 342 -> "342"
 */
export function formatHungarianCount(value: number, compact = false): string {
  const safe = Math.max(0, Math.round(value));
  if (compact && safe >= 1000) {
    const thousands = safe / 1000;
    const formatted = thousands.toFixed(1).replace('.', ',');
    return `${formatted.endsWith(',0') ? formatted.slice(0, -2) : formatted} E`;
  }
  return safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export interface PollOptionResult {
  id: string;
  votes: number;
  percentage: number;
  isUserVote: boolean;
}

/**
 * Computes vote totals and integer percentages that reliably sum to 100%
 * using the largest-remainder method so UI tables never drift to 99% or 101%.
 */
export function computePollPercentages(
  options: PollOption[],
  userVoteOptionId: string | null
): { totalVotes: number; results: PollOptionResult[] } {
  const rawVotes = options.map((opt) => ({
    id: opt.id,
    votes: opt.baseVotes + (userVoteOptionId === opt.id ? 1 : 0),
    isUserVote: userVoteOptionId === opt.id,
  }));

  const totalVotes = rawVotes.reduce((sum, item) => sum + item.votes, 0);
  if (totalVotes === 0 || rawVotes.length === 0) {
    return {
      totalVotes: 0,
      results: rawVotes.map((item) => ({ ...item, percentage: 0 })),
    };
  }

  const exact = rawVotes.map((item) => {
    const pct = (item.votes / totalVotes) * 100;
    const floored = Math.floor(pct);
    return {
      ...item,
      floored,
      remainder: pct - floored,
    };
  });

  let remainderPoints = 100 - exact.reduce((sum, item) => sum + item.floored, 0);
  const byRemainder = exact
    .map((item, idx) => ({ idx, remainder: item.remainder }))
    .sort((a, b) => b.remainder - a.remainder);

  const additions = new Array(exact.length).fill(0);
  for (let i = 0; i < remainderPoints && i < byRemainder.length; i++) {
    additions[byRemainder[i].idx] = 1;
  }

  return {
    totalVotes,
    results: exact.map((item, idx) => ({
      id: item.id,
      votes: item.votes,
      percentage: item.floored + additions[idx],
      isUserVote: item.isUserVote,
    })),
  };
}

/**
 * Toggles a single reaction key for a post in the user's reaction state map.
 */
export function toggleReactionState(
  current: Record<string, ReactionKey[]>,
  postId: string,
  reaction: ReactionKey
): Record<string, ReactionKey[]> {
  const existing = current[postId] ?? [];
  const hasReaction = existing.includes(reaction);
  const updated = hasReaction
    ? existing.filter((item) => item !== reaction)
    : [...existing, reaction];

  return {
    ...current,
    [postId]: updated,
  };
}

export interface ModerationVerdict {
  flagged: boolean;
  ruleNumber?: number;
  adminMessage?: string;
}

const BANNED_PATTERNS_1905: Array<{ pattern: RegExp; ruleNumber: number; message: string }> = [
  {
    pattern: /tanulj\s+meg\s+automobilozni|tanulj\s+automobil/i,
    ruleNumber: 4,
    message:
      'Adminisztrátor megjegyzés (4. szabály): A „tanulj meg automobilozni” jellegű hozzászólást ideiglenesen megjelöltük moderálásra.',
  },
  {
    pattern: /benzin\s*(eladó|akció|ár|kút)|benzinkeresked/i,
    ruleNumber: 3,
    message:
      'Adminisztrátor megjegyzés (3. szabály): Benzinkereskedők csak adminisztrátori engedéllyel hirdethetnek a csoportban.',
  },
  {
    pattern: /vásárolj\s+automobilt|automobil\s+akció|olcsó\s+automobil|ford\s+t-?modell\s+eladó/i,
    ruleNumber: 1,
    message:
      'Adminisztrátor megjegyzés (1. szabály): Az automobilok reklámozása a csoportban szigorúan tilos!',
  },
  {
    pattern: /haszontalan\s+ló|elavult\s+ló|buta\s+ló|lassú\s+ló/i,
    ruleNumber: 2,
    message:
      'Adminisztrátor megjegyzés (2. szabály): A lovak képességeinek becsmérlése figyelmeztetést (vagy kizárást) von maga után.',
  },
];

const BANNED_PATTERNS_2026: Array<{ pattern: RegExp; ruleNumber: number; message: string }> = [
  {
    pattern: /tanulj\s+meg\s+(promptolni|ai-t\s+használni)|tanulj\s+prompt/i,
    ruleNumber: 4,
    message:
      'Adminisztrátor megjegyzés (4. szabály): A „tanulj meg promptolni” jellegű hozzászólásokat a szabályzat szerint moderáljuk.',
  },
  {
    pattern: /gpu\s*(eladó|bérelhető|akció)|api\s+kredit\s+eladó|token\s+csomag/i,
    ruleNumber: 3,
    message:
      'Adminisztrátor megjegyzés (3. szabály): GPU- és token-viszonteladók csak adminisztrátori engedéllyel posztolhatnak.',
  },
  {
    pattern: /próbáld\s+ki\s+a\s+mi\s+ai|ai\s+előfizetés\s+akció|ingyenes\s+ai\s+eszköz/i,
    ruleNumber: 1,
    message:
      'Adminisztrátor megjegyzés (1. szabály): Az AI-termékek reklámozása tilos a csoportban!',
  },
  {
    pattern: /lassú\s+ember|elavult\s+szakember|felesleges\s+ember/i,
    ruleNumber: 2,
    message:
      'Adminisztrátor megjegyzés (2. szabály): Az emberi tapasztalat becsmérlése azonnali kizárással jár.',
  },
];

/**
 * Checks a newly typed comment against the fictional group's 5 rules.
 */
export function checkAdminModerationRule(
  text: string,
  era: '1905' | '2026'
): ModerationVerdict {
  const normalized = text.trim();
  if (!normalized) {
    return { flagged: false };
  }
  const rules = era === '1905' ? BANNED_PATTERNS_1905 : BANNED_PATTERNS_2026;
  for (const rule of rules) {
    if (rule.pattern.test(normalized)) {
      return {
        flagged: true,
        ruleNumber: rule.ruleNumber,
        adminMessage: rule.message,
      };
    }
  }
  return { flagged: false };
}

/**
 * Filters archive posts by category tab and optional Hungarian search text.
 */
export function filterArchivePosts(
  posts: ArchivePost[],
  filter: ContentFilter,
  query: string,
  era: '1905' | '2026'
): ArchivePost[] {
  const trimmed = query.trim().toLocaleLowerCase('hu-HU');

  return posts.filter((post) => {
    if (filter === 'poll') return false;
    if (filter === 'pinned' && !post.isPinned) return false;

    if (!trimmed) return true;

    const variant = era === '1905' ? post.era1905 : post.era2026;
    const haystack = [
      variant.author,
      variant.role ?? '',
      variant.headline ?? '',
      variant.dateLabel,
      ...variant.paragraphs,
      ...(variant.numberedList ?? []),
      variant.closingLine ?? '',
      ...variant.comments.map((c) => `${c.author} ${c.text}`),
      post.mirrorHeadline,
      post.mirrorNote,
    ]
      .join(' ')
      .toLocaleLowerCase('hu-HU');

    return haystack.includes(trimmed);
  });
}

/**
 * Computes normalized reading progress percentage (0..100).
 */
export function computeReadProgress(readIds: string[], totalCount: number): number {
  if (totalCount <= 0) return 0;
  const uniqueRead = new Set(readIds).size;
  return Math.min(100, Math.round((uniqueRead / totalCount) * 100));
}

export interface AcademyValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    email?: string;
    trade?: string;
  };
}

/**
 * Validates the sponsored academy enrollment modal inputs.
 */
export function validateAcademyForm(input: {
  name: string;
  email: string;
  trade: string;
}): AcademyValidationResult {
  const errors: AcademyValidationResult['errors'] = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Kérjük, add meg a teljes neved (legalább 2 karakter).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Kérjük, érvényes e-mail-címet (vagy távírda-címet) adj meg.';
  }
  if (input.trade.trim().length < 2) {
    errors.trade = 'Kérjük, válaszd ki vagy írd be a jelenlegi szakmád.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildUserComment(
  id: string,
  author: string,
  role: string,
  text: string
): CommentItem {
  return {
    id,
    author: author.trim() || 'Vendég megfigyelő',
    role: role.trim() || 'Időutazó olvasó',
    text: text.trim(),
    isUserComment: true,
    createdAt: 'Most',
  };
}
