import { X } from 'lucide-react';
import type { DerivedPlayerState, ShowTheme } from '../../types/models';
import { PieceDiamondIcon, PrisonBarsIcon } from '../icons/CustomIcons';
import { PlayerAvatar } from '../PlayerAvatar';
import { BottomSheet } from './BottomSheet';

interface PlayerDetailSheetProps {
  playerState: DerivedPlayerState | null;
  theme: ShowTheme;
  onClose: () => void;
}

export function PlayerDetailSheet({ playerState, theme, onClose }: PlayerDetailSheetProps) {
  return (
    <BottomSheet
      isOpen={Boolean(playerState)}
      labelledBy="player-detail-title"
      onClose={onClose}
    >
      {playerState && (
        <>
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 pt-1 pb-3.5">
            <div className="flex items-center gap-3.5 min-w-0">
              <PlayerAvatar
                player={playerState.player}
                size="md"
                isEliminated={playerState.isEliminated}
              />
              <div className="min-w-0">
                <p className="font-serif-display text-sm text-white/75">
                  ({playerState.player.phoneticGuide})
                </p>
                <h2
                  id="player-detail-title"
                  className="flex flex-wrap items-baseline gap-x-1.5 text-xl leading-tight"
                >
                  {playerState.player.nameFormat === 'korean' && playerState.player.surname && (
                    <span
                      className="font-medium"
                      style={{
                        color: playerState.isEliminated
                          ? theme.colors.statusEliminatedMuted
                          : theme.colors.accentGold,
                      }}
                    >
                      {playerState.player.surname}
                    </span>
                  )}
                  <span
                    className="font-bold"
                    style={{
                      color: playerState.isEliminated
                        ? theme.colors.statusEliminated
                        : '#edeae4',
                    }}
                  >
                    {playerState.player.givenName}
                  </span>
                  {playerState.player.nameFormat === 'western' && playerState.player.surname && (
                    <span
                      className="text-base font-medium"
                      style={{
                        color: playerState.isEliminated
                          ? theme.colors.statusEliminatedMuted
                          : theme.colors.accentGold,
                      }}
                    >
                      {playerState.player.surname}
                    </span>
                  )}
                </h2>
                <p className="mt-1 text-[13.5px] leading-snug text-white/80">{playerState.player.roleTagline}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close player details"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 px-4 pt-3">
            <div className="flex items-center justify-between rounded-xl bg-white/[0.05] px-3.5 py-2.5">
              <span className="text-xs text-white/65">Current {theme.scoreUnitName}s</span>
              <span className="inline-flex items-center gap-1.5">
                <PieceDiamondIcon className="h-4 w-4" muted={playerState.isEliminated} />
                <span className="font-num text-lg font-semibold text-[#edeae4]">
                  {playerState.isEliminated ? 0 : playerState.pieces}
                </span>
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/[0.05] px-3.5 py-2.5">
              <span className="text-xs text-white/65">Status</span>
              {playerState.isEliminated ? (
                <span
                  className="text-xs font-semibold"
                  style={{ color: theme.colors.statusEliminated }}
                >
                  Eliminated
                </span>
              ) : playerState.inPrison ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#edeae4]">
                  <PrisonBarsIcon className="h-3.5 w-3.5" />
                  In Prison
                </span>
              ) : (
                <span
                  className="text-xs font-semibold"
                  style={{ color: theme.colors.statusGain }}
                >
                  In Play
                </span>
              )}
            </div>
          </div>

          <div className="overflow-y-auto px-4 py-4 pb-8">
            <p className="mb-2.5 text-xs font-semibold text-white/60">
              Timeline up to current beat
            </p>

            {playerState.history.length === 0 ? (
              <p className="rounded-xl bg-white/[0.03] px-4 py-4 text-center text-sm text-white/65">
                Started with {playerState.player.startingPieces} {theme.scoreUnitName}. No changes recorded yet.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5">
                {playerState.history.map((item, idx) => (
                  <div
                    key={`${item.beatId}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-white/60">
                        Day {item.dayNumber} • {item.chapterTitle}
                      </p>
                      <p className="mt-0.5 text-[14px] leading-snug text-[#edeae4]/95">{item.summary}</p>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1">
                      <PieceDiamondIcon className="h-3.5 w-3.5" muted={item.resultingPieces === 0} />
                      <span className="font-num text-sm font-semibold text-[#edeae4]">
                        {item.resultingPieces}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </BottomSheet>
  );
}
