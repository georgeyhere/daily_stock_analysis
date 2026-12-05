import type { SetupStatusResponse, SystemConfigCategory } from '../types/systemConfig';
import type { UiLanguage } from '../i18n/uiText';

const categoryTitleEn: Record<SystemConfigCategory, string> = {
  base: 'Base settings',
  data_source: 'Data sources',
  ai_model: 'AI models',
  notification: 'Notifications',
  system: 'System',
  agent: 'Agent',
  backtest: 'Backtest',
  uncategorized: 'Other',
};

const categoryDescriptionEn: Partial<Record<SystemConfigCategory, string>> = {
  base: 'Manage watchlists and base runtime parameters.',
  data_source: 'Manage market data sources and priority strategies.',
  ai_model: 'Manage model services, model names, and inference parameters.',
  notification: 'Manage bots, webhooks, and notification delivery.',
  system: 'Manage scheduling, logging, ports, and system parameters.',
  agent: 'Manage Agent mode, strategies, and multi-agent orchestration.',
  backtest: 'Manage backtest switches, evaluation windows, and engine parameters.',
  uncategorized: 'Other uncategorized settings.',
};

const fieldOptionLabelMapEn: Record<string, Record<string, string>> = {
  NEWS_STRATEGY_PROFILE: {
    ultra_short: 'Ultra short (1 day)',
    short: 'Short (3 days)',
    medium: 'Medium (7 days)',
    long: 'Long (30 days)',
  },
  REPORT_TYPE: {
    simple: 'Simple',
    full: 'Full',
    brief: 'Brief',
  },
  REPORT_LANGUAGE: {
    en: 'English',
    english: 'English',
  },
  NOTIFICATION_MIN_SEVERITY: {
    '': 'Not set',
    'not set': 'Not set',
    info: 'Info',
    warning: 'Warning',
    error: 'Error',
    critical: 'Critical',
  },
  MARKET_REVIEW_COLOR_SCHEME: {
    green_up: 'Green up / red down',
    red_up: 'Red up / green down',
    'green up / red down': 'Green up / red down',
    'red up / green down': 'Red up / green down',
  },
  GENERATION_BACKEND: {
    litellm: 'Default model settings',
    codex_cli: 'Codex CLI (experimental)',
    claude_code_cli: 'Claude Code CLI (experimental)',
    opencode_cli: 'OpenCode CLI (experimental)',
  },
  GENERATION_FALLBACK_BACKEND: {
    '': 'Disabled',
    litellm: 'Default model settings',
  },
  AGENT_GENERATION_BACKEND: {
    auto: 'Auto',
    litellm: 'Default model settings',
  },
  AGENT_BACKEND: {
    auto: 'Auto (recommended)',
    litellm: 'Default model settings',
  },
  LOG_LEVEL: {
    debug: 'Debug',
    info: 'Info',
    warning: 'Warning',
    error: 'Error',
    critical: 'Critical',
  },
  LLM_PROMPT_CACHE_DIAGNOSTICS_LEVEL: {
    off: 'Off',
    basic: 'Basic',
    debug: 'Debug',
  },
  AGENT_ARCH: {
    single: 'Single Agent',
    multi: 'Multi Agent (orchestrator)',
    'single agent': 'Single Agent',
    'multi agent (orchestrator)': 'Multi Agent (orchestrator)',
  },
  AGENT_ORCHESTRATOR_MODE: {
    quick: 'Quick',
    standard: 'Standard',
    full: 'Full',
    specialist: 'Specialist',
  },
  AGENT_SKILL_ROUTING: {
    auto: 'Auto (regime-based)',
    manual: 'Manual (use AGENT_SKILLS)',
    'auto (regime-based)': 'Auto (regime-based)',
    'manual (use agent_skills)': 'Manual (use AGENT_SKILLS)',
  },
};

function normalizeOptionToken(raw: string): string {
  return raw.trim().toLowerCase();
}

export function getCategoryTitleZh(category: SystemConfigCategory, fallback?: string): string {
  return getCategoryTitle(category, fallback, 'en');
}

export function getCategoryDescriptionZh(category: SystemConfigCategory, fallback?: string): string {
  return getCategoryDescription(category, fallback, 'en');
}

export function getCategoryTitle(category: SystemConfigCategory, fallback?: string, _locale: UiLanguage = 'en'): string {
  return categoryTitleEn[category] || fallback || category;
}

export function getCategoryDescription(category: SystemConfigCategory, fallback?: string, _locale: UiLanguage = 'en'): string {
  return categoryDescriptionEn[category] || fallback || '';
}

export function getFieldTitleZh(key: string, fallback?: string): string {
  return fallback || key;
}

export function getFieldDescriptionZh(_key: string, fallback?: string): string {
  return fallback || '';
}

export function getFieldOptionLabelZh(key: string, value: string, fallbackLabel?: string): string {
  return getFieldOptionLabel(key, value, fallbackLabel, 'en');
}

export function getFieldOptionLabel(
  key: string,
  value: string,
  fallbackLabel?: string,
  _locale: UiLanguage = 'en',
): string {
  const map = fieldOptionLabelMapEn[key];
  if (!map) {
    return fallbackLabel ?? value;
  }

  const byValue = map[normalizeOptionToken(value)];
  if (byValue) {
    return byValue;
  }

  if (fallbackLabel) {
    const byLabel = map[normalizeOptionToken(fallbackLabel)];
    if (byLabel) {
      return byLabel;
    }
  }

  return fallbackLabel ?? value;
}

export function localizeSetupStatus(
  status: SetupStatusResponse | null,
  _locale: UiLanguage,
): SetupStatusResponse | null {
  if (!status) return status;
  return {
    ...status,
    checks: status.checks.map((check) => ({
      ...check,
      title: check.titleEn || check.title,
      message: check.messageEn || check.message,
      nextStep: check.nextStep ? check.nextStepEn || check.nextStep : check.nextStep,
    })),
  };
}
