import { GAME_ENDINGS, GAME_SCENES, INITIAL_GAME_STATS } from '../data/gameData';
import type {
  GameChoice,
  GameEnding,
  GameHistoryEntry,
  GameState,
  GameStats,
} from '../types/game';

export function clampStats(stats: GameStats): GameStats {
  return {
    money: Math.max(0, Math.min(500, Math.round(stats.money))),
    guildReputation: Math.max(0, Math.min(100, Math.round(stats.guildReputation))),
    adaptability: Math.max(0, Math.min(100, Math.round(stats.adaptability))),
  };
}

export function createInitialGameState(): GameState {
  return {
    currentSceneIndex: 0,
    stats: { ...INITIAL_GAME_STATS },
    history: [],
    flags: [],
    lastOutcome: null,
    completedEndingId: null,
  };
}

export function determineEnding(state: Pick<GameState, 'stats' | 'flags' | 'history'>): GameEnding {
  const { adaptability, guildReputation, money } = state.stats;
  const hasHybrid =
    state.flags.includes('hybrid_pioneer') || state.flags.includes('founded_workshop');
  const adaptChoices = state.history.filter((h) => h.stance === 'adapt').length;
  const resistChoices = state.history.filter((h) => h.stance === 'resist').length;

  if (adaptability >= 75 && money >= 120 && adaptChoices >= 2) {
    return GAME_ENDINGS['ending-fleet'];
  }

  if (hasHybrid || (adaptability >= 45 && guildReputation >= 45)) {
    return GAME_ENDINGS['ending-hybrid'];
  }

  if (guildReputation >= 70 && (state.flags.includes('luxury_carriage') || resistChoices >= 3)) {
    return GAME_ENDINGS['ending-legend'];
  }

  return GAME_ENDINGS['ending-tavern'];
}

export function applyGameChoice(state: GameState, choiceId: string): GameState {
  if (state.completedEndingId) return state;

  const scene = GAME_SCENES[state.currentSceneIndex];
  if (!scene) return state;

  const choice: GameChoice | undefined = scene.choices.find((c) => c.id === choiceId);
  if (!choice) return state;

  const nextStats = clampStats({
    money: state.stats.money + (choice.delta.money ?? 0),
    guildReputation: state.stats.guildReputation + (choice.delta.guildReputation ?? 0),
    adaptability: state.stats.adaptability + (choice.delta.adaptability ?? 0),
  });

  const entry: GameHistoryEntry = {
    sceneId: scene.id,
    turnNumber: scene.turnNumber,
    year: scene.year,
    sceneTitle: scene.title,
    choiceId: choice.id,
    choiceLabel: choice.label,
    stance: choice.stance,
    consequence: choice.consequence,
    journalNote: choice.journalNote,
    delta: choice.delta,
  };

  const nextHistory = [...state.history, entry];
  const nextFlags =
    choice.flag && !state.flags.includes(choice.flag)
      ? [...state.flags, choice.flag]
      : state.flags;

  const isLastScene = state.currentSceneIndex >= GAME_SCENES.length - 1;
  if (isLastScene) {
    const ending = determineEnding({
      stats: nextStats,
      flags: nextFlags,
      history: nextHistory,
    });
    return {
      currentSceneIndex: state.currentSceneIndex,
      stats: nextStats,
      history: nextHistory,
      flags: nextFlags,
      lastOutcome: entry,
      completedEndingId: ending.id,
    };
  }

  return {
    currentSceneIndex: state.currentSceneIndex + 1,
    stats: nextStats,
    history: nextHistory,
    flags: nextFlags,
    lastOutcome: entry,
    completedEndingId: null,
  };
}

export function formatDeltaLabel(value: number | undefined, unit: string): string | null {
  if (!value) return null;
  const sign = value > 0 ? '+' : '';
  return `${sign}${value} ${unit}`;
}
