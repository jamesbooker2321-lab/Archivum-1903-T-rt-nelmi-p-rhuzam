import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatHungarianCount,
  computePollPercentages,
  toggleReactionState,
  checkAdminModerationRule,
  filterArchivePosts,
  computeReadProgress,
  validateAcademyForm,
} from './archiveLogic';
import type { ArchivePost, PollOption } from '../types/archive';

test('formatHungarianCount formats thousands with space and compact E notation', () => {
  assert.equal(formatHungarianCount(342), '342');
  assert.equal(formatHungarianCount(14872), '14 872');
  assert.equal(formatHungarianCount(1200, true), '1,2 E');
  assert.equal(formatHungarianCount(3000, true), '3 E');
  assert.equal(formatHungarianCount(8742), '8 742');
  assert.equal(formatHungarianCount(-5), '0');
});

test('computePollPercentages sums cleanly to 100 and reflects user vote', () => {
  const options: PollOption[] = [
    { id: 'a', label1905: 'A', label2026: 'A', baseVotes: 6644 },
    { id: 'b', label1905: 'B', label2026: 'B', baseVotes: 1224 },
    { id: 'c', label1905: 'C', label2026: 'C', baseVotes: 612 },
    { id: 'd', label1905: 'D', label2026: 'D', baseVotes: 262 },
  ];

  const base = computePollPercentages(options, null);
  assert.equal(base.totalVotes, 8742);
  assert.equal(
    base.results.reduce((s, r) => s + r.percentage, 0),
    100
  );
  assert.equal(base.results[0].percentage, 76);
  assert.equal(base.results[3].percentage, 3);

  const voted = computePollPercentages(options, 'd');
  assert.equal(voted.totalVotes, 8743);
  assert.equal(voted.results[3].votes, 263);
  assert.equal(voted.results[3].isUserVote, true);
  assert.equal(
    voted.results.reduce((s, r) => s + r.percentage, 0),
    100
  );
});

test('toggleReactionState adds and removes reactions cleanly without mutating previous state', () => {
  const initial = {};
  const added = toggleReactionState(initial, 'post-1', 'like');
  assert.deepEqual(added, { 'post-1': ['like'] });
  assert.deepEqual(initial, {});

  const addedSecond = toggleReactionState(added, 'post-1', 'laugh');
  assert.deepEqual(addedSecond, { 'post-1': ['like', 'laugh'] });

  const removed = toggleReactionState(addedSecond, 'post-1', 'like');
  assert.deepEqual(removed, { 'post-1': ['laugh'] });
});

test('checkAdminModerationRule flags forbidden 1905 and 2026 phrases', () => {
  const flagged1905 = checkAdminModerationRule('Szerintem tanulj meg automobilozni!', '1905');
  assert.equal(flagged1905.flagged, true);
  assert.equal(flagged1905.ruleNumber, 4);

  const flaggedGas = checkAdminModerationRule('Olcsó benzin eladó a rakparton', '1905');
  assert.equal(flaggedGas.flagged, true);
  assert.equal(flaggedGas.ruleNumber, 3);

  const ok1905 = checkAdminModerationRule('Szép napsütéses idő van ma a rakparton.', '1905');
  assert.equal(ok1905.flagged, false);

  const flagged2026 = checkAdminModerationRule('Csak tanulj meg promptolni és kész!', '2026');
  assert.equal(flagged2026.flagged, true);
  assert.equal(flagged2026.ruleNumber, 4);
});

test('filterArchivePosts supports pinned filter and Hungarian case-insensitive search', () => {
  const samplePosts: ArchivePost[] = [
    {
      id: 'p1',
      year: 1905,
      category: 'post',
      accessionCode: 'ARCH-01',
      reactions: { angry: 10 },
      commentCountBase: 2,
      mirrorHeadline: 'Hasonló érv',
      mirrorNote: 'Note',
      era1905: {
        author: 'Kovács József',
        role: 'bérkocsis',
        dateLabel: '1905. május 14.',
        paragraphs: ['Elvesztettem a megrendelőmet.'],
        comments: [],
      },
      era2026: {
        author: 'Kovács Ádám',
        role: 'grafikus',
        dateLabel: '2026. május 14.',
        paragraphs: ['Elvesztettem az ügyfelemet.'],
        comments: [],
      },
    },
    {
      id: 'p2',
      year: 1912,
      category: 'pinned',
      accessionCode: 'ARCH-02',
      isPinned: true,
      reactions: { love: 5 },
      commentCountBase: 0,
      mirrorHeadline: 'Csak egy eszköz',
      mirrorNote: 'Note',
      era1905: {
        author: 'Csoportadminisztrátor',
        dateLabel: '1912. november 6.',
        paragraphs: ['Az automobil csak egy eszköz.'],
        comments: [],
      },
      era2026: {
        author: 'Csoportadminisztrátor',
        dateLabel: '2026. november 6.',
        paragraphs: ['Az AI csak egy eszköz.'],
        comments: [],
      },
    },
  ];

  assert.equal(filterArchivePosts(samplePosts, 'pinned', '', '1905').length, 1);
  assert.equal(filterArchivePosts(samplePosts, 'poll', '', '1905').length, 0);
  assert.equal(filterArchivePosts(samplePosts, 'all', 'kovács', '1905')[0].id, 'p1');
  assert.equal(filterArchivePosts(samplePosts, 'all', 'ügyfelemet', '2026')[0].id, 'p1');
  assert.equal(filterArchivePosts(samplePosts, 'all', 'nincsilyen', '1905').length, 0);
});

test('computeReadProgress handles duplicates and clamps at 100', () => {
  assert.equal(computeReadProgress([], 7), 0);
  assert.equal(computeReadProgress(['a', 'a', 'b'], 4), 50);
  assert.equal(computeReadProgress(['a', 'b', 'c', 'd', 'e'], 4), 100);
  assert.equal(computeReadProgress(['a'], 0), 0);
});

test('validateAcademyForm rejects blank/invalid entries and accepts valid ones', () => {
  const invalid = validateAcademyForm({ name: 'A', email: 'hibas', trade: '' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.trade);

  const valid = validateAcademyForm({
    name: 'Kovács József',
    email: 'jozsef@berkocsi.hu',
    trade: 'Bérkocsis',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
