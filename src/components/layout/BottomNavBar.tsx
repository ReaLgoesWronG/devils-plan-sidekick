import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ListFilter, ShieldAlert } from 'lucide-react';
import type { ActiveTab, EpisodeBeat, ShowTheme } from '../../types/models';
import { LogNavIcon, PiecesNavIcon, PlayersNavIcon } from '../icons/CustomIcons';

interface BottomNavBarProps {
  theme: ShowTheme;
  activeTab: ActiveTab;
  swipeProgress?: number;
  beats: EpisodeBeat[];
  selectedBeatIndex: number;
  onChangeTab: (tab: ActiveTab) => void;
  onSelectBeat: (index: number) => void;
  onOpenBeatPicker: () => void;
}

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'players', label: 'Players' },
  { id: 'pieces', label: 'Pieces' },
  { id: 'log', label: 'Log' },
];

export function BottomNavBar({
  theme,
  activeTab,
  swipeProgress = 0,
  beats,
  selectedBeatIndex,
  onChangeTab,
  onSelectBeat,
  onOpenBeatPicker,
}: BottomNavBarProps) {
  const [pendingNextEpisodeIndex, setPendingNextEpisodeIndex] = useState<number | null>(null);

  const currentBeat = beats[selectedBeatIndex];
  const nextBeat = beats[selectedBeatIndex + 1];
  const isFirst = selectedBeatIndex <= 0;
  const isLast = selectedBeatIndex >= beats.length - 1;

  // Clear pending episode confirmation whenever the active beat changes
  useEffect(() => {
    setPendingNextEpisodeIndex(null);
  }, [selectedBeatIndex]);

  const handleNextClick = () => {
    if (isLast || !nextBeat) return;
    if (nextBeat.episodeNumber > currentBeat.episodeNumber) {
      setPendingNextEpisodeIndex(selectedBeatIndex + 1);
      return;
    }
    onSelectBeat(selectedBeatIndex + 1);
  };

  const pendingBeat =
    pendingNextEpisodeIndex !== null ? beats[pendingNextEpisodeIndex] : undefined;

  return (
    <div
      className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 flex-col border-t border-white/12 shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
      style={{ backgroundColor: theme.colors.bgNavBar }}
    >
      {/* Episode-Boundary Confirmation Strip */}
      {pendingBeat && pendingNextEpisodeIndex !== null && (
        <div
          role="alertdialog"
          aria-label={`Confirm advancing to Episode ${pendingBeat.episodeNumber}`}
          className="flex flex-col gap-2 border-b border-[#ff7584]/35 bg-[#361116] px-3 py-2.5"
        >
          <div className="flex items-center gap-2 text-xs text-[#edeae4]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#ff7584]" />
            <span>
              Crossing into <strong>Episode {pendingBeat.episodeNumber}</strong> ({pendingBeat.spoilerSafeTitle}). Ready?
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPendingNextEpisodeIndex(null)}
              className="min-h-[44px] rounded-lg bg-white/10 text-xs font-semibold text-[#edeae4] hover:bg-white/15"
            >
              Stay on Ep. {currentBeat.episodeNumber}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectBeat(pendingNextEpisodeIndex);
                setPendingNextEpisodeIndex(null);
              }}
              className="min-h-[44px] rounded-lg text-xs font-bold text-[#18181a] hover:brightness-110"
              style={{ backgroundColor: theme.colors.accentGoldStrong }}
            >
              Start Ep. {pendingBeat.episodeNumber}
            </button>
          </div>
        </div>
      )}

      {/* Thin gold chapter progress line */}
      <div className="h-[2px] w-full bg-white/10">
        <div
          className="h-full transition-[width] duration-300"
          style={{
            width: `${((selectedBeatIndex + 1) / beats.length) * 100}%`,
            backgroundColor: theme.colors.accentGoldStrong,
          }}
        />
      </div>

      {/* Thumb-Zone Chapter Beat Dock */}
      <div className="flex items-center justify-between gap-1 border-b border-white/[0.08] px-2 py-1">
        <button
          type="button"
          onClick={() => !isFirst && onSelectBeat(selectedBeatIndex - 1)}
          disabled={isFirst}
          aria-label="Previous chapter beat"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#edeae4]/85 transition hover:bg-white/10 active:scale-95 disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onOpenBeatPicker}
          aria-label="Open chapter beat picker"
          className="flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-xl px-2 py-0.5 text-center transition hover:bg-white/5 active:bg-white/10"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase">
            <span style={{ color: theme.colors.accentGold }}>
              Day {currentBeat.dayNumber} • Ep. {currentBeat.episodeNumber}
            </span>
            <span className="text-white/40">•</span>
            <span className="text-white/65">
              {selectedBeatIndex + 1}/{beats.length}
            </span>
          </div>
          <div className="flex items-center gap-1 max-w-full">
            <span className="font-serif-display truncate text-[14px] font-semibold text-[#edeae4]">
              {currentBeat.chapterTitle}
            </span>
            <ListFilter className="h-3.5 w-3.5 shrink-0 text-white/60" />
          </div>
        </button>

        <button
          type="button"
          onClick={handleNextClick}
          disabled={isLast}
          aria-label="Next chapter beat"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#edeae4]/85 transition hover:bg-white/10 active:scale-95 disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Primary 3-Tab Navigation with Sliding Active Pill */}
      <nav
        aria-label="Primary navigation"
        className="px-3 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <div className="relative grid grid-cols-3 items-center">
          {/* Sliding Active Background Pill (tracks live carousel swipe progress) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 px-1"
            style={{
              transform: `translateX(${
                Math.max(
                  0,
                  Math.min(
                    TABS.length - 1,
                    TABS.findIndex((t) => t.id === activeTab) + swipeProgress
                  )
                ) * 100
              }%)`,
              transition:
                swipeProgress !== 0
                  ? 'none'
                  : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              className="h-full w-full rounded-2xl border transition-colors duration-300"
              style={{
                backgroundColor:
                  activeTab === 'players'
                    ? 'rgba(125, 46, 175, 0.22)'
                    : activeTab === 'pieces'
                    ? 'rgba(235, 183, 78, 0.16)'
                    : 'rgba(237, 234, 228, 0.11)',
                borderColor:
                  activeTab === 'players'
                    ? 'rgba(156, 77, 204, 0.38)'
                    : activeTab === 'pieces'
                    ? 'rgba(235, 183, 78, 0.34)'
                    : 'rgba(237, 234, 228, 0.22)',
              }}
            />
          </div>

          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="relative z-10 flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl px-2 transition-transform active:scale-95"
              >
                <div className="flex h-6 w-6 items-center justify-center">
                  {tab.id === 'players' && <PlayersNavIcon className="h-5 w-5" active={isActive} />}
                  {tab.id === 'pieces' && <PiecesNavIcon className="h-5 w-5" active={isActive} />}
                  {tab.id === 'log' && <LogNavIcon className="h-5 w-5" active={isActive} />}
                </div>
                <span
                  className={`font-serif-display text-[11px] tracking-[0.09em] transition-colors ${
                    isActive ? 'font-semibold' : 'font-normal'
                  }`}
                  style={{
                    color: isActive
                      ? tab.id === 'pieces'
                        ? theme.colors.accentGold
                        : '#edeae4'
                      : 'rgba(237, 234, 228, 0.56)',
                  }}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
