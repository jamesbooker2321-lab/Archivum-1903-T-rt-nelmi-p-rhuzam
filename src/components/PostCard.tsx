import { useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  Lock,
  MessageSquare,
  Pin,
  Send,
  Share2,
  ShieldAlert,
  UserX,
} from 'lucide-react';
import type { ArchivePost, CommentItem, ReactionKey } from '../types/archive';
import {
  checkAdminModerationRule,
  formatHungarianCount,
} from '../utils/archiveLogic';

interface PostCardProps {
  post: ArchivePost;
  era: '1905' | '2026';
  activeReactions: ReactionKey[];
  userComments: CommentItem[];
  isHighlighted?: boolean;
  isRead: boolean;
  onToggleReaction: (postId: string, reaction: ReactionKey) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onDeleteUserComment: (postId: string, commentId: string) => void;
  onMarkRead: (postId: string) => void;
}

const REACTION_META: Record<
  ReactionKey,
  { emoji: string; label: string }
> = {
  like: { emoji: '👍', label: 'Tetszik' },
  love: { emoji: '❤️', label: 'Szív' },
  laugh: { emoji: '😂', label: 'Nevető' },
  angry: { emoji: '😡', label: 'Dühítő' },
  sad: { emoji: '😢', label: 'Szomorú' },
};

