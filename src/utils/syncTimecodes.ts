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
  url.searchParams.delete('room');
  url.searchParams.set('beat', String(beatIndex));
  url.searchParams.delete('ep');
  url.searchParams.delete('t');
  return url.toString();
}

export function buildRoomShareUrl(roomCode: string, beatIndex: number): string {
  const url = new URL(window.location.href);
  url.searchParams.set('room', roomCode.toUpperCase());
  url.searchParams.set('beat', String(beatIndex));
  url.searchParams.delete('ep');
  url.searchParams.delete('t');
  return url.toString();
}

export function parseSyncUrlParams(
  totalBeats: number
): { beatIndex?: number; roomCode?: string } | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawBeat = params.get('beat');
    const rawRoom = params.get('room');

    const result: { beatIndex?: number; roomCode?: string } = {};

    if (rawBeat !== null && !Number.isNaN(Number(rawBeat))) {
      result.beatIndex = Math.max(0, Math.min(totalBeats - 1, Math.floor(Number(rawBeat))));
    }

    if (rawRoom) {
      const normalized = rawRoom.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      if (normalized.length >= 3) {
        result.roomCode = normalized;
      }
    }

    return result.beatIndex !== undefined || result.roomCode !== undefined ? result : null;
  } catch {
    return null;
  }
}
