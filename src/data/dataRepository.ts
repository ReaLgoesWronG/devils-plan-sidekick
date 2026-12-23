import { DEVILS_PLAN_S1_THEME } from '../config/theme';
import { EPISODE_BEATS, GAME_EXPLAINERS, PLAYERS } from './seedData';
import type { EpisodeBeat, GameExplainer, Player, ShowTheme } from '../types/models';

export interface DataRepository {
  getTheme(): ShowTheme;
  getPlayers(): Player[];
  getEpisodeBeats(): EpisodeBeat[];
  getGameExplainer(gameId: string): GameExplainer | undefined;
  getAllGameExplainers(): GameExplainer[];
}

/**
 * Automatically splits every match beat (Main, Prize, or Final) into a spoiler-free
 * "In Progress" setup beat (rules accessible, zero outcomes revealed) followed by
 * its "Results" beat when the viewer advances after the match finishes.
 */
function buildSpoilerFreeTimeline(
  rawBeats: EpisodeBeat[],
  explainers: Record<string, GameExplainer>
): EpisodeBeat[] {
  const expanded: EpisodeBeat[] = [];
  let order = 0;

  for (const beat of rawBeats) {
    const game = beat.activeGameId ? explainers[beat.activeGameId] : undefined;

    if (game) {
      expanded.push({
        id: `${beat.id}-play`,
        dayNumber: beat.dayNumber,
        episodeNumber: beat.episodeNumber,
        order: order++,
        chapterTitle: `${game.title} (In Progress)`,
        spoilerSafeTitle: `Day ${beat.dayNumber} • ${game.matchType} (Playing)`,
        approxTimecode: beat.approxTimecode,
        inProgress: true,
        cardCategory: beat.cardCategory,
        activeGameId: beat.activeGameId,
        recapSummary: `${game.title} is underway — ${game.tldr} Tap Next (>) once the match ends to reveal Piece changes and results.`,
        events: [],
      });

      expanded.push({
        ...beat,
        order: order++,
        chapterTitle: beat.chapterTitle.includes(':')
          ? `${beat.chapterTitle} — Results`
          : `${beat.chapterTitle}: Results`,
        spoilerSafeTitle: `${beat.spoilerSafeTitle} (Results)`,
      });
    } else {
      expanded.push({
        ...beat,
        order: order++,
      });
    }
  }

  return expanded;
}

const SPOILER_FREE_BEATS = buildSpoilerFreeTimeline(EPISODE_BEATS, GAME_EXPLAINERS);

class LocalSeedDataRepository implements DataRepository {
  getTheme(): ShowTheme {
    return DEVILS_PLAN_S1_THEME;
  }

  getPlayers(): Player[] {
    return PLAYERS;
  }

  getEpisodeBeats(): EpisodeBeat[] {
    return SPOILER_FREE_BEATS;
  }

  getGameExplainer(gameId: string): GameExplainer | undefined {
    return GAME_EXPLAINERS[gameId];
  }

  getAllGameExplainers(): GameExplainer[] {
    return Object.values(GAME_EXPLAINERS);
  }
}

export const dataRepository: DataRepository = new LocalSeedDataRepository();
