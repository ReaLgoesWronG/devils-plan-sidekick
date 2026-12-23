export interface ShowTheme {
  showId: string;
  showTitle: string;
  seasonLabel: string;
  scoreUnitName: string;
  currencySymbol: string;
  colors: {
    bgBase: string;
    bgSurface: string;
    bgSurfaceEliminated: string;
    bgNavBar: string;
    bgPotCard: string;
    accentGold: string;
    accentGoldStrong: string;
    accentPurple: string;
    accentPurpleSurface: string;
    statusEliminated: string;
    statusEliminatedMuted: string;
    statusEliminatedPillBg: string;
    statusGain: string;
    statusLoss: string;
  };
}

export type NameFormat = 'korean' | 'western' | 'alias';

export interface PortraitCrop {
  widthPct: number;
  heightPct: number;
  leftPct: number;
  topPct: number;
}

export interface Player {
  id: string;
  surname: string;
  givenName: string;
  shortName: string;
  nameFormat: NameFormat;
  phoneticGuide: string;
  roleTagline: string;
  avatarUrl: string;
  portraitCrop?: PortraitCrop;
  startingPieces: number;
  faction?: string;
}

export interface GameMechanicChip {
  id: string;
  label: string;
  badgeTone: 'gold' | 'purple' | 'crimson' | 'neutral';
  summary: string;
}

export interface GameExplainer {
  id: string;
  title: string;
  matchType: 'Main Match' | 'Prize Match' | 'Final Match';
  explainerTimecode: string;
  tldr: string;
  stakes: { label: string; tone: 'gold' | 'crimson' | 'purple' }[];
  mechanics: GameMechanicChip[];
  fullRulesSections: {
    heading: string;
    body: string;
  }[];
  isFullRulebook: boolean;
}

export type EventType =
  | 'piece_delta'
  | 'spend'
  | 'trade'
  | 'prison'
  | 'elimination'
  | 'prize_match'
  | 'snapshot';

export interface BeatEvent {
  id: string;
  type: EventType;
  playerIds?: string[];
  fromPlayerId?: string;
  toPlayerId?: string;
  pieceDelta?: number;
  prizePotDelta?: number;
  label: string;
  detail?: string;
  sectionHeading?: string;
}

export interface EpisodeBeat {
  id: string;
  dayNumber: number;
  episodeNumber: number;
  order: number;
  chapterTitle: string;
  spoilerSafeTitle: string;
  approxTimecode?: string;
  inProgress?: boolean;
  cardCategory: 'match' | 'trade' | 'prison' | 'prize' | 'snapshot';
  recapSummary: string;
  activeGameId?: string;
  events: BeatEvent[];
}

export interface PlayerHistoryEntry {
  beatId: string;
  dayNumber: number;
  episodeNumber: number;
  chapterTitle: string;
  eventType: EventType;
  pieceDelta?: number;
  summary: string;
  resultingPieces: number;
}

export interface DerivedPlayerState {
  player: Player;
  pieces: number;
  lastBeatPieceDelta: number;
  isEliminated: boolean;
  eliminatedAtBeatId?: string;
  inPrison: boolean;
  history: PlayerHistoryEntry[];
}

export interface DerivedGameState {
  selectedBeatIndex: number;
  currentBeat: EpisodeBeat;
  players: DerivedPlayerState[];
  playersById: Record<string, DerivedPlayerState>;
  remainingPlayerCount: number;
  grandPrizePot: number;
  lastBeatPrizeDelta: number;
  snapshotsByBeatId: Record<string, Record<string, { pieces: number; isEliminated: boolean }>>;
}

export type ActiveTab = 'players' | 'pieces' | 'log';
export type RulesDepthMode = 'quick' | 'full';
