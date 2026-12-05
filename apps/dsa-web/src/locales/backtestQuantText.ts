import type { UiLanguage } from '../i18n/uiText';

export interface BacktestQuantText {
  panelTitle: string;
  portfolioScope: string;
  stockScopePrefix: string;
  collapsePanel: string;
  expandPanel: string;
  cumulativeReturn: string;
  profitFactor: string;
  expectancyPerTrade: string;
  payoffRatio: string;
  sharpeAndSortino: string;
  maxDrawdownAndCalmar: string;
  avgWinLoss: string;
  bestWorstTrade: string;
  streakRecord: string;
  sampleTrades: string;
  equityCurveTitle: string;
  equityCurveStart: string;
  equityCurveLatest: string;
  exitBreakdownTitle: string;
  adviceBreakdownTitle: string;
  legacyMetricsHint: string;
  outcomeFilterLabel: string;
  filterAll: string;
  filterWin: string;
  filterLoss: string;
  filterNeutral: string;
  sortLabel: string;
  sortDefault: string;
  sortSimDesc: string;
  sortSimAsc: string;
  sortStockDesc: string;
  noFilteredRows: string;
  resetLocalFilter: string;
  expandDetailAria: string;
  collapseDetailAria: string;
  replayTitle: string;
  simEntryExit: string;
  exitReason: string;
  simReturn: string;
  riskTargets: string;
  firstHitDetail: string;
  excursionRange: string;
  mfeMaeLabel: string;
  openReportAction: string;
  daysUnit: string;
  streakUnit: string;
  tradesCountUnit: string;
  equityCurveWindowHint: string;
  adviceLabels: Record<string, string>;
  exitReasons: Record<string, string>;
}

const _backtest_quant_text_en: BacktestQuantText = {
  panelTitle: 'Quant Risk Telemetry & Equity Curve',
  portfolioScope: 'Portfolio Scope',
  stockScopePrefix: 'Stock Scope',
  collapsePanel: 'Collapse quant panel',
  expandPanel: 'Expand quant panel',
  cumulativeReturn: 'Cumulative Sim Return',
  profitFactor: 'Profit Factor',
  expectancyPerTrade: 'Expectancy / Trade',
  payoffRatio: 'Payoff Ratio',
  sharpeAndSortino: 'Sharpe / Sortino',
  maxDrawdownAndCalmar: 'Max DD / Calmar',
  avgWinLoss: 'Avg Win / Avg Loss',
  bestWorstTrade: 'Best / Worst Trade',
  streakRecord: 'Max Win / Loss Streak',
  sampleTrades: 'Sample Size',
  equityCurveTitle: 'Chronological Simulated Equity Curve',
  equityCurveStart: 'Start 0.0%',
  equityCurveLatest: 'Latest',
  exitBreakdownTitle: 'Exit Mechanism Breakdown',
  adviceBreakdownTitle: 'Win Rate by Advice Category',
  legacyMetricsHint: 'Extended quant telemetry is unavailable for this cached summary. Enable "Force rerun" to recompute full risk ratios and the equity curve.',
  outcomeFilterLabel: 'Page sim P&L filter',
  filterAll: 'All',
  filterWin: 'Wins',
  filterLoss: 'Losses',
  filterNeutral: 'Neutral',
  sortLabel: 'Sort',
  sortDefault: 'Default order',
  sortSimDesc: 'Sim Return ↓',
  sortSimAsc: 'Sim Return ↑',
  sortStockDesc: 'Window Return ↓',
  noFilteredRows: 'No rows on this page match the current outcome filter.',
  resetLocalFilter: 'Reset filter',
  expandDetailAria: 'Expand trade replay details',
  collapseDetailAria: 'Collapse trade replay details',
  replayTitle: 'Trade Execution & Window Excursion Replay',
  simEntryExit: 'Simulated Entry / Exit',
  exitReason: 'Exit Trigger',
  simReturn: 'Simulated Return',
  riskTargets: 'Stop Loss / Take Profit',
  firstHitDetail: 'First Hit & Timing',
  excursionRange: 'Window High / Low',
  mfeMaeLabel: 'Max Favorable / Adverse Excursion',
  openReportAction: 'Open in Workspace',
  daysUnit: 'Day {days}',
  streakUnit: '{wins}W / {losses}L',
  tradesCountUnit: '{count} evals ({active} long)',
  exitReasons: {
    take_profit: 'Take-Profit Hit',
    takeProfit: 'Take-Profit Hit',
    stop_loss: 'Stop-Loss Hit',
    stopLoss: 'Stop-Loss Hit',
    window_end: 'Window End Exit',
    windowEnd: 'Window End Exit',
    ambiguous_stop_loss: 'Same-Bar Hit (Stop)',
    ambiguousStopLoss: 'Same-Bar Hit (Stop)',
    cash: 'Cash / Stand Aside',
    invalid_targets: 'Invalid Targets',
    invalidTargets: 'Invalid Targets',
    neither: 'No Target Hit',
  },
  equityCurveWindowHint: 'Showing latest {count} trades (starts at #{start}, not 0% origin)',
  adviceLabels: {
    强烈买入: 'Strong Buy',
    买入: 'Buy',
    加仓: 'Add',
    持有: 'Hold',
    观望: 'Wait',
    减仓: 'Reduce',
    卖出: 'Sell',
    强烈卖出: 'Strong Sell',
  },
};

export const BACKTEST_QUANT_TEXT: Record<UiLanguage, BacktestQuantText> = {
  zh: _backtest_quant_text_en,
  en: _backtest_quant_text_en,
};
