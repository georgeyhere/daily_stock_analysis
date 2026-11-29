"""Regression tests for the US-only English fork defaults and stripped CN surface."""

from __future__ import annotations

import data_provider
from data_provider import DataFetcherManager
from src.config import Config
from src.core.market_profile import get_profile
from src.notification import NotificationService
from src.utils.market_review_region import (
    normalize_market_review_region_lenient,
    normalize_market_review_region_strict,
)


def _has_cjk(text: str) -> bool:
    return any("\u4e00" <= ch <= "\u9fff" for ch in text)


def test_config_defaults_to_us_and_english():
    cfg = Config()
    assert cfg.report_language == "en"
    assert cfg.market_review_region == "us"
    assert cfg.enable_chip_distribution is False
    assert "yfinance" in cfg.realtime_source_priority


def test_default_data_fetchers_are_us_only():
    mgr = DataFetcherManager()
    names = [f.name for f in mgr._fetchers]
    assert names == ["YfinanceFetcher"]
    for removed in ("EfinanceFetcher", "AkshareFetcher", "TushareFetcher", "BaostockFetcher", "PytdxFetcher"):
        assert not hasattr(data_provider, removed)


def test_us_market_profile_has_english_queries():
    profile = get_profile("us")
    assert profile.region == "us"
    assert profile.mood_index_code == "SPX"
    assert profile.news_queries
    assert all(not _has_cjk(q) for q in profile.news_queries)
    assert not _has_cjk(profile.prompt_index_hint)


def test_market_review_region_us_only():
    assert normalize_market_review_region_lenient(None) == "us"
    assert normalize_market_review_region_lenient("") == "us"
    assert normalize_market_review_region_strict("us") == "us"


def test_notification_service_initializes_without_cn_senders():
    svc = NotificationService()
    assert isinstance(svc.get_available_channels(), list)
    for removed_method in ("send_to_wechat", "send_to_feishu", "send_to_dingtalk", "send_to_pushplus"):
        assert not hasattr(svc, removed_method)
