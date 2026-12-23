import { useEffect, useRef, useState } from 'react';
import { Clock, X } from 'lucide-react';
import type { GameExplainer, RulesDepthMode, ShowTheme } from '../../types/models';
import { BottomSheet } from './BottomSheet';

interface RulesDrawerProps {
  game: GameExplainer | null;
  theme: ShowTheme;
  rulesDepthMode: RulesDepthMode;
  onChangeDepthMode: (mode: RulesDepthMode) => void;
  onClose: () => void;
}

const TONE_STYLES: Record<'gold' | 'crimson' | 'purple' | 'neutral', string> = {
  gold: 'bg-[#ebb74e]/15 text-[#f2d7a1] border-[#ebb74e]/40',
  crimson: 'bg-[#440e14]/85 text-[#ff7584] border-[#ff7584]/40',
  purple: 'bg-[#7d2eaf]/25 text-[#dec2f5] border-[#9c4dcc]/45', /* taste-skill-ignore: show brand plum */
  neutral: 'bg-white/10 text-[#edeae4] border-white/15',
};

export function RulesDrawer({
  game,
  theme,
  rulesDepthMode,
  onChangeDepthMode,
  onClose,
}: RulesDrawerProps) {
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const fullRulesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (game) {
      setSelectedChipId(game.mechanics[0]?.id ?? null);
    }
  }, [game]);

  const handleModeChange = (mode: RulesDepthMode) => {
    onChangeDepthMode(mode);
    if (mode === 'full') {
      requestAnimationFrame(() => {
        fullRulesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const activeChip = game
    ? game.mechanics.find((m) => m.id === selectedChipId) ?? game.mechanics[0]
    : undefined;

  return (
    <BottomSheet
      isOpen={Boolean(game)}
      labelledBy="rules-drawer-title"
      onClose={onClose}
      maxHeightClass="max-h-[86vh]"
    >
      {game && (
        <>
          <div className="flex items-start justify-between gap-2 border-b border-white/10 px-4 pt-1 pb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#7d2eaf]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#d8b4fe]">
                  {game.matchType}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-white/65">
                  <Clock className="h-3 w-3" />
                  {game.explainerTimecode}
                </span>
              </div>
              <h2
                id="rules-drawer-title"
                className="mt-1 font-serif-display text-xl font-semibold text-[#edeae4]"
              >
                {game.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close rules drawer"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/75 hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Accessible Quick | Full Tablist */}
          <div className="px-4 pt-3">
            <div
              role="tablist"
              aria-label="Rules depth mode"
              className="grid grid-cols-2 rounded-xl bg-black/35 p-1"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  handleModeChange(rulesDepthMode === 'quick' ? 'full' : 'quick');
                }
              }}
            >
              {(['quick', 'full'] as const).map((mode) => {
                const active = rulesDepthMode === mode;
                return (
                  <button
                    key={mode}
                    id={`rules-tab-${mode}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="rules-tabpanel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => handleModeChange(mode)}
                    className="min-h-[44px] rounded-lg text-xs font-semibold transition"
                    style={{
                      backgroundColor: active ? theme.colors.accentGoldStrong : 'transparent',
                      color: active ? '#18181a' : 'rgba(237,234,228,0.75)',
                    }}
                  >
                    {mode === 'quick' ? 'Quick Glance' : 'Full Rules'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Content */}
          <div
            id="rules-tabpanel"
            role="tabpanel"
            aria-labelledby={`rules-tab-${rulesDepthMode}`}
            className="overflow-y-auto px-4 py-4 pb-8 space-y-4"
          >
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="mb-1 text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                Objective
              </p>
              <p className="text-sm leading-relaxed text-[#edeae4]">{game.tldr}</p>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                Stakes
              </p>
              <div className="flex flex-wrap gap-2">
                {game.stakes.map((stake) => (
                  <span
                    key={stake.label}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${TONE_STYLES[stake.tone]}`}
                  >
                    {stake.label}
                  </span>
                ))}
              </div>
            </div>

            {game.mechanics.length > 0 && (
              <div>
                <p className="mb-2 text-[11px] font-semibold tracking-wider text-white/60 uppercase">
                  Key Mechanics (Tap to inspect)
                </p>
                <div className="flex flex-wrap gap-2">
                  {game.mechanics.map((chip) => {
                    const selected = activeChip?.id === chip.id;
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedChipId(chip.id)}
                        className={`min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition ${
                          selected
                            ? TONE_STYLES[chip.badgeTone]
                            : 'border-white/10 bg-white/[0.04] text-[#edeae4]/80 hover:bg-white/10'
                        }`}
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
                {activeChip && (
                  <div className="mt-2.5 rounded-xl border border-white/10 bg-[#161618] p-3.5 text-xs leading-relaxed text-[#edeae4]/90">
                    <span className="font-semibold text-[#edeae4]">{activeChip.label}: </span>
                    {activeChip.summary}
                  </div>
                )}
              </div>
            )}

            {rulesDepthMode === 'full' && (
              <div ref={fullRulesRef} className="space-y-3 pt-1">
                {game.fullRulesSections.map((section) => (
                  <div
                    key={section.heading}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <h3
                      className="mb-1.5 font-serif-display text-sm font-semibold"
                      style={{ color: theme.colors.accentGold }}
                    >
                      {section.heading}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#edeae4]/88">{section.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </BottomSheet>
  );
}
