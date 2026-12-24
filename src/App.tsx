import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { BottomNavBar } from './components/layout/BottomNavBar';
import { ChapterBeatBar } from './components/layout/ChapterBeatBar';
import { BeatPickerSheet } from './components/modals/BeatPickerSheet';
import { PlayerDetailSheet } from './components/modals/PlayerDetailSheet';
import { RulesDrawer } from './components/modals/RulesDrawer';
import { SyncWatchPartyModal } from './components/modals/SyncWatchPartyModal';
import { LogView } from './components/views/LogView';
import { PiecesView } from './components/views/PiecesView';
import { PlayersView } from './components/views/PlayersView';
import { dataRepository } from './data/dataRepository';
import { deriveGameState } from './engine/deriveGameState';
import { usePersistedState } from './hooks/usePersistedState';
import { useWatchParty } from './hooks/useWatchParty';
import type { ActiveTab, RulesDepthMode } from './types/models';
import { parseSyncUrlParams } from './utils/syncTimecodes';

export function App() {
  const theme = useMemo(() => dataRepository.getTheme(), []);
  const players = useMemo(() => dataRepository.getPlayers(), []);
  const beats = useMemo(() => dataRepository.getEpisodeBeats(), []);
  const explainersMap = useMemo(() => {
    const map: Record<string, NonNullable<ReturnType<typeof dataRepository.getGameExplainer>>> = {};
    for (const ex of dataRepository.getAllGameExplainers()) {
      map[ex.id] = ex;
    }
    return map;
  }, []);

  const [selectedBeatIndex, setSelectedBeatIndex] = usePersistedState<number>(
    'dps_selectedBeatIndex',
    0
  );
  const [activeOnly, setActiveOnly] = usePersistedState<boolean>('dps_activeOnly', false);
  const [rulesDepthMode, setRulesDepthMode] = usePersistedState<RulesDepthMode>(
    'dps_rulesDepthMode',
    'quick'
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('players');
  const [tabDirection, setTabDirection] = useState<'none' | 'left' | 'right'>('none');
  const [beatPickerOpen, setBeatPickerOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [activeRulesGameId, setActiveRulesGameId] = useState<string | null>(null);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // P0 Undo Jump toast state (with swipe-to-dismiss tracking)
  const [undoTargetIndex, setUndoTargetIndex] = useState<number | null>(null);
  const [toastDrag, setToastDrag] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [toastDragging, setToastDragging] = useState(false);
  const [toastDismissDir, setToastDismissDir] = useState<'left' | 'right' | 'down' | null>(null);
  const toastStartRef = useRef<{ x: number; y: number } | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const toastExitTimerRef = useRef<number | null>(null);

  const dismissToastNow = useCallback(() => {
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    if (toastExitTimerRef.current) window.clearTimeout(toastExitTimerRef.current);
    setUndoTargetIndex(null);
    setToastDrag({ x: 0, y: 0 });
    setToastDragging(false);
    setToastDismissDir(null);
  }, []);

  const dismissToastWithFling = useCallback(
    (dir: 'left' | 'right' | 'down') => {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(6);
      }
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
      setToastDragging(false);
      setToastDismissDir(dir);
      if (toastExitTimerRef.current) window.clearTimeout(toastExitTimerRef.current);
      toastExitTimerRef.current = window.setTimeout(() => {
        setUndoTargetIndex(null);
        setToastDrag({ x: 0, y: 0 });
        setToastDismissDir(null);
      }, 190);
    },
    []
  );

  const handleToastTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1 || toastDismissDir) return;
    toastStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setToastDragging(true);
  };

  const handleToastTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!toastStartRef.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - toastStartRef.current.x;
    const dy = Math.max(0, e.touches[0].clientY - toastStartRef.current.y);
    setToastDrag({ x: dx, y: dy });
  };

  const handleToastTouchEnd = () => {
    if (!toastStartRef.current) return;
    toastStartRef.current = null;
    if (Math.abs(toastDrag.x) > 64) {
      dismissToastWithFling(toastDrag.x > 0 ? 'right' : 'left');
    } else if (toastDrag.y > 36) {
      dismissToastWithFling('down');
    } else {
      setToastDragging(false);
      setToastDrag({ x: 0, y: 0 });
    }
  };

  const handleRemoteBeatChange = useCallback(
    (remoteBeatIndex: number) => {
      setUndoTargetIndex(null);
      setSelectedBeatIndex(remoteBeatIndex);
    },
    [setSelectedBeatIndex]
  );

  const watchParty = useWatchParty({
    currentBeatIndex: selectedBeatIndex,
    totalBeats: beats.length,
    onRemoteBeatChange: handleRemoteBeatChange,
  });

  // Hydrate from Watch-Party URL params (?room=CODE or ?beat=X) once on first load
  const hydratedUrlRef = useRef(false);
  useEffect(() => {
    if (hydratedUrlRef.current) return;
    hydratedUrlRef.current = true;
    const parsed = parseSyncUrlParams(beats.length);
    if (!parsed) return;
    if (parsed.roomCode) {
      void watchParty.joinRoom(parsed.roomCode);
    } else if (typeof parsed.beatIndex === 'number') {
      setSelectedBeatIndex(parsed.beatIndex);
    }
  }, [beats.length, setSelectedBeatIndex, watchParty]);

  const handleSelectBeat = useCallback(
    (nextIndex: number) => {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(10);
      }
      if (nextIndex > selectedBeatIndex) {
        if (toastExitTimerRef.current) window.clearTimeout(toastExitTimerRef.current);
        setToastDismissDir(null);
        setToastDrag({ x: 0, y: 0 });
        setToastDragging(false);
        setUndoTargetIndex(selectedBeatIndex);
        if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
        undoTimerRef.current = window.setTimeout(() => setUndoTargetIndex(null), 8000);
      } else {
        dismissToastNow();
      }
      setSelectedBeatIndex(nextIndex);

      if (watchParty.mode === 'host') {
        watchParty.broadcastBeat(nextIndex);
      } else if (watchParty.mode === 'guest' && watchParty.followHost) {
        // Guest manually stepped away — pause auto-follow so polling doesn't yank them back
        watchParty.setFollowHost(false);
      }
    },
    [dismissToastNow, selectedBeatIndex, setSelectedBeatIndex, watchParty]
  );

  const tabOrder: ActiveTab[] = useMemo(() => ['players', 'pieces', 'log'], []);
  const tabLabels: Record<ActiveTab, string> = useMemo(
    () => ({ players: 'Players', pieces: 'Pieces', log: 'Log' }),
    []
  );

  const handleChangeTab = useCallback(
    (tab: ActiveTab) => {
      if (tab === activeTab) return;
      const fromIdx = tabOrder.indexOf(activeTab);
      const toIdx = tabOrder.indexOf(tab);
      setTabDirection(toIdx > fromIdx ? 'right' : 'left');
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [activeTab, tabOrder]
  );

  // Horizontal swipe between Players <-> Pieces <-> Log with live drag feedback
  const swipeStartRef = useRef<{ x: number; y: number; axis: 'h' | 'v' | null } | null>(null);
  const [swipeDragX, setSwipeDragX] = useState(0);
  const [isSwipingTab, setIsSwipingTab] = useState(false);

  const handleMainTouchStart = (e: TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) return;
    if (beatPickerOpen || syncModalOpen || activeRulesGameId || selectedPlayerId) return;
    swipeStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: null };
  };

  const handleMainTouchMove = (e: TouchEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    if (!start || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - start.x;
    const dy = e.touches[0].clientY - start.y;

    if (!start.axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      start.axis = Math.abs(dx) > Math.abs(dy) * 1.35 ? 'h' : 'v';
    }

    if (start.axis !== 'h') return;

    const idx = tabOrder.indexOf(activeTab);
    const hasNeighbor = (dx < 0 && idx < tabOrder.length - 1) || (dx > 0 && idx > 0);
    setIsSwipingTab(true);
    if (hasNeighbor) {
      const clamped = Math.max(-92, Math.min(92, dx * 0.44));
      setSwipeDragX(clamped);
    } else {
      // Gentle rubber-band at edges
      const clamped = Math.max(-22, Math.min(22, dx * 0.14));
      setSwipeDragX(clamped);
    }
  };

  const handleMainTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    setIsSwipingTab(false);
    setSwipeDragX(0);

    if (!start || start.axis !== 'h' || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - start.x;
    if (Math.abs(dx) < 56) return;

    const idx = tabOrder.indexOf(activeTab);
    if (dx < 0 && idx < tabOrder.length - 1) {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(8);
      handleChangeTab(tabOrder[idx + 1]);
    } else if (dx > 0 && idx > 0) {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate(8);
      handleChangeTab(tabOrder[idx - 1]);
    }
  };

  const handleMainTouchCancel = () => {
    swipeStartRef.current = null;
    setIsSwipingTab(false);
    setSwipeDragX(0);
  };

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
      if (toastExitTimerRef.current) window.clearTimeout(toastExitTimerRef.current);
    };
  }, []);

  const gameState = useMemo(
    () => deriveGameState(players, beats, selectedBeatIndex),
    [players, beats, selectedBeatIndex]
  );

  const currentBeatGame = gameState.currentBeat.activeGameId
    ? explainersMap[gameState.currentBeat.activeGameId]
    : undefined;

  const openRulesGame = activeRulesGameId ? explainersMap[activeRulesGameId] ?? null : null;
  const selectedPlayerState = selectedPlayerId
    ? gameState.playersById[selectedPlayerId] ?? null
    : null;

  return (
    <div className="min-h-dvh w-full bg-[#111113]">
      <div
        className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col shadow-2xl shadow-black/60"
        style={{ backgroundColor: theme.colors.bgBase }}
      >
        <h1 className="sr-only">
          {theme.showTitle} ({theme.seasonLabel}) — Second-Screen Companion
        </h1>

        <ChapterBeatBar
          theme={theme}
          currentBeat={gameState.currentBeat}
          selectedBeatIndex={gameState.selectedBeatIndex}
          players={gameState.players}
          currentGame={currentBeatGame}
          watchParty={watchParty}
          onOpenRules={(gameId) => setActiveRulesGameId(gameId)}
          onOpenWatchParty={() => setSyncModalOpen(true)}
          onJumpToPieces={() => handleChangeTab('pieces')}
        />

        <main
          className="relative flex-1 overflow-x-clip pb-36 touch-pan-y"
          onTouchStart={handleMainTouchStart}
          onTouchMove={handleMainTouchMove}
          onTouchEnd={handleMainTouchEnd}
          onTouchCancel={handleMainTouchCancel}
        >
          {/* Edge Swipe Peek Pill — shows target tab while dragging horizontally */}
          {isSwipingTab && Math.abs(swipeDragX) > 14 && (() => {
            const idx = tabOrder.indexOf(activeTab);
            const targetTab =
              swipeDragX < 0 ? tabOrder[idx + 1] : swipeDragX > 0 ? tabOrder[idx - 1] : undefined;
            if (!targetTab) return null;
            const ready = Math.abs(swipeDragX) >= 24;
            const fromRight = swipeDragX < 0;
            return (
              <div
                aria-hidden="true"
                className={`pointer-events-none fixed top-1/2 z-40 flex -translate-y-1/2 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-lg transition-colors ${
                  fromRight ? 'right-3' : 'left-3'
                }`}
                style={{
                  backgroundColor: ready ? theme.colors.accentGoldStrong : 'rgba(36, 36, 40, 0.94)',
                  borderColor: ready ? theme.colors.accentGold : 'rgba(255, 255, 255, 0.16)',
                  color: ready ? '#18181a' : '#edeae4',
                }}
              >
                {!fromRight && <ChevronLeft className="h-3.5 w-3.5" />}
                <span>{tabLabels[targetTab]}</span>
                {fromRight && <ChevronRight className="h-3.5 w-3.5" />}
              </div>
            );
          })()}

          <div
            style={{
              transform: swipeDragX !== 0 ? `translateX(${swipeDragX}px)` : undefined,
              transition: isSwipingTab
                ? 'none'
                : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              key={activeTab}
              className={
                tabDirection === 'right'
                  ? 'animate-tab-from-right'
                  : tabDirection === 'left'
                  ? 'animate-tab-from-left'
                  : 'animate-tab-in'
              }
            >
            {activeTab === 'players' && (
              <PlayersView
                theme={theme}
                gameState={gameState}
                activeOnly={activeOnly}
                onToggleActiveOnly={() => setActiveOnly((prev) => !prev)}
                onSelectPlayer={(entry) => setSelectedPlayerId(entry.player.id)}
              />
            )}

            {activeTab === 'pieces' && (
              <PiecesView
                theme={theme}
                gameState={gameState}
                activeOnly={activeOnly}
                onToggleActiveOnly={() => setActiveOnly((prev) => !prev)}
                onSelectPlayer={(entry) => setSelectedPlayerId(entry.player.id)}
              />
            )}

            {activeTab === 'log' && (
              <LogView
                theme={theme}
                beats={beats}
                gameState={gameState}
                explainers={explainersMap}
                onOpenRules={(gameId) => setActiveRulesGameId(gameId)}
                onSelectPlayer={(entry) => setSelectedPlayerId(entry.player.id)}
              />
            )}
            </div>
          </div>
        </main>

        {/* P0 Swipe-to-Dismiss Undo Jump Toast anchored above the thumb-zone Beat Dock */}
        {undoTargetIndex !== null && (
          <div
            role="status"
            aria-live="polite"
            onTouchStart={handleToastTouchStart}
            onTouchMove={handleToastTouchMove}
            onTouchEnd={handleToastTouchEnd}
            onTouchCancel={handleToastTouchEnd}
            className={`${
              !toastDragging && !toastDismissDir && toastDrag.x === 0 && toastDrag.y === 0
                ? 'animate-toast-in'
                : ''
            } fixed bottom-[130px] left-1/2 z-40 flex w-[calc(100%-24px)] max-w-[406px] touch-none select-none items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#26262b] px-3.5 py-2 shadow-lg`}
            style={{
              transform:
                toastDismissDir === 'left'
                  ? 'translate(-170%, 0)'
                  : toastDismissDir === 'right'
                  ? 'translate(70%, 0)'
                  : toastDismissDir === 'down'
                  ? 'translate(-50%, 56px)'
                  : `translate(calc(-50% + ${toastDrag.x}px), ${toastDrag.y}px)`,
              opacity: toastDismissDir
                ? 0
                : Math.max(
                    0.18,
                    1 - Math.max(Math.abs(toastDrag.x) / 145, toastDrag.y / 72)
                  ),
              transition: toastDragging
                ? 'none'
                : 'transform 190ms cubic-bezier(0.22, 1, 0.36, 1), opacity 190ms ease-out',
            }}
          >
            <div className="min-w-0 flex-1">
              <span className="block truncate text-xs text-[#edeae4]">
                Moved to <strong>{gameState.currentBeat.chapterTitle}</strong>
              </span>
              <span className="block text-[11px] text-white/45">Swipe away to dismiss</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedBeatIndex(undoTargetIndex);
                if (watchParty.mode === 'host') {
                  watchParty.broadcastBeat(undoTargetIndex);
                }
                dismissToastNow();
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg bg-[#ebb74e]/15 px-3 text-xs font-bold text-[#f2d7a1] hover:bg-[#ebb74e]/25 active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Undo
            </button>
          </div>
        )}

        <BottomNavBar
          theme={theme}
          activeTab={activeTab}
          beats={beats}
          selectedBeatIndex={gameState.selectedBeatIndex}
          onChangeTab={handleChangeTab}
          onSelectBeat={handleSelectBeat}
          onOpenBeatPicker={() => setBeatPickerOpen(true)}
        />

        <BeatPickerSheet
          isOpen={beatPickerOpen}
          theme={theme}
          beats={beats}
          selectedBeatIndex={gameState.selectedBeatIndex}
          onSelectBeat={handleSelectBeat}
          onClose={() => setBeatPickerOpen(false)}
        />

        <SyncWatchPartyModal
          isOpen={syncModalOpen}
          theme={theme}
          beats={beats}
          selectedBeatIndex={gameState.selectedBeatIndex}
          watchParty={watchParty}
          onJumpToBeat={handleSelectBeat}
          onClose={() => setSyncModalOpen(false)}
        />

        <RulesDrawer
          game={openRulesGame}
          theme={theme}
          rulesDepthMode={rulesDepthMode}
          onChangeDepthMode={setRulesDepthMode}
          onClose={() => setActiveRulesGameId(null)}
        />

        <PlayerDetailSheet
          playerState={selectedPlayerState}
          theme={theme}
          onClose={() => setSelectedPlayerId(null)}
        />
      </div>
    </div>
  );
}

export default App;
