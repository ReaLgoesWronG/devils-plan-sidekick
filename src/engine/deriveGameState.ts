import type {
  DerivedGameState,
  DerivedPlayerState,
  EpisodeBeat,
  Player,
} from '../types/models';

export function deriveGameState(
  players: Player[],
  beats: EpisodeBeat[],
  rawBeatIndex: number
): DerivedGameState {
  const clampedIndex = Math.max(0, Math.min(rawBeatIndex, beats.length - 1));

  const stateById: Record<string, DerivedPlayerState> = {};
  for (const player of players) {
    stateById[player.id] = {
      player,
      pieces: player.startingPieces,
      lastBeatPieceDelta: 0,
      isEliminated: false,
      inPrison: false,
      history: [],
    };
  }

  let grandPrizePot = 0;
  let lastBeatPrizeDelta = 0;
  let lastDayNumber = beats[0]?.dayNumber ?? 1;
  const snapshotsByBeatId: Record<
    string,
    Record<string, { pieces: number; isEliminated: boolean }>
  > = {};

  for (let i = 0; i <= clampedIndex; i++) {
    const beat = beats[i];
    const isCurrentBeat = i === clampedIndex;

    // Prison status clears at the start of each new day
    if (beat.dayNumber !== lastDayNumber) {
      for (const id of Object.keys(stateById)) {
        stateById[id].inPrison = false;
      }
      lastDayNumber = beat.dayNumber;
    }

    for (const event of beat.events) {
      if (event.type === 'piece_delta' && event.playerIds && typeof event.pieceDelta === 'number') {
        for (const playerId of event.playerIds) {
          const entry = stateById[playerId];
          if (!entry) continue;
          entry.pieces = Math.max(0, entry.pieces + event.pieceDelta);
          if (isCurrentBeat) entry.lastBeatPieceDelta += event.pieceDelta;
          entry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            pieceDelta: event.pieceDelta,
            summary:
              event.pieceDelta >= 0
                ? `Gained ${event.pieceDelta} Piece${event.pieceDelta === 1 ? '' : 's'} (${event.label})`
                : `Lost ${Math.abs(event.pieceDelta)} Piece${Math.abs(event.pieceDelta) === 1 ? '' : 's'} (${event.label})`,
            resultingPieces: entry.pieces,
          });
        }
      } else if (event.type === 'spend' && event.playerIds && typeof event.pieceDelta === 'number') {
        const spendCost = Math.abs(event.pieceDelta);
        for (const playerId of event.playerIds) {
          const entry = stateById[playerId];
          if (!entry) continue;
          entry.pieces = Math.max(0, entry.pieces - spendCost);
          if (isCurrentBeat) entry.lastBeatPieceDelta -= spendCost;
          entry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            pieceDelta: -spendCost,
            summary: `Spent ${spendCost} Piece${spendCost === 1 ? '' : 's'} ${event.detail || 'for an advantage'}`,
            resultingPieces: entry.pieces,
          });
        }
      } else if (
        event.type === 'trade' &&
        event.fromPlayerId &&
        event.toPlayerId &&
        typeof event.pieceDelta === 'number'
      ) {
        const amount = Math.abs(event.pieceDelta);
        const fromEntry = stateById[event.fromPlayerId];
        const toEntry = stateById[event.toPlayerId];
        if (fromEntry && toEntry) {
          fromEntry.pieces = Math.max(0, fromEntry.pieces - amount);
          toEntry.pieces += amount;
          if (isCurrentBeat) {
            fromEntry.lastBeatPieceDelta -= amount;
            toEntry.lastBeatPieceDelta += amount;
          }
          fromEntry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            pieceDelta: -amount,
            summary: `Transferred ${amount} Piece${amount === 1 ? '' : 's'} to ${toEntry.player.shortName}`,
            resultingPieces: fromEntry.pieces,
          });
          toEntry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            pieceDelta: amount,
            summary: `Received ${amount} Piece${amount === 1 ? '' : 's'} from ${fromEntry.player.shortName}`,
            resultingPieces: toEntry.pieces,
          });
        }
      } else if (event.type === 'prison' && event.playerIds) {
        for (const playerId of event.playerIds) {
          const entry = stateById[playerId];
          if (!entry) continue;
          entry.inPrison = true;
          entry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            summary: event.detail || 'Sent to Prison',
            resultingPieces: entry.pieces,
          });
        }
      } else if (event.type === 'elimination' && event.playerIds) {
        for (const playerId of event.playerIds) {
          const entry = stateById[playerId];
          if (!entry) continue;
          entry.isEliminated = true;
          entry.eliminatedAtBeatId = beat.id;
          entry.pieces = 0;
          entry.inPrison = false;
          entry.history.push({
            beatId: beat.id,
            dayNumber: beat.dayNumber,
            episodeNumber: beat.episodeNumber,
            chapterTitle: beat.chapterTitle,
            eventType: event.type,
            summary: event.detail || 'Eliminated from the competition',
            resultingPieces: 0,
          });
        }
      } else if (event.type === 'prize_match' && typeof event.prizePotDelta === 'number') {
        grandPrizePot += event.prizePotDelta;
        if (isCurrentBeat) lastBeatPrizeDelta += event.prizePotDelta;
      } else if (event.type === 'snapshot') {
        const snap: Record<string, { pieces: number; isEliminated: boolean }> = {};
        for (const p of players) {
          snap[p.id] = {
            pieces: stateById[p.id].pieces,
            isEliminated: stateById[p.id].isEliminated,
          };
        }
        snapshotsByBeatId[beat.id] = snap;
      }
    }
  }

  const orderedPlayers = players.map((p) => stateById[p.id]);
  const remainingPlayerCount = orderedPlayers.filter((p) => !p.isEliminated).length;

  return {
    selectedBeatIndex: clampedIndex,
    currentBeat: beats[clampedIndex],
    players: orderedPlayers,
    playersById: stateById,
    remainingPlayerCount,
    grandPrizePot,
    lastBeatPrizeDelta,
    snapshotsByBeatId,
  };
}
