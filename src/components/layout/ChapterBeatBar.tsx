import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, QrCode } from 'lucide-react';
import type { EpisodeBeat, GameExplainer, ShowTheme } from '../../types/models';

interface ChapterBeatBarProps {
  theme: ShowTheme;
  currentBeat: EpisodeBeat;
  selectedBeatIndex: number;
  currentGame?: GameExplainer;
  onOpenRules: (gameId: string) => void;
  onOpenWatchParty: () => void;
}

/**
 * Slim top context strip:
 * Beat Recap (left) | Contextual Game Rules pill | Single Watch Party / Episode Jump button (right).
 */
export function ChapterBeatBar({
  theme,
  currentBeat,
  selectedBeatIndex,
  currentGame,
  onOpenRules,
  onOpenWatchParty,
}: ChapterBeatBarProps) {
  const [recapOpen, setRecapOpen] = useState(false);

  // Auto-collapse Beat Recap whenever the user advances or steps beats
  useEffect(() => {
    setRecapOpen(false);
  }, [selectedBeatIndex]);

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/[0.08] backdrop-blur-md"
      style={{ backgroundColor: 'rgba(24, 24, 26, 0.94)' }}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-1.5">
        <button
          type="button"
          onClick={() => setRecapOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-white/[0.06] px-3 text-xs font-medium text-[#edeae4]/90 transition hover:bg-white/10 active:scale-[0.98]"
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
              className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold text-[#edeae4] transition hover:brightness-110 active:scale-[0.98]"
              style={{
                backgroundColor: 'rgba(125, 46, 175, 0.28)',
                borderColor: 'rgba(168, 85, 247, 0.45)',
              }}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#d8b4fe]" />
              <span className="truncate">Rules: {currentGame.title}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenWatchParty}
            aria-label="Open Watch Party QR and Episode Jump"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3 text-xs font-semibold text-[#edeae4] transition hover:bg-white/10 active:scale-95"
          >
            <QrCode className="h-3.5 w-3.5" style={{ color: theme.colors.accentGold }} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {recapOpen && (
        <div className="mx-3 mb-2.5 rounded-xl border border-white/10 bg-[#242428] px-3.5 py-2.5 text-xs leading-relaxed text-[#edeae4]/90">
          {currentBeat.recapSummary}
        </div>
      )}
    </header>
  );
}
