import { useEffect, useRef, useState } from 'react';
import { Crown } from 'lucide-react';
import { formatCurrency } from '../../config/theme';
import type { DerivedGameState, DerivedPlayerState, ShowTheme } from '../../types/models';
import { PieceDiamondIcon, PrisonBarsIcon } from '../icons/CustomIcons';
import { PlayerAvatar } from '../PlayerAvatar';

interface PiecesViewProps {
  theme: ShowTheme;
  gameState: DerivedGameState;
  activeOnly: boolean;
  onToggleActiveOnly: () => void;
  onSelectPlayer: (playerState: DerivedPlayerState) => void;
}

/** Smoothly rolls the Grand Prize pot digits using requestAnimationFrame */
function useAnimatedPot(target: number, durationMs = 680): number {
  const [displayed, setDisplayed] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      currentRef.current = target;
      setDisplayed(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const raw = startVal + (target - startVal) * eased;
      // Snap to ₩1,000,000 steps mid-roll for crisp readable numbers
      const stepped = t >= 1 ? target : Math.round(raw / 1_000_000) * 1_000_000;
      currentRef.current = stepped;
      setDisplayed(stepped);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return displayed;
}

export function PiecesView({
  theme,
  gameState,
  activeOnly,
  onToggleActiveOnly,
  onSelectPlayer,
}: PiecesViewProps) {
  const animatedPot = useAnimatedPot(gameState.grandPrizePot);

  const sortedPlayers = [...gameState.players]
    .filter((p) => (activeOnly ? !p.isEliminated : true))
    .sort((a, b) => {
      if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
      return b.pieces - a.pieces;
    });

  return (
    <section className="px-3 pt-3 pb-4" aria-label="Piece counts and grand prize">
      {/* Current Grand Prize Card with smooth digit roll-up */}
      <div
        className="mb-3 flex flex-col items-center justify-center gap-1 rounded-[16px] border border-white/[0.04] py-3.5 text-center"
        style={{ backgroundColor: theme.colors.bgPotCard }}
      >
        <p className="font-serif-display text-[13px] font-semibold text-[#edeae4]/75">
          Current Grand Prize
        </p>
        <p
          key={`pot-${gameState.selectedBeatIndex}`}
          className={`font-num text-[32px] font-semibold leading-none tracking-tight text-[#edeae4] ${
            gameState.lastBeatPrizeDelta > 0 ? 'animate-pot-gold' : ''
          }`}
        >
          {formatCurrency(animatedPot, theme)}
        </p>
      </div>

      {/* Symmetric Active Only switch */}
      <div className="mb-2.5 flex items-center justify-between px-1">
        <p className="font-serif-display text-[17px] font-semibold text-[#edeae4]">
          {gameState.remainingPlayerCount === 1
            ? '1 Champion Remaining'
            : `${gameState.remainingPlayerCount} Players Remaining`}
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

      {/* 2-Column Piece Count Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {sortedPlayers.map((entry) => {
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
              className={`card-sheen relative flex min-h-[178px] flex-col items-center justify-center gap-3 rounded-[10px] border px-3 py-3 text-center transition-transform duration-150 active:scale-[0.975] hover:border-white/12 ${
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
              {isChampion && (
                <span
                  aria-label="Season 1 Champion"
                  className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#ebb74e]/20"
                  style={{ color: theme.colors.accentGold }}
                >
                  <Crown className="h-3.5 w-3.5" />
                </span>
              )}

              {inPrison && !isEliminated && !isChampion && (
                <span
                  aria-label="In Prison"
                  title="In Prison"
                  className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-black/45"
                >
                  <PrisonBarsIcon className="h-4 w-4" />
                  <span className="sr-only">In Prison</span>
                </span>
              )}

              <p
                className="font-serif-display text-[19px] leading-tight"
                style={{
                  color: isEliminated ? theme.colors.statusEliminated : '#edeae4',
                }}
              >
                {player.shortName}
              </p>

              <PlayerAvatar player={player} size="lg" isEliminated={isEliminated} />

              {isEliminated ? (
                <span
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: theme.colors.statusEliminated }}
                >
                  Eliminated
                </span>
              ) : (
                <div className="relative flex items-center justify-center">
                  {lastBeatPieceDelta !== 0 && (
                    <span
                      key={`${player.id}-pdelta-${gameState.selectedBeatIndex}`}
                      aria-hidden="true"
                      className="animate-float-delta pointer-events-none absolute -top-5 right-0 font-num text-xs font-bold"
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
                    key={`${player.id}-p${gameState.selectedBeatIndex}`}
                    className={`flex items-center justify-center gap-2 rounded-full px-2.5 py-0.5 ${pulseClass}`}
                  >
                    <PieceDiamondIcon className="h-[19px] w-[19px]" />
                    <span
                      aria-label={`${pieces} pieces`}
                      className="font-num text-[20px] font-semibold leading-none text-[#edeae4]"
                    >
                      {pieces}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
