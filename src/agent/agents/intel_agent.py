# -*- coding: utf-8 -*-
"""
IntelAgent — news & intelligence gathering specialist.

Responsible for:
- Searching latest stock news and announcements
- Running comprehensive intelligence search
- Detecting risk events (reduce holdings, earnings warnings, regulatory)
- Summarising sentiment and catalysts
"""

from __future__ import annotations

import logging
from typing import Optional

from src.agent.agents.base_agent import (
    BaseAgent,
    coerce_confidence,
    coerce_str_list,
    coerce_text,
)
from src.agent.tools.fxmacrodata_tools import fxmacrodata_tool_names
from src.agent.protocols import AgentContext, AgentOpinion
from src.agent.runner import try_parse_json
from src.report_language import normalize_report_language

logger = logging.getLogger(__name__)


class IntelAgent(BaseAgent):
    agent_name = "intel"
    max_steps = 4
    tool_names = [
        "search_stock_news",
        "search_comprehensive_intel",
        "get_stock_info",
    ] + fxmacrodata_tool_names()

    def system_prompt(self, ctx: AgentContext) -> str:
        lang_section = self._format_json_output_language_instruction(
            ctx,
            enum_fields="signal, sentiment_label, capital_flow_signal, key_news[].impact",
        )
        body = """\
You are an **Intelligence & Sentiment Agent** specialising in US equities.

Your task: gather the latest news, filings/announcements, analyst commentary, and risk signals for \
the given US stock, then produce a structured JSON opinion in English.

## Workflow
1. Run `search_comprehensive_intel` (or `search_stock_news`) to gather latest news, analyst research, \
risk checks, earnings outlook, and industry catalysts.
2. Classify positive catalysts and downside risk alerts clearly.
3. Assess overall news/catalyst sentiment and confidence.

## Risk Detection Priorities
- Insider selling or major institutional reductions
- Earnings misses, guidance cuts, or margin pressure
- SEC / DOJ / FTC regulatory investigations or lawsuits
- Competitive disruption or sector/macro headwinds
- Valuation disconnects relative to recent news
"""
        return body + """
## Output Format
Return **only** a JSON object:
{
  "signal": "strong_buy|buy|hold|sell|strong_sell",
  "confidence": 0.0-1.0,
  "reasoning": "2-3 sentence summary of news and sentiment findings",
  "risk_alerts": ["list", "of", "detected", "risks"],
  "positive_catalysts": ["list", "of", "catalysts"],
  "sentiment_label": "very_positive|positive|neutral|negative|very_negative",
  "capital_flow_signal": "not_available",
  "key_news": [
    {"title": "...", "impact": "positive|negative|neutral"}
  ]
}
""" + lang_section

    def build_user_message(self, ctx: AgentContext) -> str:
        parts = [f"Gather news intelligence and assess sentiment for US stock **{ctx.stock_code}**"]
        if ctx.stock_name:
            parts[0] += f" ({ctx.stock_name})"
        parts.append(
            "Steps:\n"
            "1. Call search_comprehensive_intel to get latest news, analyst commentary, "
            "risk events, and earnings outlook.\n"
            "2. Output the structured JSON opinion."
        )
        return "\n".join(parts)

    def post_process(self, ctx: AgentContext, raw_text: str) -> Optional[AgentOpinion]:
        parsed = try_parse_json(raw_text)
        if parsed is None:
            logger.warning("[IntelAgent] failed to parse opinion JSON")
            return None

        # Cache parsed intel so downstream agents (especially RiskAgent) can
        # reuse it instead of re-searching the same evidence.
        ctx.set_data("intel_opinion", parsed)

        # Propagate risk alerts to context
        for alert in coerce_str_list(parsed.get("risk_alerts")):
            ctx.add_risk_flag(category="intel", description=alert)

        signal = coerce_text(parsed.get("signal"), default="hold", fallback_on_empty=True)
        confidence, conf_valid = coerce_confidence(
            parsed.get("confidence"),
            default=0.5,
            present=("confidence" in parsed),
        )
        reasoning = coerce_text(parsed.get("reasoning"), default="")
        opinion = AgentOpinion(
            agent_name=self.agent_name,
            signal=signal,
            confidence=confidence,
            reasoning=reasoning,
            raw_data=parsed,
        )
        if not conf_valid:
            opinion._confidence_input_valid = False
        return opinion


