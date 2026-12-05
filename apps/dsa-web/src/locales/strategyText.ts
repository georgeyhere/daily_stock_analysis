import type { UiLanguage } from '../i18n/uiText';

type StrategyText = { name: string; description: string };

export type LocalizableSkill = { id: string; name: string; description: string };

type MessageSkillSource = {
  skills?: string[];
  skill?: string;
  skillNames?: string[];
  skillName?: string;
};

/**
 * Display text for the bundled strategies in `strategies/*.yaml`.
 *
 * The skills API returns the YAML `display_name` / `description`, which are
 * Chinese only. `zh` mirrors the bundled YAML so a skill is only translated
 * while the API still returns the bundled text; a user override or custom
 * skill with the same id keeps whatever text the API returns.
 */
export const BUILTIN_STRATEGY_TEXT: Record<string, Record<UiLanguage, StrategyText>> = {
  bottom_volume: {
    zh: { name: 'Bottom Volume Surge', description: 'Detects a volume surge at the bottom after a prolonged decline, a potential trend-reversal signal.' },
    en: { name: 'Bottom Volume Surge', description: 'Detects a volume surge at the bottom after a prolonged decline, a potential trend-reversal signal.' },
  },
  box_oscillation: {
    zh: { name: 'Box Range Trading', description: 'Identifies the price box range: buy near the bottom and trim near the top. Suited to sideways markets.' },
    en: { name: 'Box Range Trading', description: 'Identifies the price box range: buy near the bottom and trim near the top. Suited to sideways markets.' },
  },
  bull_trend: {
    zh: { name: 'Default Bull Trend', description: 'Default stock analysis strategy: identifies bullish moving-average alignment, trend continuation and pullback entry opportunities.' },
    en: { name: 'Default Bull Trend', description: 'Default stock analysis strategy: identifies bullish moving-average alignment, trend continuation and pullback entry opportunities.' },
  },
  chan_theory: {
    zh: { name: 'Chan Theory', description: 'Uses Chan Theory strokes, segments and pivots to judge trend level, buy/sell points and divergence signals.' },
    en: { name: 'Chan Theory', description: 'Uses Chan Theory strokes, segments and pivots to judge trend level, buy/sell points and divergence signals.' },
  },
  dragon_head: {
    zh: { name: 'Dragon Head', description: 'Identifies sector-leading stocks during sector rotation. Suited to sector breakouts or new industry catalysts.' },
    en: { name: 'Dragon Head', description: 'Identifies sector-leading stocks during sector rotation. Suited to sector breakouts or new industry catalysts.' },
  },
  emotion_cycle: {
    zh: { name: 'Sentiment Cycle', description: 'Uses market sentiment, turnover and price-volume structure to spot sentiment lows (panic bottoms) and highs (euphoric tops) for contrarian positioning.' },
    en: { name: 'Sentiment Cycle', description: 'Uses market sentiment, turnover and price-volume structure to spot sentiment lows (panic bottoms) and highs (euphoric tops) for contrarian positioning.' },
  },
  event_driven: {
    zh: { name: 'Event Driven', description: 'Assesses catalyst strength, likelihood of realization and risk boundaries around earnings, policy, M&A, orders and product launches.' },
    en: { name: 'Event Driven', description: 'Assesses catalyst strength, likelihood of realization and risk boundaries around earnings, policy, M&A, orders and product launches.' },
  },
  expectation_repricing: {
    zh: { name: 'Expectation Repricing', description: 'Analyzes shifts in earnings, policy and valuation expectations to find expectation-gap recovery or pullback risk after overheated expectations.' },
    en: { name: 'Expectation Repricing', description: 'Analyzes shifts in earnings, policy and valuation expectations to find expectation-gap recovery or pullback risk after overheated expectations.' },
  },
  growth_quality: {
    zh: { name: 'Growth Quality', description: 'Combines revenue and profit growth, ROE, cash flow and industry headroom to identify high-quality growth stocks and growth-stall risk.' },
    en: { name: 'Growth Quality', description: 'Combines revenue and profit growth, ROE, cash flow and industry headroom to identify high-quality growth stocks and growth-stall risk.' },
  },
  hot_theme: {
    zh: { name: 'Hot Theme', description: 'Tracks policy, industry and market hot spots to judge theme strength, sector spillover and the relative strength of individual stocks.' },
    en: { name: 'Hot Theme', description: 'Tracks policy, industry and market hot spots to judge theme strength, sector spillover and the relative strength of individual stocks.' },
  },
  ma_golden_cross: {
    zh: { name: 'MA Golden Cross', description: 'Detects moving-average golden crosses confirmed by volume, a classic trend reversal/continuation signal.' },
    en: { name: 'MA Golden Cross', description: 'Detects moving-average golden crosses confirmed by volume, a classic trend reversal/continuation signal.' },
  },
  one_yang_three_yin: {
    zh: { name: 'One Yang Three Yin', description: 'Detects the one-yang-three-yin candlestick consolidation pattern, a trend-continuation entry signal.' },
    en: { name: 'One Yang Three Yin', description: 'Detects the one-yang-three-yin candlestick consolidation pattern, a trend-continuation entry signal.' },
  },
  shrink_pullback: {
    zh: { name: 'Shrink Volume Pullback', description: 'Detects low-volume pullbacks to moving-average support, an ideal trend-continuation entry point.' },
    en: { name: 'Shrink Volume Pullback', description: 'Detects low-volume pullbacks to moving-average support, an ideal trend-continuation entry point.' },
  },
  volume_breakout: {
    zh: { name: 'Volume Breakout', description: 'Detects breakouts above resistance on rising volume. Suited to prices approaching a known resistance level.' },
    en: { name: 'Volume Breakout', description: 'Detects breakouts above resistance on rising volume. Suited to prices approaching a known resistance level.' },
  },
  wave_theory: {
    zh: { name: 'Elliott Wave Theory', description: 'Uses Elliott Wave impulse and corrective structures to judge the current wave and potential price targets.' },
    en: { name: 'Elliott Wave Theory', description: 'Uses Elliott Wave impulse and corrective structures to judge the current wave and potential price targets.' },
  },
  bollinger_squeeze: {
    zh: { name: 'Bollinger Squeeze', description: 'Detects directional volume breakouts after extreme Bollinger bandwidth compression using ATR expansion and ADX confirmation.' },
    en: { name: 'Bollinger Squeeze', description: 'Detects directional volume breakouts after extreme Bollinger bandwidth compression using ATR expansion and ADX confirmation.' },
  },
  rsi_mean_reversion: {
    zh: { name: 'RSI/KDJ Mean Reversion', description: 'Filters strong trends with ADX in sideways markets and captures rebound setups via RSI oversold, low KDJ crosses, and lower-band deviations.' },
    en: { name: 'RSI/KDJ Mean Reversion', description: 'Filters strong trends with ADX in sideways markets and captures rebound setups via RSI oversold, low KDJ crosses, and lower-band deviations.' },
  },
  turtle_donchian: {
    zh: { name: 'Turtle Donchian', description: 'Classic Turtle rule system entering on 20-day Donchian breakouts with 10-day low or 2x ATR stops and volatility-sized risk.' },
    en: { name: 'Turtle Donchian', description: 'Classic Turtle rule system entering on 20-day Donchian breakouts with 10-day low or 2x ATR stops and volatility-sized risk.' },
  },
  momentum_quality: {
    zh: { name: 'Momentum Low-Vol Quality', description: 'Blends 20/60-day momentum with annualized volatility and max-drawdown limits, confirmed by VWAP and OBV money flow.' },
    en: { name: 'Momentum Low-Vol Quality', description: 'Blends 20/60-day momentum with annualized volatility and max-drawdown limits, confirmed by VWAP and OBV money flow.' },
  },
  vcp_breakout: {
    zh: { name: 'VCP Breakout', description: 'Based on Minervini Volatility Contraction Pattern, screens Stage-2 leaders with tightening range and dry volume near highs.' },
    en: { name: 'VCP Breakout', description: 'Based on Minervini Volatility Contraction Pattern, screens Stage-2 leaders with tightening range and dry volume near highs.' },
  },
};

