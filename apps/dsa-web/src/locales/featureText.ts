import type { BacktestPhaseFilter } from '../types/backtest';
import type { AlertTargetScope, AlertType, MarketLightStatus, MarketRegion, PortfolioStopLossMode } from '../types/alerts';
import type { PortfolioCashDirection, PortfolioCorporateActionType, PortfolioSide } from '../types/portfolio';
import type { UiLanguage } from '../i18n/uiText';

type Option<T extends string = string> = { value: T; label: string };
const alertTypes: AlertType[] = ['price_cross', 'price_change_percent', 'volume_spike', 'ma_price_cross', 'rsi_threshold', 'macd_cross', 'kdj_cross', 'cci_threshold', 'portfolio_stop_loss', 'portfolio_concentration', 'portfolio_drawdown', 'portfolio_price_stale', 'market_light_status', 'market_light_score_drop'];
const symbolAlertTypes = alertTypes.slice(0, 8);
const portfolioAlertTypes = alertTypes.slice(8, 12);
const marketAlertTypes = alertTypes.slice(12);

const backtestEn = {
  documentTitle: 'Strategy Backtest - DSA',
  codePlaceholder: 'Filter by ticker (leave empty for all)',
  filter: 'Filter',
  evalWindow: 'Evaluation window',
  phase: 'Phase',
  startDate: 'Start date',
  startDateAria: 'Analysis start date',
  endDate: 'End date',
  endDateAria: 'Analysis end date',
  oneDayValidation: '1D validation',
  forceRerun: 'Force rerun',
  running: 'Backtesting...',
  runBacktest: 'Run backtest',
  oneDayModeDescription: '1D validation checks AI predictions against the next trading day close.',
  windowModeDescription: 'Set the evaluation window to 1 to compare AI predictions with the next trading day close.',
  overallPerformance: 'Overall performance',
  noMetricsTitle: 'No metrics',
  noMetricsDescription: 'Portfolio-level performance metrics appear after a backtest runs.',
  loadingResults: 'Loading results...',
  noResultsTitle: 'No results',
  noResultsDescription: 'Run a backtest to evaluate historical analysis accuracy.',
  nextDayValidation: 'Next-day validation',
  resultSet: 'Result set',
  allStocks: 'All stocks',
  filteredStock: 'Filtered {code}',
  dayWindow: '{days}-day window',
  fromDate: 'from {date}',
  toDate: 'to {date}',
  scrollHint: 'Scroll horizontally on small screens',
  stock: 'Stock',
  analysisDate: 'Analysis date',
  aiPrediction: 'AI prediction',
  actualPerformance: 'Actual performance',
  windowReturn: 'Window return',
  accuracy: 'Accuracy',
  directionMatch: 'Direction match',
  result: 'Result',
  status: 'Status',
  totalPage: '{total} results · Page {page} / {pages}',
  directionAccuracy: 'Direction accuracy',
  winRate: 'Win rate',
  avgSimulatedReturn: 'Avg simulated return',
  avgStockReturn: 'Avg stock return',
  stopLossTriggerRate: 'Stop-loss trigger rate',
  takeProfitTriggerRate: 'Take-profit trigger rate',
  avgDaysToFirstHit: 'Avg days to first hit',
  evaluationCount: 'Evaluations',
  outcomeSummary: 'Win / Loss / Neutral',
  phaseDistribution: 'Phase breakdown: {text}',
  processed: 'Processed:',
  saved: 'Saved:',
  completed: 'Completed:',
  insufficient: 'Insufficient:',
  errors: 'Errors:',
  yes: 'Yes',
  no: 'No',
  unknown: 'Unknown',
} as const;

export const BACKTEST_TEXT = { zh: backtestEn, en: backtestEn } as const;