function getInitials(name: string, isAnonymous?: boolean): string {
  if (isAnonymous) return '?';
  const cleaned = name.replace(/^(Gróf|Dr\.)\s+/i, '');
  const parts = cleaned.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function PostCard({
  post,
  era,
  activeReactions,
  userComments,
  isHighlighted = false,
  isRead,
  onToggleReaction,
  onAddComment,
  onDeleteUserComment,
  onMarkRead,
}: PostCardProps) {
  const variant = era === '2026' ? post.era2026 : post.era1905;
  const is2026 = era === '2026';

  const [showMirror, setShowMirror] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [draftAuthor, setDraftAuthor] = useState('');
  const [draftText, setDraftText] = useState('');
  const [moderationNotice, setModerationNotice] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const reactionKeys = Object.keys(post.reactions) as ReactionKey[];
  const allComments = [...variant.comments, ...userComments];
  const displayCommentCount =
    post.commentCountBase > 0
      ? post.commentCountBase + userComments.length
      : allComments.length;

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftText.trim();
    if (!trimmed) {
      setValidationError('Írj be egy rövid hozzászólást beküldés előtt.');
      return;
    }
    setValidationError(null);

    const verdict = checkAdminModerationRule(trimmed, era);
    if (verdict.flagged && verdict.adminMessage) {
      setModerationNotice(verdict.adminMessage);
      return;
    }

    setModerationNotice(null);
    onAddComment(post.id, draftAuthor, trimmed);
    onMarkRead(post.id);
    setDraftText('');
  };

  return (
    <article
      id={post.id}
      tabIndex={-1}
      onMouseEnter={() => {
        if (!isRead) onMarkRead(post.id);
      }}
      className={`scroll-mt-20 border p-5 sm:p-7 era-transition ${
        isHighlighted
          ? is2026
            ? 'border-[#1e3a8a] bg-blue-50/30'
            : 'border-[#78350f] bg-[#f5efe2]'
          : is2026
            ? 'border-stone-200 bg-white'
            : 'border-[#d6cebe] bg-[#fbf9f5]'
      }`}
    >
      {/* Top quiet archival header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border font-display text-sm font-semibold ${
              is2026
                ? 'border-stone-300 bg-stone-100 text-stone-800'
                : 'border-[#cbbca5] bg-[#efe9dc] text-[#292524]'
            }`}
          >
            {getInitials(variant.author, post.isAnonymous)}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h2 className="font-display text-lg font-semibold leading-snug text-stone-900">
                {variant.author}
              </h2>
              {variant.role && (
                <span className="text-xs text-stone-600">— {variant.role}</span>
              )}
            </div>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono-meta text-xs text-stone-500">
              <span>{variant.dateLabel}</span>
              {variant.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{variant.location}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {is2026
                  ? post.accessionCode.replace(/19\d\d/, '2026')
                  : post.accessionCode}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {post.isPinned && (
            <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-wider text-stone-600">
              <Pin className="h-3 w-3" aria-hidden="true" />
              <span>Kiemelt</span>
            </span>
          )}
        </div>
      </div>

      {/* Body prose */}
      <div className="mt-5 max-w-[68ch] space-y-3 text-[15.5px] leading-[1.68] text-stone-800">
        {variant.headline && (
          <h3 className="font-display text-xl sm:text-2xl font-semibold leading-tight text-stone-900">
            {variant.headline}
          </h3>
        )}

        {variant.paragraphs.map((p, idx) => (
          <p
            key={idx}
            className={
              p === p.toUpperCase() && p.length > 10
                ? 'font-semibold tracking-[0.02em] text-stone-900'
                : undefined
            }
          >
            {p}
          </p>
        ))}

        {variant.numberedList && variant.numberedList.length > 0 && (
          <ol className="mt-4 divide-y divide-stone-200/90 border-y border-stone-200/90">
            {variant.numberedList.map((item, idx) => (
              <li
                key={idx}
                className="flex items-baseline gap-4 py-2.5 text-[15px] leading-snug text-stone-800"
              >
                <span className="font-mono-meta w-6 shrink-0 text-right text-xs text-stone-500">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        )}

        {variant.closingLine && (
          <p className="pt-1 italic text-stone-700">{variant.closingLine}</p>
        )}
      </div>

      {/* Optional archival photograph */}
      {variant.image && (
        <figure className="mt-5 overflow-hidden border border-stone-300/80 bg-stone-100">
          {!imageError ? (
            <img
              src={variant.image}
              alt={variant.imageAlt ?? variant.author}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="aspect-[4/3] max-h-[420px] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] max-h-[300px] w-full items-center justify-center bg-[#ede7da] px-6 text-center text-sm text-stone-600">
              {variant.imageAlt ?? 'Archív felvétel'}
            </div>
          )}
          {variant.imageCaption && (
            <figcaption className="border-t border-stone-200 bg-stone-50/70 px-4 py-2 text-xs italic text-stone-600">
              {variant.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Interactive 120-year mirror disclosure */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => {
            setShowMirror((prev) => !prev);
            onMarkRead(post.id);
          }}
          aria-expanded={showMirror}
          className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-colors hover:underline underline-offset-4 ${
            is2026 ? 'text-[#1e3a8a]' : 'text-[#78350f]'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {showMirror
              ? era === '1905'
                ? '2026-os tükörkép elrejtése'
                : '1905-ös eredeti elrejtése'
              : era === '1905'
                ? 'Mutasd a 2026-os tükörképet'
                : 'Mutasd az 1905-ös eredetit'}
          </span>
        </button>

        {showMirror && (
          <div
            className={`mt-3 border p-4 text-sm leading-relaxed ${
              is2026
                ? 'border-stone-200 bg-[#fbf9f5] text-stone-700'
                : 'border-stone-200 bg-white text-stone-700'
            }`}
          >
            <p className="font-mono-meta text-[11px] uppercase tracking-wider text-stone-500">
              {era === '1905'
                ? 'Több mint 120 évvel később · 2026'
                : 'Több mint 120 évvel korábban · 1905'}
            </p>
            <p className="font-display mt-1 text-base font-semibold text-stone-900">
              {era === '1905' ? post.mirrorHeadline : post.era1905.paragraphs[0] ?? post.era1905.headline}
            </p>
            <p className="mt-1.5 text-[13.5px] text-stone-600">{post.mirrorNote}</p>
          </div>
        )}
      </div>

      {/* Reactions & stats bar */}
      <div
        className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-y py-2.5 ${
          is2026 ? 'border-stone-200' : 'border-[#dfd8c9]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {reactionKeys.map((key) => {
            const meta = REACTION_META[key];
            const isActive = activeReactions.includes(key);
            const count = (post.reactions[key] ?? 0) + (isActive ? 1 : 0);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                aria-label={`${meta.label} reakció (${formatHungarianCount(count)})`}
                onClick={() => {
                  onToggleReaction(post.id, key);
                  onMarkRead(post.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs cursor-pointer transition-colors ${
                  isActive
                    ? is2026
                      ? 'border-[#1e3a8a] bg-blue-50 text-[#1e3a8a] font-medium'
                      : 'border-[#78350f] bg-[#f0e6d2] text-[#78350f] font-medium'
                    : 'border-transparent bg-transparent text-stone-700 hover:bg-stone-200/50'
                }`}
              >
                <span aria-hidden="true">{meta.emoji}</span>
                <span className="font-mono-meta">{formatHungarianCount(count, true)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-stone-500">
          {variant.shares && (
            <span className="inline-flex items-center gap-1 font-mono-meta">
              <Share2 className="h-3 w-3" aria-hidden="true" />
              {formatHungarianCount(variant.shares, true)} megosztás
            </span>
          )}
          <button
            type="button"
            onClick={() => setCommentsOpen((prev) => !prev)}
            aria-expanded={commentsOpen}
            className="inline-flex items-center gap-1.5 font-mono-meta text-stone-600 hover:text-stone-900 cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{displayCommentCount} hozzászólás</span>
            {commentsOpen ? (
              <ChevronUp className="h-3 w-3" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Comments section */}
      {commentsOpen && (
        <div className="mt-4 space-y-3">
          {allComments.length > 0 && (
            <ul className="divide-y divide-stone-200/75">
              {allComments.map((comment) => (
                <li
                  key={comment.id}
                  className={`py-2.5 text-sm leading-relaxed ${
                    comment.isAdminAction
                      ? 'my-1 border border-stone-300/80 bg-stone-100/90 px-3.5 py-2.5 text-stone-700'
                      : ''
                  }`}
                >
                  {comment.isAdminAction ? (
                    <div className="flex items-center gap-2 text-xs font-mono-meta">
                      <UserX className="h-3.5 w-3.5 shrink-0 text-stone-600" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-stone-900">
                          {comment.author}:
                        </strong>{' '}
                        {comment.text}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-semibold text-stone-900">
                            {comment.author}
                          </span>
                          {comment.role && (
                            <span className="text-xs text-stone-500">
                              {comment.role}
                            </span>
                          )}
                          {comment.createdAt && (
                            <span className="font-mono-meta text-[11px] text-stone-400">
                              · {comment.createdAt}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[14.5px] text-stone-700">
                          {comment.text}
                        </p>
                      </div>
                      {comment.isUserComment && (
                        <button
                          type="button"
                          onClick={() => onDeleteUserComment(post.id, comment.id)}
                          aria-label={`Saját hozzászólás törlése (${comment.text.slice(0, 20)})`}
                          className="text-xs text-stone-400 hover:text-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Törlés
                        </button>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Locked comment notice OR live comment composer */}
          {variant.commentsLockedReason ? (
            <div className="mt-2 flex items-start gap-2.5 border border-stone-300/90 bg-stone-100/80 px-4 py-3 text-xs leading-relaxed text-stone-700">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-600" aria-hidden="true" />
              <span>{variant.commentsLockedReason}</span>
            </div>
          ) : (
            <form onSubmit={handleCommentSubmit} className="mt-3 space-y-2 pt-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <label htmlFor={`author-${post.id}`} className="sr-only">
                    Neved (opcionális)
                  </label>
                  <input
                    id={`author-${post.id}`}
                    type="text"
                    value={draftAuthor}
                    onChange={(e) => setDraftAuthor(e.target.value)}
                    placeholder="Neved (opcionális)"
                    className={`w-full rounded-sm border px-3 py-2 text-xs placeholder:text-stone-400 ${
                      is2026
                        ? 'border-stone-200 bg-stone-50 text-stone-900'
                        : 'border-[#d6cebe] bg-[#f7f3eb] text-stone-900'
                    }`}
                  />
                </div>
                <div className="flex min-w-0 gap-2 sm:col-span-8">
                  <label htmlFor={`comment-${post.id}`} className="sr-only">
                    Hozzászólás írása ehhez a bejegyzéshez
                  </label>
                  <input
                    id={`comment-${post.id}`}
                    type="text"
                    value={draftText}
                    onChange={(e) => {
                      setDraftText(e.target.value);
                      if (validationError) setValidationError(null);
                      if (moderationNotice) setModerationNotice(null);
                    }}
                    placeholder="Írj hozzászólást a csoporthoz…"
                    className={`w-full rounded-sm border px-3 py-2 text-xs placeholder:text-stone-400 ${
                      is2026
                        ? 'border-stone-200 bg-stone-50 text-stone-900'
                        : 'border-[#d6cebe] bg-[#f7f3eb] text-stone-900'
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label={`Hozzászólás küldése: ${variant.author}`}
                    className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      is2026
                        ? 'bg-[#1e3a8a] text-white hover:bg-[#172f70]'
                        : 'bg-[#1c1917] text-[#fbf9f5] hover:bg-[#3a332e]'
                    }`}
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Küldés</span>
                  </button>
                </div>
              </div>

              {validationError && (
                <p role="alert" className="text-xs text-red-800">
                  {validationError}
                </p>
              )}

              {moderationNotice && (
                <div
                  role="alert"
                  className="flex items-start gap-2 border border-amber-300 bg-amber-50/90 px-3.5 py-2.5 text-xs text-amber-950"
                >
                  <ShieldAlert
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-800"
                    aria-hidden="true"
                  />
                  <span>{moderationNotice}</span>
                </div>
              )}
            </form>
          )}
        </div>
      )}
    </article>
  );
}
