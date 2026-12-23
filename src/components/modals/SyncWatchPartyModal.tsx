import { useEffect, useState } from 'react';
import { Check, Compass, Copy, Lock, QrCode, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { EpisodeBeat, ShowTheme } from '../../types/models';
import { buildSyncShareUrl, getUniqueEpisodes } from '../../utils/syncTimecodes';

interface SyncWatchPartyModalProps {
  isOpen: boolean;
  theme: ShowTheme;
  beats: EpisodeBeat[];
  selectedBeatIndex: number;
  onJumpToBeat: (index: number) => void;
  onClose: () => void;
}

export function SyncWatchPartyModal({
  isOpen,
  theme,
  beats,
  selectedBeatIndex,
  onJumpToBeat,
  onClose,
}: SyncWatchPartyModalProps) {
  const currentBeat = beats[selectedBeatIndex];
  const [activeSubTab, setActiveSubTab] = useState<'episode' | 'share'>('episode');
  const [selectedEp, setSelectedEp] = useState<number>(currentBeat.episodeNumber);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedEp(currentBeat.episodeNumber);
      setCopied(false);
    }
  }, [isOpen, currentBeat.episodeNumber]);

  if (!isOpen) return null;

  const episodes = getUniqueEpisodes(beats);
  const episodeBeats = beats
    .map((beat, index) => ({ beat, index }))
    .filter((item) => item.beat.episodeNumber === selectedEp);

  const shareUrl = buildSyncShareUrl(selectedBeatIndex);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Episode checkpoint and watch party QR"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-[430px] flex-col rounded-t-2xl border-t border-white/15 bg-[#202024]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <h2 className="font-serif-display text-lg font-semibold text-[#edeae4]">
              Sync &amp; Watch Party
            </h2>
            <p className="text-xs text-white/55">
              Jump to your exact episode moment or share a spoiler-safe link
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sync modal"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white/70 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-4 pt-3">
          <div className="grid grid-cols-2 rounded-xl bg-black/35 p-1">
            <button
              type="button"
              onClick={() => setActiveSubTab('episode')}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold tracking-wide uppercase transition"
              style={{
                backgroundColor:
                  activeSubTab === 'episode' ? theme.colors.accentGoldStrong : 'transparent',
                color: activeSubTab === 'episode' ? '#18181a' : 'rgba(255,255,255,0.7)',
              }}
            >
              <Compass className="h-3.5 w-3.5" />
              Episode Jump
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('share')}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold tracking-wide uppercase transition"
              style={{
                backgroundColor:
                  activeSubTab === 'share' ? theme.colors.accentGoldStrong : 'transparent',
                color: activeSubTab === 'share' ? '#18181a' : 'rgba(255,255,255,0.7)',
              }}
            >
              <QrCode className="h-3.5 w-3.5" />
              Watch Party QR
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-4 py-4 pb-8">
          {activeSubTab === 'episode' ? (
            <div className="space-y-4">
              {/* Episode Picker Grid */}
              <div>
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-white/50 uppercase">
                  Pick Your Episode
                </p>
                <div className="grid grid-cols-6 gap-1.5">
                  {episodes.map((ep) => {
                    const active = ep === selectedEp;
                    return (
                      <button
                        key={ep}
                        type="button"
                        onClick={() => setSelectedEp(ep)}
                        className="min-h-[44px] rounded-lg text-xs font-semibold transition active:scale-95"
                        style={{
                          backgroundColor: active
                            ? 'rgba(235, 183, 78, 0.2)'
                            : 'rgba(255, 255, 255, 0.05)',
                          border: active
                            ? `1px solid ${theme.colors.accentGoldStrong}`
                            : '1px solid rgba(255, 255, 255, 0.08)',
                          color: active ? theme.colors.accentGold : 'rgba(255, 255, 255, 0.8)',
                        }}
                      >
                        E{ep}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Episode Checkpoints */}
              <div>
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-white/50 uppercase">
                  Episode {selectedEp} Checkpoints
                </p>
                <div className="flex flex-col gap-1.5">
                  {episodeBeats.map(({ beat, index }) => {
                    const isCurrent = index === selectedBeatIndex;
                    const isFuture = index > selectedBeatIndex;
                    return (
                      <button
                        key={beat.id}
                        type="button"
                        onClick={() => {
                          onJumpToBeat(index);
                          onClose();
                        }}
                        className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-white/10 active:scale-[0.99]"
                        style={{
                          backgroundColor: isCurrent
                            ? 'rgba(235, 183, 78, 0.14)'
                            : 'rgba(255, 255, 255, 0.04)',
                          border: isCurrent
                            ? `1px solid ${theme.colors.accentGoldStrong}`
                            : '1px solid transparent',
                        }}
                      >
                        <div className="min-w-0">
                          <p
                            className={`truncate text-sm font-medium ${
                              isFuture ? 'text-white/65' : 'text-white'
                            }`}
                          >
                            {isFuture ? beat.spoilerSafeTitle : beat.chapterTitle}
                          </p>
                          <p className="text-[11px] text-white/45">
                            Day {beat.dayNumber} • Beat {index + 1}
                            {beat.inProgress ? ' • Spoiler-Free Setup' : ''}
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
                            <Lock className="h-3.5 w-3.5 text-white/35" />
                          ) : (
                            <span className="text-[11px] text-white/40">Viewed</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="rounded-2xl bg-white p-4 shadow-xl">
                <QRCodeSVG
                  value={shareUrl}
                  size={188}
                  bgColor="#ffffff"
                  fgColor="#18181a"
                  level="M"
                />
              </div>

              <div className="space-y-1">
                <p className="font-serif-display text-base font-semibold text-white">
                  Scan to Join at Day {currentBeat.dayNumber} • Ep. {currentBeat.episodeNumber}
                </p>
                <p className="text-xs text-white/60">
                  Opens directly to{' '}
                  <span style={{ color: theme.colors.accentGold }}>
                    {currentBeat.spoilerSafeTitle}
                  </span>{' '}
                  with zero future spoilers.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-[#18181a] transition hover:brightness-110 active:scale-[0.99]"
                style={{ backgroundColor: theme.colors.accentGoldStrong }}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied Sync Link!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Discord Watch-Party Link
                  </>
                )}
              </button>

              <p className="w-full truncate rounded-lg bg-black/35 px-3 py-2 font-mono text-[11px] text-white/55">
                {shareUrl}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