const backtestPhaseOptions: Array<Option<BacktestPhaseFilter>> = [
  { value: 'all', label: 'All phases' },
  { value: 'premarket', label: 'Pre-market' },
  { value: 'intraday', label: 'Intraday' },
  { value: 'postmarket', label: 'Post-market' },
  { value: 'unknown', label: 'Unknown' },
];
export const BACKTEST_PHASE_FILTER_OPTIONS: Record<UiLanguage, Array<Option<BacktestPhaseFilter>>> = { zh: backtestPhaseOptions, en: backtestPhaseOptions };
const backtestPhaseLabels: Record<string, string> = { premarket: 'Pre-market', intraday: 'Intraday', postmarket: 'Post-market', unknown: 'Unknown' };
export const BACKTEST_PHASE_LABELS: Record<UiLanguage, Record<string, string>> = { zh: backtestPhaseLabels, en: backtestPhaseLabels };
const backtestOutcomeLabels: Record<string, string> = { win: 'Win', loss: 'Loss', neutral: 'Neutral' };
export const BACKTEST_OUTCOME_LABELS: Record<UiLanguage, Record<string, string>> = { zh: backtestOutcomeLabels, en: backtestOutcomeLabels };
const backtestStatusLabels: Record<string, string> = { completed: 'Completed', insufficient: 'Insufficient data', insufficient_data: 'Insufficient data', error: 'Error' };
export const BACKTEST_STATUS_LABELS: Record<UiLanguage, Record<string, string>> = { zh: backtestStatusLabels, en: backtestStatusLabels };
const backtestMovementLabels: Record<string, string> = { up: 'Up', down: 'Down', flat: 'Flat' };
export const BACKTEST_MOVEMENT_LABELS: Record<UiLanguage, Record<string, string>> = { zh: backtestMovementLabels, en: backtestMovementLabels };
const backtestDirectionLabels: Record<string, string> = { long: 'Long', cash: 'Cash', up: 'Bullish', down: 'Bearish', not_down: 'Not bearish', flat: 'Flat' };
export const BACKTEST_DIRECTION_EXPECTED_LABELS: Record<UiLanguage, Record<string, string>> = { zh: backtestDirectionLabels, en: backtestDirectionLabels };

const alertTypeLabelsEn: Record<AlertType, string> = {
  price_cross: 'Price crossing',
  price_change_percent: 'Price change',
  volume_spike: 'Volume spike',
  ma_price_cross: 'Price/MA crossing',
  rsi_threshold: 'RSI threshold',
  macd_cross: 'MACD cross',
  kdj_cross: 'KDJ cross',
  cci_threshold: 'CCI threshold',
  portfolio_stop_loss: 'Portfolio stop loss',
  portfolio_concentration: 'Portfolio concentration',
  portfolio_drawdown: 'Portfolio drawdown',
  portfolio_price_stale: 'Portfolio price status',
  market_light_status: 'Market traffic light status',
  market_light_score_drop: 'Market traffic light score drop',
};
export const ALERT_TYPE_LABELS: Record<UiLanguage, Record<AlertType, string>> = { zh: alertTypeLabelsEn, en: alertTypeLabelsEn };
const alertSeverityLabelsEn: Record<string, string> = { info: 'Info', warning: 'Warning', critical: 'Critical' };
export const ALERT_SEVERITY_LABELS: Record<UiLanguage, Record<string, string>> = { zh: alertSeverityLabelsEn, en: alertSeverityLabelsEn };
const alertScopeLabelsEn: Record<AlertTargetScope, string> = { single_symbol: 'Single symbol', watchlist: 'Watchlist', portfolio_holdings: 'Portfolio holdings', portfolio_account: 'Portfolio account', market: 'US Market' };
export const ALERT_SCOPE_LABELS: Record<UiLanguage, Record<AlertTargetScope, string>> = { zh: alertScopeLabelsEn, en: alertScopeLabelsEn };
const alertMarketRegionLabelsEn: Record<MarketRegion, string> = { cn: 'US', hk: 'US', us: 'US' };
export const ALERT_MARKET_REGION_LABELS: Record<UiLanguage, Record<MarketRegion, string>> = { zh: alertMarketRegionLabelsEn, en: alertMarketRegionLabelsEn };
const alertMarketLightLabelsEn: Record<MarketLightStatus, string> = { yellow: 'Yellow', red: 'Red' };
export const ALERT_MARKET_LIGHT_STATUS_LABELS: Record<UiLanguage, Record<MarketLightStatus, string>> = { zh: alertMarketLightLabelsEn, en: alertMarketLightLabelsEn };
const alertDirectionEn = { abovePrice: 'above', belowPrice: 'below', upChange: 'up', downChange: 'down', aboveThreshold: 'above', belowThreshold: 'below', bullishCross: 'bullish cross', bearishCross: 'bearish cross', stopLossNear: 'Near stop loss', stopLossBreach: 'Stop loss breached' } as const;
export const ALERT_DIRECTION_LABELS = { zh: alertDirectionEn, en: alertDirectionEn } as const;

