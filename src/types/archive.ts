export type EraMode = '1905' | '2026' | '2147' | 'parallel';
export type ContentFilter = 'all' | 'post' | 'poll' | 'pinned';
export type ReactionKey = 'like' | 'love' | 'laugh' | 'angry' | 'sad';

export interface CommentItem {
  id: string;
  author: string;
  role?: string;
  text: string;
  isAdminAction?: boolean;
  isAuthorReply?: boolean;
  isUserComment?: boolean;
  createdAt?: string;
}

export interface PostContentVariant {
  author: string;
  role?: string;
  dateLabel: string;
  location?: string;
  headline?: string;
  paragraphs: string[];
  numberedList?: string[];
  closingLine?: string;
  comments: CommentItem[];
  commentsLockedReason?: string;
  shares?: number;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface ArchivePost {
  id: string;
  year: number;
  category: 'post' | 'pinned';
  accessionCode: string;
  isPinned?: boolean;
  isAnonymous?: boolean;
  reactions: Partial<Record<ReactionKey, number>>;
  commentCountBase: number;
  mirrorHeadline: string;
  mirrorNote: string;
  era1905: PostContentVariant;
  era2026: PostContentVariant;
}

export interface PollOption {
  id: string;
  label1905: string;
  label2026: string;
  baseVotes: number;
}

export interface ArchivePoll {
  id: string;
  accessionCode: string;
  author1905: string;
  date1905: string;
  question1905: string;
  closingNote1905: string;
  author2026: string;
  date2026: string;
  question2026: string;
  closingNote2026: string;
  options: PollOption[];
  mirrorHeadline: string;
  mirrorNote: string;
}

export interface SponsoredAd {
  id: string;
  title1905: string;
  subtitle1905: string;
  bullets1905: string[];
  org1905: string;
  tagline1905: string;
  title2026: string;
  subtitle2026: string;
  bullets2026: string[];
  org2026: string;
  tagline2026: string;
  image: string;
  imageAlt: string;
}

export interface ParallelRow {
  id: string;
  left1905: string;
  right2026: string;
  linkedPostId?: string;
  twentyYearsLater: string;
  openQuestion2026: string;
}

export interface HorizonMilestone {
  offsetYears: number;
  year1905: number;
  title1905: string;
  detail1905: string;
  year2026: number;
  title2026: string;
  detail2026: string;
  capabilityRatio: number;
}

export interface UserArchiveState {
  userReactions: Record<string, ReactionKey[]>;
  pollVoteOptionId: string | null;
  userComments: Record<string, CommentItem[]>;
  readPostIds: string[];
  academyEnrollment: {
    name: string;
    email: string;
    trade: string;
    era: '1905' | '2026';
    enrolledAt: string;
  } | null;
}
