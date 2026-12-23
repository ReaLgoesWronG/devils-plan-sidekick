import { useEffect, useRef, useState } from 'react';
import { Check, Lock, ShieldAlert, X } from 'lucide-react';
import type { EpisodeBeat, ShowTheme } from '../../types/models';
import { BottomSheet } from './BottomSheet';

interface BeatPickerSheetProps {
  isOpen: boolean;
  theme: ShowTheme;
  beats: EpisodeBeat[];
  selectedBeatIndex: number;
  onSelectBeat: (index: number) => void;
  onClose: () => void;
}

export function BeatPickerSheet({
  isOpen,
  theme,
  beats,
  selectedBeatIndex,
  onSelectBeat,
  onClose,
}: BeatPickerSheetProps) {
  const [pendingConfirmIndex, setPendingConfirmIndex] = useState<number | null>(null);
  const currentBeatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setPendingConfirmIndex(null);
      return;
    }
    requestAnimationFrame(() => {
      currentBeatRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
  }, [isOpen]);

  const byDay: { dayNumber: number; items: { beat: EpisodeBeat; index: number }[] }[] = [];
  beats.forEach((beat, index) => {
    const last = byDay[byDay.length - 1];
    if (!last || last.dayNumber !== beat.dayNumber) {
      byDay.push({ dayNumber: beat.dayNumber, items: [{ beat, index }] });
    } else {
      last.items.push({ beat, index });
    }
  });

  const handleRowClick = (index: number) => {
    if (index <= selectedBeatIndex) {
      onSelectBeat(index);
      onClose();
      return;
    }
    // P0 Spoiler Guard: require 2-step inline confirmation for any locked future beat
    setPendingConfirmIndex((prev) => (prev === index ? null : index));
  };

  return (
    <BottomSheet isOpen={isOpen} labelledBy="beat-picker-title" onClose={onClose}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 pt-1 pb-3">
        <div>
          <h2 id="beat-picker-title" className="font-serif-display text-lg font-semibold text-[#edeae4]">
            Chapter Progress
          </h2>
          <p className="text-xs text-white/65">
            Match your Netflix episode before unlocking future beats
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chapter picker"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="overflow-y-auto px-3 py-3 pb-8">
        {byDay.map((group) => (
          <div key={group.dayNumber} className="mb-4 last:mb-0">
            <p
              className="mb-1.5 px-2 text-xs font-semibold tracking-wider uppercase"
              style={{ color: theme.colors.accentGold }}
            >
              Day {group.dayNumber}
            </p>
            <div className="flex flex-col gap-1.5">
              {group.items.map(({ beat, index }) => {
                const isCurrent = index === selectedBeatIndex;
                const isFuture = index > selectedBeatIndex;
                const isPendingConfirm = pendingConfirmIndex === index;
                const beatsAhead = index - selectedBeatIndex;

                return (
                  <div
                    key={beat.id}
                    ref={isCurrent ? currentBeatRef : undefined}
                    className="flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => handleRowClick(index)}
                      aria-expanded={isFuture ? isPendingConfirm : undefined}
                      className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition active:scale-[0.99]"
                      style={{
                        backgroundColor: isPendingConfirm
                          ? 'rgba(255, 117, 132, 0.14)'
                          : isCurrent
                          ? 'rgba(235, 183, 78, 0.16)'
                          : 'rgba(255, 255, 255, 0.04)',
                        border: isPendingConfirm
                          ? '1px solid rgba(255, 117, 132, 0.5)'
                          : isCurrent
                          ? `1px solid ${theme.colors.accentGoldStrong}`
                          : '1px solid transparent',
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-white/60">
                          Ep. {beat.episodeNumber}
                          {beat.approxTimecode ? ` • ${beat.approxTimecode}` : ''} • Beat {index + 1}
                        </p>
                        <p
                          className={`truncate text-sm font-medium ${
                            isFuture ? 'text-white/70' : 'text-[#edeae4]'
                          }`}
                        >
                          {isFuture ? beat.spoilerSafeTitle : beat.chapterTitle}
                        </p>
                      </div>

                      <div className="shrink-0">
                        {isCurrent ? (
                          <span
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                            style={{ backgroundColor: theme.colors.accentGoldStrong }}
                          >
                            <Check className="h-3.5 w-3.5 text-[#18181a]" />
                          </span>
                        ) : isFuture ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/70">
                            <Lock className="h-3 w-3" />
                            Locked
                          </span>
                        ) : (
                          <span className="text-[11px] text-white/60">Viewed</span>
                        )}
                      </div>
                    </button>

                    {isPendingConfirm && (
                      <div className="mt-1.5 flex flex-col gap-2 rounded-xl border border-[#ff7584]/40 bg-[#440e14]/75 p-3">
                        <div className="flex items-center gap-2 text-xs text-[#edeae4]">
                          <ShieldAlert className="h-4 w-4 shrink-0 text-[#ff7584]" />
                          <span>
                            Jump ahead <strong>{beatsAhead}</strong> beat{beatsAhead === 1 ? '' : 's'}? This reveals outcomes up to Ep. {beat.episodeNumber}.
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setPendingConfirmIndex(null)}
                            className="min-h-[44px] rounded-lg bg-white/10 text-xs font-semibold text-[#edeae4] hover:bg-white/15"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectBeat(index);
                              setPendingConfirmIndex(null);
                              onClose();
                            }}
                            className="min-h-[44px] rounded-lg text-xs font-bold text-[#18181a] hover:brightness-110"
                            style={{ backgroundColor: theme.colors.accentGoldStrong }}
                          >
                            Reveal &amp; Jump
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </BottomSheet>
  );
}