const alertListEn = {
  title: 'Alert rules',
  subtitle: '{total} rules',
  enabledFilter: 'Status',
  alertTypeFilter: 'Rule type',
  loadingRules: 'Loading rules',
  emptyTitle: 'No alert rules',
  emptyDescription: 'After rules are created, background evaluation processes enabled alerts on the polling schedule.',
  rule: 'Rule',
  target: 'Target',
  type: 'Type',
  parameters: 'Parameters',
  status: 'Status',
  cooldown: 'Cooldown',
  updatedAt: 'Updated',
  action: 'Actions',
  source: 'Source: {source}',
  allAccounts: 'All accounts',
  accountTarget: 'Account {target}',
  enabled: 'Enabled',
  disabled: 'Disabled',
  coolingDown: 'Cooling down',
  notCoolingDown: 'Not cooling down',
  childTargetCooldown: 'Per-target cooldowns are in trigger history',
  test: 'Test',
  testing: 'Testing',
  disabling: 'Disabling',
  enabling: 'Enabling',
  disable: 'Disable',
  enable: 'Enable',
  delete: 'Delete',
  cancel: 'Cancel',
  scoreDropAtLeast: 'Score drop >= {value}',
  deleteAria: 'Delete {name}',
  deleteTitle: 'Delete alert rule',
  deleteMessage: 'Delete "{name}"? Existing trigger history will be kept.',
} as const;
export const ALERT_LIST_TEXT = { zh: alertListEn, en: alertListEn } as const;

const alertEnabledFilterOptions: Array<Option<'all' | 'enabled' | 'disabled'>> = [{ value: 'all', label: 'All statuses' }, { value: 'enabled', label: 'Enabled' }, { value: 'disabled', label: 'Disabled' }];
export const ALERT_ENABLED_FILTER_OPTIONS: Record<UiLanguage, Array<Option<'all' | 'enabled' | 'disabled'>>> = { zh: alertEnabledFilterOptions, en: alertEnabledFilterOptions };
const alertTypeFilterOptions: Array<Option<'all' | AlertType>> = [{ value: 'all', label: 'All types' }, ...alertTypes.map((value) => ({ value, label: alertTypeLabelsEn[value] }))];
export const ALERT_TYPE_FILTER_OPTIONS: Record<UiLanguage, Array<Option<'all' | AlertType>>> = { zh: alertTypeFilterOptions, en: alertTypeFilterOptions };

