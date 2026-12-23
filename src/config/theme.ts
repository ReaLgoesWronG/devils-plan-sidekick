import type { ShowTheme } from '../types/models';

export const DEVILS_PLAN_S1_THEME: ShowTheme = {
  showId: 'devils-plan-s1',
  showTitle: "The Devil's Plan",
  seasonLabel: 'Season 1',
  scoreUnitName: 'Piece',
  currencySymbol: '₩',
  colors: {
    bgBase: '#18181a',
    bgSurface: '#242428',
    bgSurfaceEliminated: '#1e1e22',
    bgNavBar: '#1f1f23',
    bgPotCard: '#242428',
    accentGold: '#f2d7a1',
    accentGoldStrong: '#ebb74e',
    accentPurple: '#7d2eaf',
    accentPurpleSurface: 'rgba(125, 46, 175, 0.16)',
    // WCAG AA compliant crimson on dark-room surfaces (>= 5.4:1 on #440e14)
    statusEliminated: '#ff7584',
    statusEliminatedMuted: 'rgba(255, 117, 132, 0.78)',
    statusEliminatedPillBg: 'rgba(68, 14, 20, 0.9)',
    statusGain: '#63d149',
    statusLoss: '#ff7584',
  },
};

export function formatCurrency(amount: number, theme: ShowTheme = DEVILS_PLAN_S1_THEME): string {
  return `${theme.currencySymbol} ${amount.toLocaleString('en-US')}`;
}
