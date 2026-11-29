# -*- coding: utf-8 -*-
"""Market-review region normalization (US-only fork)."""

from typing import Optional

MARKET_REVIEW_REGION_ORDER = ("us",)
MARKET_REVIEW_REGION_SET = frozenset(MARKET_REVIEW_REGION_ORDER)
MARKET_REVIEW_REGION_ALL = "us"
MARKET_REVIEW_REGION_VALID_INPUTS = ("us",)


def normalize_market_review_region_lenient(value: Optional[str]) -> Optional[str]:
    """Normalize config input; empty/default resolves to ``us``."""
    normalized = str(value or "us").strip().lower()
    if normalized in ("us", "both", "all"):
        return "us"
    if "," in normalized:
        tokens = {t.strip() for t in normalized.split(",") if t.strip()}
        if "us" in tokens:
            return "us"
    return "us"


def normalize_market_review_region_strict(value: str) -> str:
    """Validate request-scoped market-review region (US only)."""
    normalized = value.strip().lower()
    if not normalized:
        raise ValueError("region must not be empty; valid value: us")
    tokens = [t.strip() for t in normalized.split(",")]
    if any(not t for t in tokens):
        raise ValueError("region must not contain empty items; valid value: us")
    if set(tokens) != {"us"}:
        raise ValueError(f"unsupported market region: {value!r}; this US-only fork supports: us")
    return "us"
