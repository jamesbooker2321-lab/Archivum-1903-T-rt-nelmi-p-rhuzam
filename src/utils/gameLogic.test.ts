import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyGameChoice,
  clampStats,
  createInitialGameState,
  determineEnding,
  formatDeltaLabel,
} from './gameLogic';
import { GAME_ENDINGS, GAME_SCENES } from '../data/gameData';

test('clampStats keeps values within defined bounds', () => {
  assert.deepEqual(
    clampStats({ money: -20, guildReputation: 150, adaptability: 42.6 }),
    { money: 0, guildReputation: 100, adaptability: 43 }
  );
});

test('playing through all 5 turns via adapt choices leads to fleet pioneer ending', () => {
  let state = createInitialGameState();
  for (const scene of GAME_SCENES) {
    const adaptChoice = scene.choices.find((c) => c.stance === 'adapt')!;
    state = applyGameChoice(state, adaptChoice.id);
  }
  assert.ok(state.completedEndingId);
  assert.equal(state.history.length, GAME_SCENES.length);
  assert.equal(state.completedEndingId, 'ending-fleet');
});

test('playing through all 5 turns via resist choices leads to guild legend ending', () => {
  let state = createInitialGameState();
  for (const scene of GAME_SCENES) {
    const resistChoice = scene.choices.find((c) => c.stance === 'resist')!;
    state = applyGameChoice(state, resistChoice.id);
  }
  assert.equal(state.completedEndingId, 'ending-legend');
  assert.ok(state.stats.guildReputation >= 70);
});

test('playing through hybrid choices leads to hybrid bridge-builder ending', () => {
  let state = createInitialGameState();
  for (const scene of GAME_SCENES) {
    const hybridChoice = scene.choices.find((c) => c.stance === 'hybrid')!;
    state = applyGameChoice(state, hybridChoice.id);
  }
  assert.equal(state.completedEndingId, 'ending-hybrid');
  assert.ok(state.flags.includes('founded_workshop'));
});

test('invalid choice id leaves state untouched and completed state ignores extra clicks', () => {
  const initial = createInitialGameState();
  assert.deepEqual(applyGameChoice(initial, 'non-existent'), initial);

  const ending = determineEnding({
    stats: { money: 40, guildReputation: 20, adaptability: 10 },
    flags: [],
    history: [],
  });
  assert.equal(ending.id, GAME_ENDINGS['ending-tavern'].id);

  const done = { ...initial, completedEndingId: 'ending-tavern' };
  assert.deepEqual(applyGameChoice(done, GAME_SCENES[0].choices[0].id), done);
});

test('formatDeltaLabel formats signed stat deltas cleanly', () => {
  assert.equal(formatDeltaLabel(35, 'K'), '+35 K');
  assert.equal(formatDeltaLabel(-15, 'hírnév'), '-15 hírnév');
  assert.equal(formatDeltaLabel(0, 'K'), null);
  assert.equal(formatDeltaLabel(undefined, 'K'), null);
});
