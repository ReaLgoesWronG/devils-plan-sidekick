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

export function PiecesView({
  theme,
  gameState,
  activeOnly,
  onToggleActiveOnly,
  onSelectPlayer,
}: PiecesViewProps) {
  const sortedPlayers = [...gameState.players]
    .filter((p) => (activeOnly ? !p.isEliminated : true))
    .sort((a, b) => {
      if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
      return b.pieces - a.pieces;
    });

  return (
    <section className="px-3 pt-3 pb-4" aria-label="Piece counts and grand prize">
      {/* Current Grand Prize Card with tabular numerals */}
      <div
        className="mb-3 flex flex-col items-center justify-center gap-1 rounded-[16px] border border-white/[0.08] py-3.5 text-center"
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
          {formatCurrency(gameState.grandPrizePot, theme)}
        </p>
      </div>

      {/* Symmetric Active Only switch (same control as Players tab) */}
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
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 text-xs font-medium text-[#edeae4]/90 transition hover:bg-white/5"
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
              className="card-sheen relative flex min-h-[174px] flex-col items-center justify-center gap-3 rounded-[10px] border border-white/[0.06] px-3 py-3 text-center transition-transform duration-150 active:scale-[0.98] hover:border-white/15"
              style={{
                backgroundColor: isEliminated
                  ? theme.colors.bgSurfaceEliminated
                  : theme.colors.bgSurface,
              }}
            >
              {inPrison && !isEliminated && (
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
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
