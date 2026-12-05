import type { UiLanguage } from '../i18n/uiText';

export interface ScreeningQuantText {
  blueprintTitle: string;
  dailyFeaturesRequired: string;
  hardFiltersLabel: string;
  filtersCount: string;
  holdingPeriodLabel: string;
  riskStyleLabel: string;
  regimeLabel: string;
  filterInputPlaceholder: string;
  filterInputAria: string;
  riskAll: string;
  riskLow: string;
  riskMedium: string;
  riskHigh: string;
  sortLabel: string;
  sortDefault: string;
  sortScoreDesc: string;
  sortLlmDesc: string;
  sortChangeDesc: string;
  sortMomentumDesc: string;
  sortValueDesc: string;
  sortStabilityDesc: string;
  sortLiquidityDesc: string;
  exportCsv: string;
  filteredCandidateCount: string;
  noFilteredCandidates: string;
  resetCandidateFilters: string;
  compareAdd: string;
  compareAdded: string;
  compareRemove: string;
  compareSelectedProgress: string;
  compareLimitHint: string;
  compareTitle: string;
  compareClear: string;
  compareMetric: string;
  compareScore: string;
  compareFactorScore: string;
  compareLlmScore: string;
  compareChange: string;
  compareRisk: string;
  riskProfiles: Record<string, string>;
  holdingPeriods: Record<string, string>;
  marketRegimes: Record<string, string>;
}

const _screening_quant_text_en: ScreeningQuantText = {
  blueprintTitle: 'Strategy Factor Weights & Profile Blueprint',
  dailyFeaturesRequired: 'Daily-Bar Quant Enriched',
  hardFiltersLabel: 'Hard Filters',
  filtersCount: '{count} active thresholds',
  holdingPeriodLabel: 'Horizon',
  riskStyleLabel: 'Risk Profile',
  regimeLabel: 'Regimes',
  filterInputPlaceholder: 'Filter code / name / industry...',
  filterInputAria: 'Filter candidates by code, name, or industry',
  riskAll: 'All risks',
  riskLow: 'Low risk only',
  riskMedium: 'Medium risk only',
  riskHigh: 'High risk only',
  sortLabel: 'Sort candidates',
  sortDefault: 'Default rank',
  sortScoreDesc: 'Factor Score ↓',
  sortLlmDesc: 'AI Score ↓',
  sortChangeDesc: 'Change % ↓',
  sortMomentumDesc: 'Momentum Factor ↓',
  sortValueDesc: 'Value Factor ↓',
  sortStabilityDesc: 'Stability Factor ↓',
  sortLiquidityDesc: 'Liquidity Factor ↓',
  exportCsv: 'Export CSV',
  filteredCandidateCount: 'Showing {visible} / {total} candidates',
  noFilteredCandidates: 'No candidates match the active filter criteria.',
  resetCandidateFilters: 'Reset filters',
  compareAdd: '+ Compare',
  compareAdded: 'Compared',
  compareRemove: 'Remove',
  compareSelectedProgress: '{count}/3 selected — pick 1 more to compare',
  compareLimitHint: 'Select up to 3 candidates',
  compareTitle: 'Multi-Candidate Quant Factor Comparison Matrix',
  compareClear: 'Clear compare',
  compareMetric: 'Metric / Factor',
  compareScore: 'Composite Score',
  compareFactorScore: 'Factor Score',
  compareLlmScore: 'AI Score',
  compareChange: 'Daily Change',
  compareRisk: 'Risk Level',
  riskProfiles: {
    defensive: 'Defensive',
    balanced: 'Balanced',
    aggressive: 'Aggressive',
  },
  holdingPeriods: {
    short_term: 'Short-Term',
    swing: 'Swing',
    position: 'Position',
    watchlist: 'Watchlist',
  },
  marketRegimes: {
    neutral: 'Neutral',
    rotation: 'Rotation',
    risk_off: 'Risk-Off',
    range_bound: 'Range-Bound',
    low_rate: 'Low-Rate Income',
    risk_on: 'Risk-On',
    high_liquidity: 'High Liquidity',
    low_volatility: 'Low Volatility',
    trend: 'Trending',
    oversold_repair: 'Oversold Rebound',
    high_volume: 'High Volume',
  },
};

export const SCREENING_QUANT_TEXT: Record<UiLanguage, ScreeningQuantText> = {
  zh: _screening_quant_text_en,
  en: _screening_quant_text_en,
};
