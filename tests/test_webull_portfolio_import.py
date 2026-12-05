# -*- coding: utf-8 -*-
"""Regression tests for Webull US CSV portfolio import."""

from __future__ import annotations

import os
import tempfile
import unittest
from pathlib import Path

from src.config import Config
from src.services.portfolio_import_service import PortfolioImportService
from src.services.portfolio_service import PortfolioService
from src.storage import DatabaseManager


SAMPLE_WEBULL_CSV = """Name,Symbol,Side,Status,Filled,Total Qty,Price,Avg Price,Time-in-Force,Placed Time,Filled Time
Nvidia Corporation,NVDA,Sell,Filled,2,2,@170.5000000000,170.5000000000,DAY,11/23/2026 12:38:16 EST,11/23/2026 12:38:16 EST
Northrop Grumman,NOC,Buy,Filled,2.7963,2.7963,@535.9100000000,535.9100000000,DAY,11/20/2026 10:15:00 EST,11/20/2026 10:15:01 EST
Apple Inc,AAPL,Buy,Cancelled,0,5,@220.0000000000,,DAY,11/19/2026 09:30:00 EST,
Apple Inc,AAPL,Buy,Failed,0,1,@220.0000000000,,DAY,11/18/2026 09:30:00 EST,
Nvidia Corporation,NVDA,Buy,Filled,5,5,@165.9878000000,165.9878000000,DAY,07/09/2020 14:39:12 EDT,07/09/2020 14:39:12 EDT
"""

SAMPLE_WEBULL_CSV_UPDATED = """Name,Symbol,Side,Status,Filled,Total Qty,Price,Avg Price,Time-in-Force,Placed Time,Filled Time
Alphabet Inc,GOOG,Buy,Filled,4,4,@274.4010000000,274.4010000000,DAY,11/24/2026 09:39:45 EST,11/24/2026 09:39:45 EST
""" + "\n".join(SAMPLE_WEBULL_CSV.splitlines()[1:]) + "\n"


class WebullPortfolioImportTestCase(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        data_dir = Path(self.temp_dir.name)
        self.env_path = data_dir / ".env"
        self.db_path = data_dir / "webull_import_test.db"
        self.env_path.write_text(
            f"STOCK_LIST=NVDA\nDATABASE_PATH={self.db_path}\n",
            encoding="utf-8",
        )
        os.environ["ENV_FILE"] = str(self.env_path)
        os.environ["DATABASE_PATH"] = str(self.db_path)
        Config.reset_instance()
        DatabaseManager.reset_instance()
        self.service = PortfolioService()
        self.import_service = PortfolioImportService(portfolio_service=self.service)

    def tearDown(self) -> None:
        DatabaseManager.reset_instance()
        Config.reset_instance()
        os.environ.pop("ENV_FILE", None)
        os.environ.pop("DATABASE_PATH", None)
        self.temp_dir.cleanup()

    def test_generic_us_broker_registered_only(self) -> None:
        brokers = {item["broker"]: item for item in self.import_service.list_supported_brokers()}
        self.assertEqual(list(brokers.keys()), ["generic_us"])
        self.assertIn("webull", brokers["generic_us"]["aliases"])

    def test_webull_parse_sorts_chronologically_and_filters_status(self) -> None:
        parsed = self.import_service.parse_trade_csv(
            broker="webull",
            content=SAMPLE_WEBULL_CSV.encode("utf-8"),
        )
        self.assertEqual(parsed["record_count"], 3)
        self.assertEqual(parsed["skipped_count"], 2)
        self.assertEqual([r["symbol"] for r in parsed["records"]], ["NVDA", "NOC", "NVDA"])
        self.assertEqual([r["side"] for r in parsed["records"]], ["buy", "buy", "sell"])
        self.assertAlmostEqual(parsed["records"][1]["quantity"], 2.7963, places=4)
        self.assertEqual(parsed["records"][0]["currency"], "USD")
        self.assertEqual(parsed["records"][0]["market"], "us")

    def test_webull_commit_and_reimport_with_prepended_rows_deduplicates(self) -> None:
        account = self.service.create_account(
            name="Webull Main",
            broker="webull",
            market="us",
            base_currency="USD",
        )
        account_id = account["id"]

        parsed1 = self.import_service.parse_trade_csv(
            broker="webull",
            content=SAMPLE_WEBULL_CSV.encode("utf-8"),
        )
        res1 = self.import_service.commit_trade_records(
            account_id=account_id,
            broker="webull",
            records=parsed1["records"],
        )
        self.assertEqual(res1["inserted_count"], 3)
        self.assertEqual(res1["failed_count"], 0)

        # Re-importing a newer export with 1 prepended order should skip the 3 existing rows
        parsed2 = self.import_service.parse_trade_csv(
            broker="webull",
            content=SAMPLE_WEBULL_CSV_UPDATED.encode("utf-8"),
        )
        res2 = self.import_service.commit_trade_records(
            account_id=account_id,
            broker="webull",
            records=parsed2["records"],
        )
        self.assertEqual(res2["inserted_count"], 1)
        self.assertEqual(res2["duplicate_count"], 3)
        self.assertEqual(res2["failed_count"], 0)


if __name__ == "__main__":
    unittest.main()
