import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Compass,
  Copy,
  Loader2,
  Lock,
  LogOut,
  QrCode,
  Radio,
  Users,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import type { WatchPartyController } from '../../hooks/useWatchParty';
import type { EpisodeBeat, ShowTheme } from '../../types/models';
import {
  buildRoomShareUrl,
  buildSyncShareUrl,
  getUniqueEpisodes,
} from '../../utils/syncTimecodes';
import { BottomSheet } from './BottomSheet';

interface SyncWatchPartyModalProps {
  isOpen: boolean;
  theme: ShowTheme;
  beats: EpisodeBeat[];
  selectedBeatIndex: number;
  watchParty: WatchPartyController;
  onJumpToBeat: (index: number) => void;
  onClose: () => void;
}

export function SyncWatchPartyModal({
  isOpen,
  theme,
  beats,
  selectedBeatIndex,
  watchParty,
  onJumpToBeat,
  onClose,
}: SyncWatchPartyModalProps) {
  const currentBeat = beats[selectedBeatIndex];
  const [activeSubTab, setActiveSubTab] = useState<'episode' | 'share'>('episode');
  const [selectedEp, setSelectedEp] = useState<number>(currentBeat.episodeNumber);
  const [copied, setCopied] = useState(false);
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [showStaticQr, setShowStaticQr] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedEp(currentBeat.episodeNumber);
      setCopied(false);
      watchParty.clearError();
      if (watchParty.mode !== 'idle') {
        setActiveSubTab('share');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentBeat.episodeNumber]);

  const episodes = getUniqueEpisodes(beats);
  const episodeBeats = beats
    .map((beat, index) => ({ beat, index }))
    .filter((item) => item.beat.episodeNumber === selectedEp);

  const isLive = watchParty.mode !== 'idle' && Boolean(watchParty.roomCode);
  const shareUrl =
    isLive && watchParty.roomCode
      ? buildRoomShareUrl(watchParty.roomCode, selectedBeatIndex)
      : buildSyncShareUrl(selectedBeatIndex);

  const hostBeat =
    watchParty.hostBeatIndex !== null ? beats[watchParty.hostBeatIndex] : undefined;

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

  const handleJoinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await watchParty.joinRoom(joinCodeInput);
    if (ok) {
      setJoinCodeInput('');
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      labelledBy="sync-modal-title"
      onClose={onClose}
      maxHeightClass="max-h-[86vh]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 pt-1 pb-3">
        <div>
          <h2
            id="sync-modal-title"
            className="font-serif-display text-lg font-semibold text-[#edeae4]"
          >
            Sync &amp; Watch Party
          </h2>
          <p className="text-xs text-white/60">
            Jump to your exact episode moment or sync live with friends
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sync modal"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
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
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors"
            style={{
              backgroundColor:
                activeSubTab === 'episode' ? theme.colors.accentGoldStrong : 'transparent',
              color: activeSubTab === 'episode' ? '#18181a' : 'rgba(237, 234, 228, 0.72)',
            }}
          >
            <Compass className="h-3.5 w-3.5" />
            Episode Jump
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('share')}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors"
            style={{
              backgroundColor:
                activeSubTab === 'share' ? theme.colors.accentGoldStrong : 'transparent',
              color: activeSubTab === 'share' ? '#18181a' : 'rgba(237, 234, 228, 0.72)',
            }}
          >
            {isLive ? (
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    activeSubTab === 'share' ? '#18181a' : theme.colors.statusGain,
                }}
              />
            ) : (
              <QrCode className="h-3.5 w-3.5" />
            )}
            {isLive ? `Live · ${watchParty.roomCode}` : 'Watch Party'}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="overflow-y-auto px-4 py-4 pb-8">
        {activeSubTab === 'episode' ? (
          <div className="space-y-4">
            {/* Episode Picker Grid */}
            <div>
              <p className="mb-2 text-xs font-semibold text-white/60">Pick your episode</p>
              <div className="grid grid-cols-6 gap-1.5">
                {episodes.map((ep) => {
                  const active = ep === selectedEp;
                  return (
                    <button
                      key={ep}
                      type="button"
                      onClick={() => setSelectedEp(ep)}
                      className="min-h-[44px] rounded-lg text-xs font-semibold transition-colors active:scale-95"
                      style={{
                        backgroundColor: active
                          ? 'rgba(235, 183, 78, 0.2)'
                          : 'rgba(255, 255, 255, 0.05)',
                        border: active
                          ? `1px solid ${theme.colors.accentGoldStrong}`
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        color: active ? theme.colors.accentGold : 'rgba(237, 234, 228, 0.85)',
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
              <p className="mb-2 text-xs font-semibold text-white/60">
                Episode {selectedEp} checkpoints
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
                      className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-white/10 active:scale-[0.99]"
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
                            isFuture ? 'text-white/65' : 'text-[#edeae4]'
                          }`}
                        >
                          {isFuture ? beat.spoilerSafeTitle : beat.chapterTitle}
                        </p>
                        <p className="text-[11px] text-white/50">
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
                          <Lock className="h-3.5 w-3.5 text-white/40" />
                        ) : (
                          <span className="text-[11px] text-white/50">Viewed</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : isLive && watchParty.roomCode ? (
          /* Active Live Watch-Party Room */
          <div className="flex flex-col items-center space-y-4 text-center">
            {/* Live Status Card */}
            <div
              className="w-full rounded-xl border p-3.5 text-left"
              style={{
                backgroundColor: 'rgba(99, 209, 73, 0.10)',
                borderColor: 'rgba(99, 209, 73, 0.32)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: theme.colors.statusGain }}
                  />
                  <span className="text-[13px] font-semibold text-[#c9f5be]">
                    {watchParty.mode === 'host' ? 'Hosting live room' : 'Joined live room'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-0.5 text-xs font-semibold text-[#c9f5be]">
                  <Users className="h-3.5 w-3.5" />
                  {watchParty.watcherCount} watching
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-2">
                <p className="font-num text-2xl font-bold tracking-[0.18em] text-[#edeae4]">
                  {watchParty.roomCode}
                </p>
                <p className="text-xs text-white/65">
                  {watchParty.mode === 'host'
                    ? 'Your beat steps sync everyone live'
                    : watchParty.followHost
                    ? 'Auto-following host'
                    : 'Paused (browsing solo)'}
                </p>
              </div>
            </div>

            {/* Guest Follow-Host Toggle */}
            {watchParty.mode === 'guest' && (
              <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#edeae4]">Follow Host</p>
                  <p className="truncate text-xs text-white/60">
                    {watchParty.followHost
                      ? 'Automatically advances with the host'
                      : hostBeat
                      ? `Host is at Day ${hostBeat.dayNumber} • ${hostBeat.spoilerSafeTitle}`
                      : 'Toggle on to snap back to host'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={watchParty.followHost}
                  onClick={() => watchParty.setFollowHost(!watchParty.followHost)}
                  className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors"
                  style={{
                    backgroundColor: watchParty.followHost
                      ? theme.colors.statusGain
                      : 'rgba(255, 255, 255, 0.16)',
                  }}
                >
                  <span
                    className={`inline-block h-5 w-5 transform rounded-full transition-transform ${
                      watchParty.followHost
                        ? 'translate-x-6 bg-[#18181a]'
                        : 'translate-x-1 bg-white'
                    }`}
                  />
                </button>
              </div>
            )}

            {/* Scannable Live Room QR */}
            <div className="rounded-xl border border-white/15 bg-white p-3.5">
              <QRCodeSVG
                value={shareUrl}
                size={172}
                bgColor="#ffffff"
                fgColor="#18181a"
                level="M"
              />
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-[#18181a] transition-colors hover:brightness-110 active:scale-[0.99]"
              style={{ backgroundColor: theme.colors.accentGoldStrong }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied Live Room Link
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Live Watch-Party Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void watchParty.leaveRoom()}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 text-xs font-semibold text-white/75 transition-colors hover:bg-white/10 active:scale-[0.99]"
            >
              <LogOut className="h-3.5 w-3.5" />
              {watchParty.mode === 'host' ? 'End Live Room' : 'Leave Live Room'}
            </button>
          </div>
        ) : (
          /* Idle: Start or Join a Live Room + Static QR Fallback */
          <div className="space-y-4">
            {/* Live Watch Party Card */}
            <div className="space-y-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: 'rgba(235, 183, 78, 0.16)' }}
                >
                  <Radio className="h-5 w-5" style={{ color: theme.colors.accentGold }} />
                </div>
                <div className="min-w-0">
                  <p className="font-serif-display text-base font-semibold text-[#edeae4]">
                    Live Watch-Party Room
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                    One host steps through beats while everyone&apos;s phones stay synced live — zero
                    spoilers, zero drift.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={watchParty.isLoading}
                onClick={() => void watchParty.createRoom(selectedBeatIndex)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-[#18181a] transition-colors hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
                style={{ backgroundColor: theme.colors.accentGoldStrong }}
              >
                {watchParty.isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Radio className="h-4 w-4" />
                )}
                Start Live Room (Host)
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-white/45">
                  or join with code
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <form onSubmit={handleJoinSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={joinCodeInput}
                  onChange={(e) => {
                    setJoinCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                    if (watchParty.error) watchParty.clearError();
                  }}
                  maxLength={6}
                  placeholder="Room code (e.g. DP7K)"
                  aria-label="4-letter room code"
                  className="min-h-[48px] min-w-0 flex-1 rounded-xl border border-white/12 bg-black/35 px-3.5 text-sm font-semibold tracking-widest text-[#edeae4] placeholder:font-normal placeholder:tracking-normal placeholder:text-white/40 focus:border-[#ebb74e] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={watchParty.isLoading || joinCodeInput.trim().length < 3}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-5 text-sm font-semibold text-[#edeae4] transition-colors hover:bg-white/15 active:scale-95 disabled:opacity-45"
                >
                  Join
                </button>
              </form>

              {watchParty.error && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#ff7584]/30 bg-[#440e14]/70 px-3 py-2 text-xs text-[#ff9aa6]"
                >
                  {watchParty.error}
                </p>
              )}
            </div>

            {/* Static Snapshot QR Fallback */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
              <button
                type="button"
                onClick={() => setShowStaticQr((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 text-left"
              >
                <div className="flex items-center gap-2">
                  <QrCode className="h-4 w-4 text-white/60" />
                  <span className="text-xs font-semibold text-white/80">
                    Static Snapshot Link (Day {currentBeat.dayNumber} • Ep.{' '}
                    {currentBeat.episodeNumber})
                  </span>
                </div>
                <span className="text-xs text-white/50">{showStaticQr ? 'Hide' : 'Show QR'}</span>
              </button>

              {showStaticQr && (
                <div className="mt-3 flex flex-col items-center space-y-3 border-t border-white/10 pt-3.5 text-center">
                  <div className="rounded-xl border border-white/15 bg-white p-3">
                    <QRCodeSVG
                      value={shareUrl}
                      size={156}
                      bgColor="#ffffff"
                      fgColor="#18181a"
                      level="M"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.07] px-4 text-xs font-semibold text-[#edeae4] hover:bg-white/12"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5"
                          style={{ color: theme.colors.statusGain }}
                        />
                        Copied Snapshot Link
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Static Beat Link
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
