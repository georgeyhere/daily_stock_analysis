# -*- coding: utf-8 -*-
"""Market review profile configuration (US equities)."""

from dataclasses import dataclass
from typing import List


@dataclass
class MarketProfile:
    """Market review metadata for US equities."""

    region: str  # "us"
    mood_index_code: str
    news_queries: List[str]
    prompt_index_hint: str
    has_market_stats: bool
    has_sector_rankings: bool


US_PROFILE = MarketProfile(
    region="us",
    mood_index_code="SPX",
    news_queries=[
        "US stock market recap today",
        "S&P 500 NASDAQ Dow Jones market news",
        "Wall Street earnings Fed macro outlook",
    ],
    prompt_index_hint=(
        "Analyze S&P 500, NASDAQ, Dow Jones, and Russell 2000 trends, "
        "noting sector leadership and macro drivers from the provided data."
    ),
    has_market_stats=False,
    has_sector_rankings=False,
)

# Compatibility alias if legacy callers still reference CN_PROFILE
CN_PROFILE = US_PROFILE


def get_profile(region: str = "us") -> MarketProfile:  # noqa: ARG001
    """Always return the US market profile in this US-only fork."""
    return US_PROFILE