const alertFormEn = {
  accountLoadFailed: 'Account loading failed',
  allAccounts: 'All accounts',
  cardTitle: 'Create alert rule',
  cardSubtitle: 'Web alert center',
  ruleName: 'Rule name',
  ruleNamePlaceholder: 'Optional, e.g. NVDA price crossing',
  targetScope: 'Target scope',
  targetCode: 'Ticker',
  target: 'Target',
  marketRegion: 'Market region',
  account: 'Account',
  ruleType: 'Rule type',
  severity: 'Severity',
  direction: 'Direction',
  priceThreshold: 'Price threshold',
  changePctThreshold: 'Change threshold (%)',
  volumeMultiplier: 'Volume multiplier',
  crossDirection: 'Cross direction',
  thresholdDirection: 'Threshold direction',
  maDirection: 'Cross direction',
  maWindow: 'MA window',
  rsiPeriod: 'RSI period',
  rsiThreshold: 'RSI threshold',
  fastPeriod: 'Fast period',
  slowPeriod: 'Slow period',
  signalPeriod: 'Signal period',
  kdjPeriod: 'KDJ period',
  kPeriod: 'K smoothing period',
  dPeriod: 'D smoothing period',
  cciPeriod: 'CCI period',
  cciThreshold: 'CCI threshold',
  stopLossMode: 'Stop-loss mode',
  triggerStatus: 'Trigger status',
  scoreDropThreshold: 'Score drop threshold',
  enableAfterCreate: 'Enable immediately',
  creating: 'Creating...',
  create: 'Create rule',
  positiveNumber: '{label} must be a number greater than 0',
  integerRange: '{label} must be an integer from {min} to {max}',
  required: '{label} is required',
  finiteNumber: '{label} must be a valid number',
  rsiRange: 'RSI threshold must be between 0 and 100',
  requiredBarsLimit: '{label} requires {requiredBars} daily bars, up to {max} are supported',
  fastLessThanSlow: 'Fast period must be less than slow period',
  noMarketStatus: 'Select at least one traffic light status',
  invalidStockCode: 'Invalid ticker format',
} as const;
export const ALERT_FORM_TEXT = { zh: alertFormEn, en: alertFormEn } as const;

