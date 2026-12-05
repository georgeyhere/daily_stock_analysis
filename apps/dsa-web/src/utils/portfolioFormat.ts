import type { UiLanguage } from '../i18n/uiText';
import type {
  PortfolioCashDirection,
  PortfolioCorporateActionType,
  PortfolioFxRefreshResponse,
  PortfolioImportCommitResponse,
  PortfolioImportParseResponse,
  PortfolioPositionItem,
  PortfolioSide,
} from '../types/portfolio';
import { resolveActiveUiLanguage, toDateInputValue } from './format';

export type FxRefreshFeedback = {
  tone: 'neutral' | 'success' | 'warning';
  text: string;
};

export type PortfolioAlertVariant = 'info' | 'success' | 'warning' | 'danger';

export function getTodayIso(): string {
  return toDateInputValue(new Date());
}

export function formatMoney(
  value: number | undefined | null,
  currency = 'CNY',
  language?: UiLanguage,
): string {
  if (value == null || Number.isNaN(value)) return '--';
  const locale = resolveActiveUiLanguage(language) === 'en' ? 'en-US' : 'zh-CN';
  return `${currency} ${Number(value).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPct(value: number | undefined | null): string {
  if (value == null || Number.isNaN(value)) return '--';
  return `${value.toFixed(2)}%`;
}

export function formatSignedPct(value: number | undefined | null): string {
  if (value == null || Number.isNaN(value)) return '--';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function hasPositionPrice(row: PortfolioPositionItem): boolean {
  return row.priceAvailable !== false && row.priceSource !== 'missing';
}

export function formatPositionPrice(row: PortfolioPositionItem): string {
  if (!hasPositionPrice(row)) return '--';
  return row.lastPrice.toFixed(4);
}

export function formatPositionMoney(
  value: number,
  row: PortfolioPositionItem,
  language?: UiLanguage,
): string {
  if (!hasPositionPrice(row)) return '--';
  return formatMoney(value, row.valuationCurrency, language);
}

export function getPositionPriceLabel(row: PortfolioPositionItem, _language?: UiLanguage): string {
  if (!hasPositionPrice(row)) return 'No price';
  if (row.priceSource === 'realtime_quote') {
    return row.priceProvider ? `Live · ${row.priceProvider}` : 'Live';
  }
  if (row.priceSource === 'history_close') {
    return row.priceStale && row.priceDate ? `Close · ${row.priceDate}` : 'Close';
  }
  return row.priceSource || 'Unknown source';
}

export function formatSideLabel(value: PortfolioSide, _language?: UiLanguage): string {
  return value === 'buy' ? 'Buy' : 'Sell';
}

export function formatCashDirectionLabel(value: PortfolioCashDirection, _language?: UiLanguage): string {
  return value === 'in' ? 'Inflow' : 'Outflow';
}

export function formatCorporateActionLabel(
  value: PortfolioCorporateActionType,
  _language?: UiLanguage,
): string {
  return value === 'cash_dividend' ? 'Cash dividend' : 'Split / consolidation';
}

export function formatBrokerLabel(
  value: string,
  displayName?: string,
  _language?: UiLanguage,
): string {
  if (displayName && displayName.trim()) {
    return displayName.trim();
  }
  if (value === 'generic_us') return 'Generic US CSV';
  return value;
}

export function buildFxRefreshFeedback(
  data: PortfolioFxRefreshResponse,
  _language?: UiLanguage,
): FxRefreshFeedback {
  if (data.refreshEnabled === false) {
    return {
      tone: 'neutral',
      text: 'Online FX refresh is disabled.',
    };
  }

  if (data.pairCount === 0) {
    return {
      tone: 'neutral',
      text: 'No FX pairs to refresh in the current scope.',
    };
  }

  if (data.updatedCount > 0 && data.staleCount === 0 && data.errorCount === 0) {
    return {
      tone: 'success',
      text: `FX rates refreshed (${data.updatedCount} ${data.updatedCount === 1 ? 'pair' : 'pairs'} updated).`,
    };
  }

  const summary = `Updated ${data.updatedCount}, stale ${data.staleCount}, failed ${data.errorCount}.`;
  if (data.staleCount > 0) {
    return {
      tone: 'warning',
      text: `Refresh attempted, but some pairs still use stale/fallback rates. ${summary}`,
    };
  }

  return {
    tone: 'warning',
    text: `Online refresh did not fully succeed. ${summary}`,
  };
}

export function getFxRefreshFeedbackVariant(tone: FxRefreshFeedback['tone']): PortfolioAlertVariant {
  if (tone === 'success') return 'success';
  if (tone === 'warning') return 'warning';
  return 'info';
}

export function getCsvParseVariant(result: PortfolioImportParseResponse): PortfolioAlertVariant {
  return result.errorCount > 0 || result.skippedCount > 0 ? 'warning' : 'info';
}

export function getCsvCommitVariant(result: PortfolioImportCommitResponse, isDryRun: boolean): PortfolioAlertVariant {
  if (isDryRun) return 'info';
  return result.failedCount > 0 || result.duplicateCount > 0 ? 'warning' : 'success';
}
