import type { EpisodeBeat } from '../types/models';

export function getUniqueEpisodes(beats: EpisodeBeat[]): number[] {
  const set = new Set<number>();
  for (const beat of beats) {
    set.add(beat.episodeNumber);
  }
  return Array.from(set).sort((a, b) => a - b);
}

export function buildSyncShareUrl(beatIndex: number): string {
  const url = new URL(window.location.href);
  url.searchParams.set('beat', String(beatIndex));
  url.searchParams.delete('ep');
  url.searchParams.delete('t');
  return url.toString();
}

export function parseSyncUrlParams(totalBeats: number): { beatIndex?: number } | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawBeat = params.get('beat');
    if (rawBeat === null || Number.isNaN(Number(rawBeat))) return null;
    return {
      beatIndex: Math.max(0, Math.min(totalBeats - 1, Math.floor(Number(rawBeat)))),
    };
  } catch {
    return null;
  }
}
