import { useEffect, useRef, useState } from 'react';
import { ArrowDownUp, BookOpen } from 'lucide-react';
import { formatCurrency } from '../../config/theme';
import { usePersistedState } from '../../hooks/usePersistedState';
import type {
  BeatEvent,
  DerivedGameState,
  DerivedPlayerState,
  EpisodeBeat,
  GameExplainer,
  ShowTheme,
} from '../../types/models';
import { PieceDiamondIcon, PrisonBarsIcon } from '../icons/CustomIcons';
import { PlayerAvatar } from '../PlayerAvatar';

interface LogViewProps {
  theme: ShowTheme;
  beats: EpisodeBeat[];
  gameState: DerivedGameState;
  explainers: Record<string, GameExplainer>;
  isActive?: boolean;
  onOpenRules: (gameId: string) => void;
  onSelectPlayer: (playerState: DerivedPlayerState) => void;
}

export function LogView({
  theme,
  beats,
  gameState,
  explainers,
  isActive = true,
  onOpenRules,
  onSelectPlayer,
}: LogViewProps) {
  // Persist log sort preference across tab switches and reloads
  const [newestFirst, setNewestFirst] = usePersistedState<boolean>('dps_logNewestFirst', true);
  const activeBeatRef = useRef<HTMLDivElement | null>(null);
  const prevBeatIndexRef = useRef<number>(gameState.selectedBeatIndex);

  // Smoothly scroll the newly active beat card into view when scrubbing on the Log tab
  useEffect(() => {
    if (prevBeatIndexRef.current !== gameState.selectedBeatIndex) {
      prevBeatIndexRef.current = gameState.selectedBeatIndex;
      if (isActive) {
        activeBeatRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [gameState.selectedBeatIndex, isActive]);

  const visibleBeats = beats
    .slice(0, gameState.selectedBeatIndex + 1)
    .filter((beat) => !beat.inProgress || beat.id === gameState.currentBeat.id);

  // Precompute running pot after each beat in chronological order
  const potAfterBeatId: Record<string, number> = {};
  let runningPot = 0;
  for (const beat of visibleBeats) {
    for (const ev of beat.events) {
      if (ev.type === 'prize_match' && typeof ev.prizePotDelta === 'number') {
        runningPot += ev.prizePotDelta;
      }
    }
    potAfterBeatId[beat.id] = runningPot;
  }

  const orderedBeats = newestFirst ? [...visibleBeats].reverse() : visibleBeats;

  // Group into Day buckets preserving chosen sort order
  const days: { dayNumber: number; beats: EpisodeBeat[] }[] = [];
  for (const beat of orderedBeats) {
    const last = days[days.length - 1];
    if (!last || last.dayNumber !== beat.dayNumber) {
      days.push({ dayNumber: beat.dayNumber, beats: [beat] });
    } else {
      last.beats.push(beat);
    }
  }

  return (
    <section className="px-2.5 pt-2 pb-4" aria-label="Spoiler-safe update log">
      {/* Sort order bar */}
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-xs text-white/65">
          Showing {visibleBeats.length} beat{visibleBeats.length === 1 ? '' : 's'}
        </span>
        <button
          type="button"
          onClick={() => setNewestFirst((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 text-xs font-semibold text-[#f2d7a1] transition hover:bg-white/10"
        >
          <ArrowDownUp className="h-3.5 w-3.5" />
          <span>{newestFirst ? 'Newest First' : 'Chronological'}</span>
        </button>
      </div>

      {days.map((day) => (
        <div key={day.dayNumber} className="mb-5">
          <div className="my-2.5 flex items-center gap-3 px-1">
            <div className="h-px flex-1 bg-white/15" />
            <h2 className="font-serif-display text-[19px] font-semibold text-[#edeae4]">
              Day {day.dayNumber}
            </h2>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="flex flex-col gap-3">
            {day.beats.map((beat) => {
              const isCurrent = beat.id === gameState.currentBeat.id;
              const game = beat.activeGameId ? explainers[beat.activeGameId] : undefined;

              return (
                <div
                  key={beat.id}
                  ref={isCurrent ? activeBeatRef : undefined}
                  className={isCurrent ? 'ring-1 ring-[#ebb74e]/60 rounded-[18px] p-0.5 scroll-mt-24' : ''}
                >
                  {renderBeatCard(
                    beat,
                    game,
                    gameState,
                    theme,
                    potAfterBeatId[beat.id] ?? 0,
                    onOpenRules,
                    onSelectPlayer
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

function renderBeatCard(
  beat: EpisodeBeat,
  game: GameExplainer | undefined,
  gameState: DerivedGameState,
  theme: ShowTheme,
  potAfterBeat: number,
  onOpenRules: (gameId: string) => void,
  onSelectPlayer: (playerState: DerivedPlayerState) => void
) {
  if (beat.inProgress) {
    return (
      <div
        className="flex flex-col gap-2.5 rounded-[12px] border border-dashed border-[#9c4dcc]/50 p-3" /* taste-skill-ignore: show brand plum */
        style={{ backgroundColor: theme.colors.accentPurpleSurface }}
      >
        <div className="flex items-center justify-between gap-2 rounded-full bg-white/10 pl-3.5 pr-1 py-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-serif-display text-[12px] font-light text-white/80 whitespace-nowrap">
              {game?.matchType ?? 'Match'}
            </span>
            <span className="font-serif-display truncate text-[14px] font-semibold text-[#edeae4]">
              {game?.title ?? beat.chapterTitle}
            </span>
          </div>
          {game && (
            <button
              type="button"
              onClick={() => onOpenRules(game.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-black/35 px-3.5 text-xs font-semibold text-[#f2d7a1] hover:bg-black/55"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Rules
            </button>
          )}
        </div>

        <div className="rounded-xl bg-black/25 px-4 py-3.5 text-center">
          <p className="text-sm font-semibold text-[#f2d7a1]">Match In Progress — Spoiler-Safe</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-white/75">
            Outcomes and Piece changes stay hidden while you watch. Tap <strong>Next (&gt;)</strong>{' '}
            once the game finishes to reveal results.
          </p>
        </div>
      </div>
    );
  }

  if (beat.cardCategory === 'trade') {
    return (
      <div className="flex flex-col gap-2.5">
        {beat.events.map((ev) => (
          <TradeCard
            key={ev.id}
            event={ev}
            gameState={gameState}
            theme={theme}
            onSelectPlayer={onSelectPlayer}
          />
        ))}
      </div>
    );
  }

  if (beat.cardCategory === 'snapshot') {
    const snapshot = gameState.snapshotsByBeatId[beat.id];
    const snapshotPlayers = gameState.players.filter((entry) => {
      if (!snapshot) return !entry.isEliminated;
      const snap = snapshot[entry.player.id];
      return snap && (!snap.isEliminated || entry.eliminatedAtBeatId?.startsWith(`d${beat.dayNumber}-`));
    });

    return (
      <div
        className="rounded-[16px] border p-3"
        style={{
          borderColor: 'rgba(235, 183, 78, 0.5)',
          backgroundColor: '#222226',
        }}
      >
        <p className="mb-3 text-center text-[12px] font-medium text-[#edeae4]/80">
          {beat.events[0]?.label || 'Post Main Match piece counts'}
        </p>
        {/* 4-column named grid for 2-second glanceability */}
        <div className="grid grid-cols-4 gap-y-2.5 gap-x-1.5">
          {snapshotPlayers.map((entry) => {
            const { player } = entry;
            const snap = snapshot?.[player.id];
            const count = snap?.pieces ?? 0;
            const elim = snap?.isEliminated ?? false;
            return (
              <button
                key={player.id}
                type="button"
                onClick={() => onSelectPlayer(entry)}
                aria-label={`Inspect ${player.shortName}`}
                className="flex flex-col items-center gap-1 rounded-xl p-1 text-center transition hover:bg-white/10 active:scale-95"
              >
                <PlayerAvatar player={player} size="sm" isEliminated={elim} />
                <span
                  className="max-w-full truncate text-[11px] font-medium leading-tight"
                  style={{ color: elim ? theme.colors.statusEliminated : '#edeae4' }}
                >
                  {player.shortName}
                </span>
                <div className="flex items-center gap-1">
                  <PieceDiamondIcon className="h-3 w-3" muted={elim} />
                  <span
                    className={`font-num text-xs font-semibold ${
                      elim ? 'text-white/55' : 'text-[#f2d7a1]'
                    }`}
                  >
                    {count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (beat.cardCategory === 'prison') {
    return (
      <div className="flex flex-col gap-1.5 rounded-[16px] border border-white/10 bg-[#242428] p-2.5">
        <div className="mb-0.5 flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-1.5">
          <PrisonBarsIcon className="h-4 w-4" />
          <span className="font-serif-display text-[14px] font-semibold text-[#edeae4]">Prison</span>
        </div>
        {beat.events.map((ev) => (
          <EventRows
            key={ev.id}
            event={ev}
            gameState={gameState}
            theme={theme}
            onSelectPlayer={onSelectPlayer}
          />
        ))}
      </div>
    );
  }

  const hasPrizeEvent = beat.events.some((e) => e.type === 'prize_match');
  const prizeAdded = beat.events.reduce(
    (sum, e) => (e.type === 'prize_match' && typeof e.prizePotDelta === 'number' ? sum + e.prizePotDelta : sum),
    0
  );
  const tradeEvents = beat.events.filter((e) => e.type === 'trade');
  const mainEvents = beat.events.filter((e) => e.type !== 'trade');

  return (
    <div className="flex flex-col gap-2.5">
      <div
        className="flex flex-col gap-1.5 rounded-[16px] border border-white/12 p-2.5"
        style={{ backgroundColor: theme.colors.accentPurpleSurface }}
      >
        <div className="mb-0.5 flex items-center justify-between gap-2 rounded-full bg-white/10 pl-3.5 pr-1 py-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-serif-display text-[12px] font-light text-white/80 whitespace-nowrap">
              {game?.matchType ?? (beat.cardCategory === 'prize' ? 'Prize Match' : 'Main Match')}
            </span>
            <span className="font-serif-display truncate text-[14px] font-semibold text-[#edeae4]">
              {game?.title ?? beat.chapterTitle}
            </span>
          </div>
          {game && (
            <button
              type="button"
              onClick={() => onOpenRules(game.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-black/35 px-3.5 text-xs font-semibold text-[#f2d7a1] hover:bg-black/55"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Rules
            </button>
          )}
        </div>

        {mainEvents.map((ev) => (
          <EventRows
            key={ev.id}
            event={ev}
            gameState={gameState}
            theme={theme}
            onSelectPlayer={onSelectPlayer}
          />
        ))}
      </div>

      {hasPrizeEvent && (
        <div
          className="flex items-center justify-between rounded-[14px] border border-white/[0.08] px-4 py-2.5"
          style={{ backgroundColor: theme.colors.bgPotCard }}
        >
          <span className="font-serif-display text-xs text-white/75">Current Grand Prize</span>
          <ScrollCountUpCurrency
            from={Math.max(0, potAfterBeat - prizeAdded)}
            to={potAfterBeat}
            theme={theme}
            className="font-num text-lg font-semibold text-[#edeae4]"
            highlightGold={prizeAdded > 0}
          />
        </div>
      )}

      {tradeEvents.map((ev) => (
        <TradeCard
          key={ev.id}
          event={ev}
          gameState={gameState}
          theme={theme}
          onSelectPlayer={onSelectPlayer}
        />
      ))}
    </div>
  );
}

function TradeCard({
  event,
  gameState,
  theme,
  onSelectPlayer,
}: {
  event: BeatEvent;
  gameState: DerivedGameState;
  theme: ShowTheme;
  onSelectPlayer: (playerState: DerivedPlayerState) => void;
}) {
  const fromEntry = event.fromPlayerId ? gameState.playersById[event.fromPlayerId] : undefined;
  const toEntry = event.toPlayerId ? gameState.playersById[event.toPlayerId] : undefined;
  if (!fromEntry || !toEntry) return null;

  return (
    <div
      className="flex flex-col gap-1.5 rounded-[16px] border p-2"
      style={{
        borderColor: theme.colors.accentGoldStrong,
        backgroundColor: '#222226',
      }}
    >
      <button
        type="button"
        onClick={() => onSelectPlayer(fromEntry)}
        className="flex min-h-[44px] w-full items-center gap-3 rounded-full pr-4 text-left transition-opacity hover:opacity-95 active:scale-[0.99]"
        style={{
          /* taste-skill-ignore: directional gold ribbon differentiates Trade cards from pill-heavy Log rows */
          backgroundImage:
            'linear-gradient(96deg, rgba(196, 168, 112, 0.52) 0%, rgba(169, 118, 16, 0) 78%)',
        }}
      >
        <PlayerAvatar player={fromEntry.player} size="sm" />
        <span className="font-serif-display text-[14px] font-semibold text-[#edeae4]">
          {fromEntry.player.shortName}
        </span>
      </button>

      <div className="flex items-center justify-center gap-2 py-0.5 text-[12px] text-[#edeae4]/90">
        <span>has transferred</span>
        <span className="inline-flex items-center gap-1">
          <PieceDiamondIcon className="h-3.5 w-3.5" />
          <span className="font-num text-[18px] font-semibold leading-none text-[#edeae4]">
            {Math.abs(event.pieceDelta ?? 1)}
          </span>
        </span>
        <span>to</span>
      </div>

      <button
        type="button"
        onClick={() => onSelectPlayer(toEntry)}
        className="flex min-h-[44px] w-full items-center justify-end gap-3 rounded-full pl-4 text-right transition-opacity hover:opacity-95 active:scale-[0.99]"
        style={{
          /* taste-skill-ignore: directional gold ribbon differentiates Trade cards from pill-heavy Log rows */
          backgroundImage:
            'linear-gradient(-90deg, rgba(196, 168, 112, 0.52) 0%, rgba(169, 118, 16, 0) 78%)',
        }}
      >
        <span className="font-serif-display text-[14px] font-semibold text-[#edeae4]">
          {toEntry.player.shortName}
        </span>
        <PlayerAvatar player={toEntry.player} size="sm" />
      </button>
    </div>
  );
}

function EventRows({
  event,
  gameState,
  theme,
  onSelectPlayer,
}: {
  event: BeatEvent;
  gameState: DerivedGameState;
  theme: ShowTheme;
  onSelectPlayer: (playerState: DerivedPlayerState) => void;
}) {
  if (event.type === 'prize_match') {
    const added = event.prizePotDelta ?? 0;
    return (
      <div className="rounded-xl bg-black/25 px-3.5 py-2.5 text-center">
        <p className="text-[13.5px] leading-snug text-[#edeae4]/90">{event.detail}</p>
        {added > 0 && (
          <ScrollCountUpCurrency
            from={0}
            to={added}
            prefix="+"
            theme={theme}
            className="mt-1 block font-num text-lg font-semibold"
            color={theme.colors.statusGain}
          />
        )}
      </div>
    );
  }

  const playerIds = event.playerIds ?? [];
  return (
    <>
      {event.sectionHeading && (
        <p className="mt-1 px-1 text-[11px] font-semibold tracking-wide text-white/65 uppercase">
          {event.sectionHeading}
        </p>
      )}
      {playerIds.map((pid) => {
        const entry = gameState.playersById[pid];
        if (!entry) return null;
        const { player } = entry;

        if (event.type === 'elimination') {
          return (
            <button
              key={`${event.id}-${pid}`}
              type="button"
              onClick={() => onSelectPlayer(entry)}
              className="flex min-h-[44px] w-full items-center gap-3.5 rounded-full border border-[#ff7584]/25 pr-4 text-left transition hover:brightness-115 active:scale-[0.99]"
              style={{ backgroundColor: theme.colors.statusEliminatedPillBg }}
            >
              <PlayerAvatar player={player} size="sm" isEliminated />
              <div className="flex flex-col leading-tight">
                <span className="font-serif-display text-[15px] font-semibold text-[#edeae4]">
                  {player.shortName}
                </span>
                <span
                  className="text-[13px] font-medium"
                  style={{ color: theme.colors.statusEliminated }}
                >
                  {event.label}
                </span>
              </div>
            </button>
          );
        }

        if (event.type === 'prison') {
          return (
            <button
              key={`${event.id}-${pid}`}
              type="button"
              onClick={() => onSelectPlayer(entry)}
              className="flex min-h-[44px] w-full items-center gap-3.5 rounded-full pr-3 text-left transition hover:bg-white/[0.06] active:scale-[0.99]"
            >
              <PlayerAvatar player={player} size="sm" />
              <div className="flex flex-col leading-tight">
                <span className="font-serif-display text-[15px] font-semibold text-[#edeae4]">
                  {player.shortName}
                </span>
                <span className="text-[13px] text-[#edeae4]/85">{event.label}</span>
              </div>
            </button>
          );
        }

        if (event.type === 'spend') {
          return (
            <button
              key={`${event.id}-${pid}`}
              type="button"
              onClick={() => onSelectPlayer(entry)}
              className="flex min-h-[44px] w-full items-center gap-3.5 rounded-full pr-3 text-left transition hover:bg-white/[0.06] active:scale-[0.99]"
            >
              <PlayerAvatar player={player} size="sm" />
              <div className="flex flex-col leading-tight">
                <span className="font-serif-display text-[15px] font-semibold text-[#edeae4]">
                  {player.shortName}
                </span>
                <div className="flex items-center gap-1.5 text-[13px] text-[#edeae4]/90">
                  <span>spends</span>
                  <span className="inline-flex items-center gap-1">
                    <PieceDiamondIcon className="h-3.5 w-3.5" />
                    <span className="font-num text-[18px] font-semibold leading-none text-[#edeae4]">
                      {Math.abs(event.pieceDelta ?? 1)}
                    </span>
                  </span>
                  <span className="text-white/75">{event.detail || 'for an advantage'}</span>
                </div>
              </div>
            </button>
          );
        }

        const delta = event.pieceDelta ?? 0;
        const isGain = delta >= 0;
        return (
          <button
            key={`${event.id}-${pid}`}
            type="button"
            onClick={() => onSelectPlayer(entry)}
            className="flex min-h-[44px] w-full items-center gap-3.5 rounded-full pr-3 text-left transition hover:bg-white/[0.06] active:scale-[0.99]"
          >
            <PlayerAvatar player={player} size="sm" />
            <div className="flex flex-col leading-tight">
              <span className="font-serif-display text-[15px] font-semibold text-[#edeae4]">
                {player.shortName}
              </span>
              <div className="flex items-center gap-1.5 text-[13px]">
                <span style={{ color: isGain ? theme.colors.statusGain : theme.colors.statusLoss }}>
                  {isGain ? 'gains' : 'loses'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <PieceDiamondIcon className="h-3.5 w-3.5" />
                  <span className="font-num text-[18px] font-semibold leading-none text-[#edeae4]">
                    {Math.abs(delta)}
                  </span>
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </>
  );
}

function ScrollCountUpCurrency({
  from,
  to,
  prefix = '',
  theme,
  className = '',
  color,
  highlightGold = false,
}: {
  from: number;
  to: number;
  prefix?: string;
  theme: ShowTheme;
  className?: string;
  color?: string;
  highlightGold?: boolean;
}) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const [displayed, setDisplayed] = useState(from === to ? to : from);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (from === to) {
      setDisplayed(to);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(to);
      return;
    }

    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplayed(to);
      return;
    }

    let rafId = 0;
    const startRoll = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setIsAnimating(true);

      const durationMs = 880;
      const startTime = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        const raw = from + (to - from) * eased;
        const stepped = t >= 1 ? to : Math.round(raw / 1_000_000) * 1_000_000;
        setDisplayed(stepped);
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setIsAnimating(false);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startRoll();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [from, to]);

  return (
    <span
      ref={elRef}
      className={`${className} ${highlightGold && isAnimating ? 'animate-pot-gold' : ''}`}
      style={color ? { color } : undefined}
    >
      {prefix}
      {formatCurrency(displayed, theme)}
    </span>
  );
}
