import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, QrCode, Users } from 'lucide-react';
import type { WatchPartyController } from '../../hooks/useWatchParty';
import type {
  DerivedPlayerState,
  EpisodeBeat,
  GameExplainer,
  ShowTheme,
} from '../../types/models';
import { PieceDiamondIcon } from '../icons/CustomIcons';

interface ChapterBeatBarProps {
  theme: ShowTheme;
  currentBeat: EpisodeBeat;
  selectedBeatIndex: number;
  players: DerivedPlayerState[];
  currentGame?: GameExplainer;
  watchParty: WatchPartyController;
  onOpenRules: (gameId: string) => void;
  onOpenWatchParty: () => void;
  onJumpToPieces: () => void;
}

/**
 * Top show identity & context strip:
 * Row 1: Devil's Plan emblem + title mark (left) | Tappable 12-Player Survival Strip (right)
 * Row 2: Recap toggle (left) | Contextual Game Rules pill + single Sync/QR button (right)
 */
export function ChapterBeatBar({
  theme,
  currentBeat,
  selectedBeatIndex,
  players,
  currentGame,
  watchParty,
  onOpenRules,
  onOpenWatchParty,
  onJumpToPieces,
}: ChapterBeatBarProps) {
  const [recapOpen, setRecapOpen] = useState(false);
  const [radarOpen, setRadarOpen] = useState(false);

  // Auto-collapse Beat Recap & Survival Radar whenever the user advances or steps beats
  useEffect(() => {
    setRecapOpen(false);
    setRadarOpen(false);
  }, [selectedBeatIndex]);

  const activeCount = players.filter((p) => !p.isEliminated).length;
  const prisonCount = players.filter((p) => !p.isEliminated && p.inPrison).length;
  const eliminatedCount = players.length - activeCount;

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/[0.08] backdrop-blur-md"
      style={{ backgroundColor: 'rgba(24, 24, 26, 0.9)' }}
    >
      {/* Product Identity + Interactive 12-Player Survival Strip */}
      <div className="flex items-center justify-between gap-2 px-3 pt-2 pb-0.5">
        <div className="flex items-center gap-2 min-w-0">
          <PieceDiamondIcon className="h-4 w-4 shrink-0" />
          <span className="font-serif-display truncate text-[15px] font-semibold tracking-tight text-[#edeae4]">
            {theme.showTitle}
          </span>
          <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[11px] font-medium text-white/65">
            S1
          </span>
        </div>

        {/* Tappable 12-pip survival strip: gold = in play, warm white = prison, dim = eliminated */}
        <button
          type="button"
          onClick={() => {
            setRadarOpen((prev) => !prev);
            setRecapOpen(false);
          }}
          aria-expanded={radarOpen}
          aria-label={`${activeCount} of ${players.length} players remaining — tap for breakdown`}
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full px-2 py-1 transition-colors hover:bg-white/[0.07] active:scale-95"
        >
          {players.map(({ player, isEliminated, inPrison }) => (
            <span
              key={player.id}
              className="h-2.5 w-1.5 rounded-[2px] transition-colors duration-500"
              style={{
                backgroundColor: isEliminated
                  ? 'rgba(255, 255, 255, 0.14)'
                  : inPrison
                  ? '#edeae4'
                  : theme.colors.accentGoldStrong,
              }}
            />
          ))}
        </button>
      </div>

      {/* Expandable Survival Radar Strip */}
      {radarOpen && (
        <div className="animate-recap-in mx-3 mt-1 mb-1.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#242428] px-3.5 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#edeae4]/90">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: theme.colors.accentGoldStrong }}
              />
              <strong>{activeCount - prisonCount}</strong> Living Qtrs
            </span>
            {prisonCount > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#edeae4]" />
                <strong>{prisonCount}</strong> Prison
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <strong>{eliminatedCount}</strong> Out
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setRadarOpen(false);
              onJumpToPieces();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ebb74e]/15 px-2.5 py-1 text-xs font-semibold text-[#f2d7a1] hover:bg-[#ebb74e]/25"
          >
            Pieces
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Compact Utility Row */}
      <div className="flex items-center justify-between gap-2 px-3 pt-1 pb-2">
        <button
          type="button"
          onClick={() => {
            setRecapOpen((prev) => !prev);
            setRadarOpen(false);
          }}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-white/[0.06] px-3.5 text-[13px] font-medium text-[#edeae4]/90 transition-colors hover:bg-white/10 active:scale-[0.97]"
          aria-expanded={recapOpen}
        >
          <span>Recap</span>
          {recapOpen ? (
            <ChevronUp className="h-3.5 w-3.5 text-white/65" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-white/65" />
          )}
        </button>

        <div className="flex min-w-0 items-center gap-1.5">
          {currentGame && (
            <button
              type="button"
              onClick={() => onOpenRules(currentGame.id)}
              className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold text-[#edeae4] transition-colors hover:brightness-110 active:scale-[0.97]"
              style={{
                backgroundColor: 'rgba(125, 46, 175, 0.28)',
                borderColor: 'rgba(156, 77, 204, 0.48)',
              }}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#dec2f5]" />
              <span className="truncate">Rules: {currentGame.title}</span>
            </button>
          )}

          {watchParty.mode !== 'idle' && watchParty.roomCode ? (
            <button
              type="button"
              onClick={onOpenWatchParty}
              aria-label={`Live watch-party room ${watchParty.roomCode} with ${watchParty.watcherCount} watching`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 text-[12px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 active:scale-95"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="tracking-wide">{watchParty.roomCode}</span>
              <span className="inline-flex items-center gap-0.5 text-emerald-300/85">
                <Users className="h-3 w-3" />
                {watchParty.watcherCount}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenWatchParty}
              aria-label="Open Watch Party QR and Episode Jump"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 text-[13px] font-semibold text-[#edeae4] transition-colors hover:bg-white/10 active:scale-95"
            >
              <QrCode className="h-3.5 w-3.5" style={{ color: theme.colors.accentGold }} />
              <span>Sync</span>
            </button>
          )}
        </div>
      </div>

      {recapOpen && (
        <div className="animate-recap-in mx-3 mb-2.5 rounded-xl border border-white/10 bg-[#242428] px-4 py-3 text-[14px] leading-relaxed text-[#edeae4]/92">
          {currentBeat.recapSummary}
        </div>
      )}
    </header>
  );
}
