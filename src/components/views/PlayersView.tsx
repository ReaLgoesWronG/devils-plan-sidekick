import { Crown } from 'lucide-react';
import type { DerivedGameState, DerivedPlayerState, ShowTheme } from '../../types/models';
import { PieceDiamondIcon, PrisonBarsIcon } from '../icons/CustomIcons';
import { PlayerAvatar } from '../PlayerAvatar';

interface PlayersViewProps {
  theme: ShowTheme;
  gameState: DerivedGameState;
  activeOnly: boolean;
  onToggleActiveOnly: () => void;
  onSelectPlayer: (playerState: DerivedPlayerState) => void;
}

export function PlayersView({
  theme,
  gameState,
  activeOnly,
  onToggleActiveOnly,
  onSelectPlayer,
}: PlayersViewProps) {
  const visiblePlayers = activeOnly
    ? gameState.players.filter((p) => !p.isEliminated)
    : gameState.players;

  return (
    <section className="px-2.5 pt-2 pb-4" aria-label="Players list">
      <div className="mb-1.5 flex items-center justify-between px-1">
        <p className="text-[13px] text-white/65">
          <span className="font-semibold text-[#edeae4]">{gameState.remainingPlayerCount}</span> of{' '}
          {gameState.players.length} in play
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={activeOnly}
          onClick={onToggleActiveOnly}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-[13px] font-medium text-[#edeae4]/90 transition hover:bg-white/5"
        >
          <span>Active Only</span>
          <span
            className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors"
            style={{
              backgroundColor: activeOnly ? theme.colors.accentGoldStrong : 'rgba(255,255,255,0.2)',
            }}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[#18181a] transition-transform ${
                activeOnly ? 'translate-x-4.5' : 'translate-x-1'
              }`}
            />
          </span>
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {visiblePlayers.map((entry) => {
          const { player, pieces, lastBeatPieceDelta, isEliminated, inPrison } = entry;
          const isChampion = gameState.remainingPlayerCount === 1 && !isEliminated;
          const pulseClass =
            lastBeatPieceDelta > 0
              ? 'animate-piece-gain'
              : lastBeatPieceDelta < 0
              ? 'animate-piece-loss'
              : '';
          return (
            <button
              key={player.id}
              type="button"
              onClick={() => onSelectPlayer(entry)}
              className={`card-sheen group flex min-h-[108px] w-full items-center gap-3.5 rounded-[10px] border p-3.5 text-left transition-transform duration-150 active:scale-[0.975] hover:border-white/12 ${
                isChampion
                  ? 'animate-champion-glow border-[#ebb74e]/75'
                  : 'border-white/[0.04]'
              }`}
              style={{
                backgroundColor: isEliminated
                  ? theme.colors.bgSurfaceEliminated
                  : theme.colors.bgSurface,
              }}
            >
              <PlayerAvatar player={player} size="lg" isEliminated={isEliminated} />

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-serif-display text-[14px] leading-tight text-white/75">
                      ({player.phoneticGuide})
                    </p>
                    <div className="flex flex-wrap items-baseline gap-x-2 text-[22px] leading-tight">
                      {player.nameFormat === 'korean' && player.surname && (
                        <span
                          className="font-medium"
                          style={{
                            color: isEliminated
                              ? theme.colors.statusEliminatedMuted
                              : theme.colors.accentGold,
                          }}
                        >
                          {player.surname}
                        </span>
                      )}
                      <span
                        className="font-bold"
                        style={{
                          color: isEliminated ? theme.colors.statusEliminated : '#edeae4',
                        }}
                      >
                        {player.givenName}
                      </span>
                      {player.nameFormat === 'western' && player.surname && (
                        <span
                          className="font-medium text-[18px]"
                          style={{
                            color: isEliminated
                              ? theme.colors.statusEliminatedMuted
                              : theme.colors.accentGold,
                          }}
                        >
                          {player.surname}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative flex shrink-0 flex-col items-end gap-1 pt-0.5">
                    {/* Floating +4 / -1 delta ghost tag on beat advance */}
                    {lastBeatPieceDelta !== 0 && (
                      <span
                        key={`${player.id}-delta-${gameState.selectedBeatIndex}`}
                        aria-hidden="true"
                        className="animate-float-delta pointer-events-none absolute -top-4 right-1 z-10 font-num text-xs font-bold"
                        style={{
                          color:
                            lastBeatPieceDelta > 0
                              ? theme.colors.statusGain
                              : theme.colors.statusLoss,
                        }}
                      >
                        {lastBeatPieceDelta > 0
                          ? `+${lastBeatPieceDelta}`
                          : `${lastBeatPieceDelta}`}
                      </span>
                    )}

                    <div
                      key={`${player.id}-b${gameState.selectedBeatIndex}`}
                      className={`inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 ${pulseClass}`}
                    >
                      <PieceDiamondIcon className="h-3.5 w-3.5" muted={isEliminated} />
                      <span
                        className={`font-num text-sm font-semibold ${
                          isEliminated ? 'text-white/55' : 'text-[#edeae4]'
                        }`}
                      >
                        {pieces}
                      </span>
                    </div>

                    {isChampion && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full border border-[#ebb74e]/55 bg-[#ebb74e]/15 px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase"
                        style={{ color: theme.colors.accentGold }}
                      >
                        <Crown className="h-3 w-3" />
                        Champion
                      </span>
                    )}

                    {inPrison && !isEliminated && !isChampion && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#edeae4] uppercase">
                        <PrisonBarsIcon className="h-3 w-3" />
                        Prison
                      </span>
                    )}

                    {isEliminated && (
                      <span
                        className="inline-flex items-center rounded-full border border-[#ff7584]/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase"
                        style={{
                          backgroundColor: theme.colors.statusEliminatedPillBg,
                          color: theme.colors.statusEliminated,
                        }}
                      >
                        Eliminated
                      </span>
                    )}
                  </div>
                </div>

                <p
                  className={`text-[13.5px] leading-snug ${
                    isEliminated ? 'text-white/60' : 'text-[#edeae4]/85'
                  }`}
                >
                  {player.roleTagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
