# -*- coding: utf-8 -*-
"""US-focused market data provider package.

Supports automatic fallback across US equity providers:
1. YfinanceFetcher (free default — daily OHLCV, quotes, fundamentals, US indices)
2. FinnhubFetcher (optional, when FINNHUB_API_KEY is configured)
3. AlphaVantageFetcher (optional, when ALPHAVANTAGE_API_KEY is configured)
"""

from .base import BaseFetcher, DataFetcherManager
from .yfinance_fetcher import YfinanceFetcher
from .finnhub_fetcher import FinnhubFetcher
from .alphavantage_fetcher import AlphaVantageFetcher
from .us_index_mapping import (
    US_INDEX_MAPPING,
    get_us_index_yf_symbol,
    is_us_index_code,
    is_us_stock_code,
)


def is_hk_stock_code(stock_code: str) -> bool:  # noqa: ARG001
    """Compatibility stub: HK equities are stripped in this US-only fork."""
    return False


__all__ = [
    "BaseFetcher",
    "DataFetcherManager",
    "YfinanceFetcher",
    "FinnhubFetcher",
    "AlphaVantageFetcher",
    "is_us_index_code",
    "is_us_stock_code",
    "is_hk_stock_code",
    "get_us_index_yf_symbol",
    "US_INDEX_MAPPING",
]