const alertSymbolTypeOptions = symbolAlertTypes.map((value) => ({ value, label: alertTypeLabelsEn[value] }));
export const ALERT_SYMBOL_TYPE_OPTIONS: Record<UiLanguage, Array<Option<AlertType>>> = { zh: alertSymbolTypeOptions, en: alertSymbolTypeOptions };
const alertPortfolioTypeOptions = portfolioAlertTypes.map((value) => ({ value, label: alertTypeLabelsEn[value] }));
export const ALERT_PORTFOLIO_TYPE_OPTIONS: Record<UiLanguage, Array<Option<AlertType>>> = { zh: alertPortfolioTypeOptions, en: alertPortfolioTypeOptions };
const alertMarketTypeOptions = marketAlertTypes.map((value) => ({ value, label: alertTypeLabelsEn[value] }));
export const ALERT_MARKET_TYPE_OPTIONS: Record<UiLanguage, Array<Option<AlertType>>> = { zh: alertMarketTypeOptions, en: alertMarketTypeOptions };
const alertTargetScopeOptions = Object.entries(alertScopeLabelsEn).map(([value, label]) => ({ value: value as AlertTargetScope, label }));
export const ALERT_TARGET_SCOPE_OPTIONS: Record<UiLanguage, Array<Option<AlertTargetScope>>> = { zh: alertTargetScopeOptions, en: alertTargetScopeOptions };
const alertSeverityOptions = Object.entries(alertSeverityLabelsEn).map(([value, label]) => ({ value: value as 'info' | 'warning' | 'critical', label }));
export const ALERT_SEVERITY_OPTIONS: Record<UiLanguage, Array<Option<'info' | 'warning' | 'critical'>>> = { zh: alertSeverityOptions, en: alertSeverityOptions };
const alertPriceDirectionOptions: Array<Option<'above' | 'below'>> = [{ value: 'above', label: 'Crosses above' }, { value: 'below', label: 'Crosses below' }];
export const ALERT_PRICE_DIRECTION_OPTIONS: Record<UiLanguage, Array<Option<'above' | 'below'>>> = { zh: alertPriceDirectionOptions, en: alertPriceDirectionOptions };
const alertChangeDirectionOptions: Array<Option<'up' | 'down'>> = [{ value: 'up', label: 'Rises by' }, { value: 'down', label: 'Falls by' }];
export const ALERT_CHANGE_DIRECTION_OPTIONS: Record<UiLanguage, Array<Option<'up' | 'down'>>> = { zh: alertChangeDirectionOptions, en: alertChangeDirectionOptions };
export const ALERT_THRESHOLD_DIRECTION_OPTIONS: Record<UiLanguage, Array<Option<'above' | 'below'>>> = { zh: alertPriceDirectionOptions, en: alertPriceDirectionOptions };
const alertCrossDirectionOptions: Array<Option<'bullish_cross' | 'bearish_cross'>> = [{ value: 'bullish_cross', label: 'Bullish cross' }, { value: 'bearish_cross', label: 'Bearish cross' }];
export const ALERT_CROSS_DIRECTION_OPTIONS: Record<UiLanguage, Array<Option<'bullish_cross' | 'bearish_cross'>>> = { zh: alertCrossDirectionOptions, en: alertCrossDirectionOptions };
const alertStopLossModeOptions: Array<Option<PortfolioStopLossMode>> = [{ value: 'near', label: 'Near stop loss' }, { value: 'breach', label: 'Stop loss breached' }];
export const ALERT_STOP_LOSS_MODE_OPTIONS: Record<UiLanguage, Array<Option<PortfolioStopLossMode>>> = { zh: alertStopLossModeOptions, en: alertStopLossModeOptions };
const alertMarketRegionOptions: Array<Option<MarketRegion>> = [{ value: 'us', label: 'US (us)' }];
export const ALERT_MARKET_REGION_OPTIONS: Record<UiLanguage, Array<Option<MarketRegion>>> = { zh: alertMarketRegionOptions, en: alertMarketRegionOptions };
const alertMarketLightOptions: Array<Option<MarketLightStatus>> = [{ value: 'red', label: 'Red' }, { value: 'yellow', label: 'Yellow' }];
export const ALERT_MARKET_LIGHT_STATUS_OPTIONS: Record<UiLanguage, Array<Option<MarketLightStatus>>> = { zh: alertMarketLightOptions, en: alertMarketLightOptions };