export type StrategyCategoryId = 'all' | 'quant' | 'trend' | 'pattern_reversal' | 'framework';

export const BUILTIN_STRATEGY_CATEGORIES: readonly StrategyCategoryId[] = [
  'all',
  'quant',
  'trend',
  'pattern_reversal',
  'framework',
] as const;

export const STRATEGY_CATEGORY_LABELS: Record<StrategyCategoryId, Record<UiLanguage, string>> = {
  all: { zh: 'All', en: 'All' },
  quant: { zh: 'Quant', en: 'Quant' },
  trend: { zh: 'Trend', en: 'Trend' },
  pattern_reversal: { zh: 'Pattern & Reversal', en: 'Pattern & Reversal' },
  framework: { zh: 'Framework', en: 'Framework' },
};

const STRATEGY_CATEGORY_MAP: Record<string, Exclude<StrategyCategoryId, 'all'>> = {
  bollinger_squeeze: 'quant',
  rsi_mean_reversion: 'quant',
  turtle_donchian: 'quant',
  momentum_quality: 'quant',
  vcp_breakout: 'quant',
  bull_trend: 'trend',
  dragon_head: 'trend',
  ma_golden_cross: 'trend',
  shrink_pullback: 'trend',
  volume_breakout: 'trend',
  bottom_volume: 'pattern_reversal',
  one_yang_three_yin: 'pattern_reversal',
  box_oscillation: 'framework',
  chan_theory: 'framework',
  emotion_cycle: 'framework',
  event_driven: 'framework',
  expectation_repricing: 'framework',
  growth_quality: 'framework',
  hot_theme: 'framework',
  wave_theory: 'framework',
};

