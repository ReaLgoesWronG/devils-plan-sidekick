import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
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
  const [beatPickerOpen, setBeatPickerOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [activeRulesGameId, setActiveRulesGameId] = useState<string | null>(null);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // Hydrate from Watch-Party URL param (?beat=X) on first load
  useEffect(() => {
    const parsed = parseSyncUrlParams(beats.length);
    if (parsed && typeof parsed.beatIndex === 'number') {
      setSelectedBeatIndex(parsed.beatIndex);
    }
  }, [beats.length, setSelectedBeatIndex]);

  // P0 Undo Jump toast state for forward beat leaps
  const [undoTargetIndex, setUndoTargetIndex] = useState<number | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  const handleSelectBeat = useCallback(
    (nextIndex: number) => {
      if (nextIndex > selectedBeatIndex) {
        setUndoTargetIndex(selectedBeatIndex);
        if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
        undoTimerRef.current = window.setTimeout(() => setUndoTargetIndex(null), 8000);
      } else {
        setUndoTargetIndex(null);
      }
      setSelectedBeatIndex(nextIndex);
    },
    [selectedBeatIndex, setSelectedBeatIndex]
  );

  const handleChangeTab = useCallback((tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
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
          onOpenRules={(gameId) => setActiveRulesGameId(gameId)}
          onOpenWatchParty={() => setSyncModalOpen(true)}
        />

        <main className="flex-1 pb-36">
          <div key={activeTab} className="animate-tab-in">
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
        </main>

        {/* P0 Undo Jump Toast anchored above the thumb-zone Beat Dock */}
        {undoTargetIndex !== null && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-[126px] left-1/2 z-40 flex w-[calc(100%-24px)] max-w-[406px] -translate-x-1/2 items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#26262b] px-3.5 py-2 shadow-lg"
          >
            <span className="truncate text-xs text-[#edeae4]">
              Moved to <strong>{gameState.currentBeat.chapterTitle}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedBeatIndex(undoTargetIndex);
                setUndoTargetIndex(null);
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg bg-[#ebb74e]/15 px-3 text-xs font-bold text-[#f2d7a1] hover:bg-[#ebb74e]/25"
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