const portfolioEn = {
  documentTitle: 'Portfolio Analysis - DSA',
  title: 'Portfolio management',
  description: 'US portfolio snapshots, manual entries, CSV import, and risk analysis',
  accountView: 'Account view',
  allAccounts: 'All accounts',
  costMethod: 'Cost method',
  fifo: 'FIFO',
  avg: 'Average cost',
  collapseCreate: 'Collapse',
  createAccount: 'New account',
  deleteAccount: 'Delete account',
  deletingAccount: 'Deleting...',
  deleteAccountTitle: 'Delete portfolio account',
  deleteAccountConfirm: 'Delete account',
  deleteAccountMessage: 'Delete account {name} (#{id})? It will be hidden from default lists, snapshots, risk views, and entry forms; historical ledger rows are not physically deleted.',
  refreshing: 'Refreshing...',
  refreshData: 'Refresh data',
  noAccounts: 'No accounts are available. Create an account before entering trades or importing CSV files.',
  riskDegraded: 'Risk module degraded',
  operationHint: 'Operation hint',
  analysisTask: 'Analysis task',
  snapshotPartialTitle: 'Portfolio valuation limitations',
  totalEquity: 'Total equity',
  totalMarketValue: 'Total market value',
  totalCash: 'Total cash',
  fxStatus: 'FX status',
  refreshFx: 'Refresh FX',
  stale: 'Stale',
  latest: 'Current',
  fxRefreshResult: 'FX refresh result',
  positionsTitle: 'Positions',
  countItems: '{count} items',
  noPositionsTitle: 'No positions',
  noPositionsDescription: 'After you enter trades or import CSV data, account-level positions appear here.',
  account: 'Account',
  code: 'Ticker',
  quantity: 'Quantity',
  avgCost: 'Avg cost',
  lastPrice: 'Last price',
  marketValue: 'Market value',
  unrealizedPnl: 'Unrealized P/L',
  returnPct: 'Return',
  action: 'Action',
  submitting: 'Submitting',
  analyze: 'Analyze',
  sectorConcentration: 'Sector concentration',
  positionConcentrationFallback: 'Sector data unavailable; showing position concentration',
  noConcentrationTitle: 'No concentration data',
  noConcentrationDescription: 'Sector or position concentration appears after the risk module finishes.',
  displayScope: 'Display scope',
  sectorDimension: 'Sector',
  positionDimensionFallback: 'Position fallback',
  sectorAlert: 'Sector concentration alert',
  topWeight: 'Top1 weight',
  yes: 'Yes',
  no: 'No',
  writeBlocked: 'You are viewing all accounts. Select a specific account before manual entry or CSV submission to avoid writing to the wrong scope.',
  drawdownMonitor: 'Drawdown monitor',
  maxDrawdown: 'Max drawdown',
  currentDrawdown: 'Current drawdown',
  alert: 'Alert',
  stopLossWarning: 'Stop-loss proximity warning',
  triggeredCount: 'Triggered',
  nearCount: 'Near',
  scope: 'Scope',
  accountCount: 'Accounts',
  currency: 'Quote currency',
  costMethodShort: 'Cost method',
  aiRiskSignals: 'AI risk signals',
  aiRiskUnavailable: 'Signal risk unavailable',
  aiRiskTotal: 'Risk signals',
  sellSignals: 'Sell',
  reduceSignals: 'Reduce',
  alertSignals: 'Alert',
  noAiRiskSignals: 'No defensive signals',
  accountNamePlaceholder: 'Account name (required)',
  brokerPlaceholder: 'Account label / broker (optional)',
  baseCurrencyPlaceholder: 'Base currency (USD)',
  marketOption: 'Market: {market} ({code})',
  marketCn: 'US',
  marketHk: 'US',
  marketUs: 'US',
  marketJp: 'US',
  marketKr: 'US',
  marketTw: 'US',
  marketAu: 'US',
  creatingAccount: 'Creating...',
  createAccountSubmit: 'Create account',
  createAccountAutoSwitch: 'Switches to the new account after creation',
  collapse: 'Collapse',
  accountNameRequired: 'Account name is required.',
  createAccountFailedTitle: 'Could not create account',
  createAccountSucceededTitle: 'Account created',
  createAccountSucceeded: 'Account created and selected.',
  createAccountFailed: 'Could not create the account. Please try again later.',
} as const;
export const PORTFOLIO_TEXT = { zh: portfolioEn, en: portfolioEn } as const;
const portfolioSideEn: Record<PortfolioSide, string> = { buy: 'Buy', sell: 'Sell' };
export const PORTFOLIO_SIDE_LABELS: Record<UiLanguage, Record<PortfolioSide, string>> = { zh: portfolioSideEn, en: portfolioSideEn };
const portfolioCashEn: Record<PortfolioCashDirection, string> = { in: 'Inflow', out: 'Outflow' };
export const PORTFOLIO_CASH_DIRECTION_LABELS: Record<UiLanguage, Record<PortfolioCashDirection, string>> = { zh: portfolioCashEn, en: portfolioCashEn };
const portfolioCorpEn: Record<PortfolioCorporateActionType, string> = { cash_dividend: 'Cash dividend', split_adjustment: 'Split adjustment' };
export const PORTFOLIO_CORPORATE_ACTION_LABELS: Record<UiLanguage, Record<PortfolioCorporateActionType, string>> = { zh: portfolioCorpEn, en: portfolioCorpEn };
