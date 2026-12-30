export interface GameStats {
  /** Pénztárca koronában (0..500) */
  money: number;
  /** Hírnév a fogathajtó céhben (0..100) */
  guildReputation: number;
  /** Alkalmazkodás / új készségek (0..100) */
  adaptability: number;
}

export type ChoiceStance = 'adapt' | 'resist' | 'hybrid';

export interface GameChoice {
  id: string;
  label: string;
  stance: ChoiceStance;
  consequence: string;
  delta: Partial<GameStats>;
  journalNote: string;
  /** Optional custom tag for narrative ending flavoring */
  flag?: string;
}

export interface GameScene {
  id: string;
  turnNumber: number;
  year: number;
  monthLabel: string;
  location: string;
  title: string;
  narrative: string[];
  choices: [GameChoice, GameChoice, GameChoice];
}

export interface GameEnding {
  id: string;
  title: string;
  yearLabel: string;
  summary: string;
  epilogue: string;
  moral: string;
}

export interface GameHistoryEntry {
  sceneId: string;
  turnNumber: number;
  year: number;
  sceneTitle: string;
  choiceId: string;
  choiceLabel: string;
  stance: ChoiceStance;
  consequence: string;
  journalNote: string;
  delta: Partial<GameStats>;
}

export interface GameState {
  currentSceneIndex: number;
  stats: GameStats;
  history: GameHistoryEntry[];
  flags: string[];
  lastOutcome: GameHistoryEntry | null;
  completedEndingId: string | null;
}

export interface PersistedGameProgress {
  unlockedEndingIds: string[];
  bestMoney: number;
  runsCompleted: number;
}