const API_CATEGORY_TO_PICKER: Record<string, Exclude<StrategyCategoryId, 'all'>> = {
  quant: 'quant',
  trend: 'trend',
  pattern: 'pattern_reversal',
  reversal: 'pattern_reversal',
  pattern_reversal: 'pattern_reversal',
  framework: 'framework',
  general: 'framework',
};

/** Resolve UI display category bucket for a built-in or custom strategy id. */
export function getStrategyCategory(
  id: string,
  apiCategory?: string | null,
): Exclude<StrategyCategoryId, 'all'> {
  if (typeof apiCategory === 'string') {
    const normalized = apiCategory.trim().toLowerCase();
    if (Object.hasOwn(API_CATEGORY_TO_PICKER, normalized)) {
      return API_CATEGORY_TO_PICKER[normalized];
    }
  }
  if (Object.hasOwn(STRATEGY_CATEGORY_MAP, id)) {
    return STRATEGY_CATEGORY_MAP[id];
  }
  return 'framework';
}

/** Returns the skill with built-in display text translated for the active UI language. */
export function localizeSkill<T extends LocalizableSkill>(skill: T, language: UiLanguage): T {
  // Skill ids come from the API (custom YAML names included), so only look up
  // own keys: ids such as `constructor` must not resolve to Object.prototype.
  if (language === 'zh' || !Object.hasOwn(BUILTIN_STRATEGY_TEXT, skill.id)) {
    return skill;
  }
  const text = BUILTIN_STRATEGY_TEXT[skill.id];
  const localized = text[language];
  return {
    ...skill,
    name: skill.name === text.zh.name ? localized.name : skill.name,
    description: skill.description === text.zh.description ? localized.description : skill.description,
  };
}

/**
 * Localizes a historical/fallback skill display name without treating display
 * names as built-in strategy IDs (prevents custom skills named e.g.
 * `ma_golden_cross` from being mislabeled as the built-in strategy).
 */
export function localizeBuiltInSkillDisplayName(name: string, language: UiLanguage): string {
  if (language === 'en' && name === '通用') {
    return 'General';
  }
  if (language === 'zh' && name === 'General') {
    return '通用';
  }
  const sourceLocale: UiLanguage = language === 'en' ? 'zh' : 'en';
  for (const entry of Object.values(BUILTIN_STRATEGY_TEXT)) {
    if (entry[sourceLocale].name === name) {
      return entry[language].name;
    }
  }
  return name;
}

/** Resolves message skill badges/headers using skill IDs when present and display-name lookup otherwise. */
export function resolveMessageSkillLabels(
  msg: MessageSkillSource,
  language: UiLanguage,
  availableSkills?: ReadonlyArray<LocalizableSkill>,
): string[] {
  const skillIds = msg.skills?.length
    ? msg.skills
    : msg.skill
      ? [msg.skill]
      : [];
  const rawNames = msg.skillNames?.length
    ? msg.skillNames
    : msg.skillName
      ? [msg.skillName]
      : [];

  if (skillIds.length > 0) {
    return skillIds.map((id, index) => {
      const rawName = rawNames[index];
      const matched = availableSkills?.find((skill) => skill.id === id);
      if (matched) {
        return localizeSkill(matched, language).name;
      }
      if (Object.hasOwn(BUILTIN_STRATEGY_TEXT, id)) {
        const entry = BUILTIN_STRATEGY_TEXT[id];
        if (!rawName || rawName === id || rawName === entry.zh.name || rawName === entry.en.name) {
          return entry[language].name;
        }
        return rawName;
      }
      const fallback = rawName || id;
      if (language === 'en' && fallback === '通用') {
        return 'General';
      }
      if (language === 'zh' && fallback === 'General') {
        return '通用';
      }
      return fallback;
    });
  }

  return rawNames.map((name) => localizeBuiltInSkillDisplayName(name, language));
}

/** @deprecated Prefer `resolveMessageSkillLabels` / `localizeBuiltInSkillDisplayName`. */
export function localizeSkillLabel(name: string, language: UiLanguage): string {
  return localizeBuiltInSkillDisplayName(name, language);
}
