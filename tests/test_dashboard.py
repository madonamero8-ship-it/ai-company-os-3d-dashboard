"""Automated Python + Node smoke tests for AI Company City OS 3D Dashboard."""

from __future__ import annotations

import json
import subprocess
import threading
import unittest
import urllib.request
from pathlib import Path

import server

ROOT = Path(__file__).resolve().parent.parent


class TestAICompanyOSDashboard(unittest.TestCase):
    def test_agents_config_schema_and_pipeline_order(self) -> None:
        cfg = json.loads((ROOT / "agents_config.json").read_text(encoding="utf-8"))

        # Verify all 7 required specialized AI agents
        expected_agents = {
            "director",
            "lead_intelligence",
            "sales_followup",
            "seo_aeo",
            "content_studio",
            "marketing",
            "client_success",
        }
        actual_agents = {a["id"] for a in cfg["agents"]}
        self.assertEqual(actual_agents, expected_agents)
        for agent in cfg["agents"]:
            for key in ("name_en", "name_ar", "role_en", "role_ar", "grid", "kpis", "tools"):
                self.assertIn(key, agent)

        # Verify exact 6-stage lead pipeline order
        stage_ids = [s["id"] for s in cfg["pipeline_stages"]]
        self.assertEqual(
            stage_ids,
            ["ENTER", "RESEARCH", "PIPELINE", "APPROVAL", "DELIVERY", "RETAIN"],
        )

        # Verify all connection endpoints reference valid agents
        for conn in cfg["connections"]:
            self.assertIn(conn["from"], actual_agents)
            self.assertIn(conn["to"], actual_agents)

    def test_html_and_javascript_syntax(self) -> None:
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for required_id in ("cityCanvas", "stepperTrack", "runSimBtn", "exportJsonBtn", "langToggleBtn"):
            self.assertIn(f'id="{required_id}"', html)
        self.assertIn("styles.css", html)
        self.assertIn("app.js", html)

        proc = subprocess.run(
            ["node", "--check", str(ROOT / "app.js")],
            capture_output=True,
            text=True,
        )
        self.assertEqual(proc.returncode, 0, f"app.js syntax error: {proc.stderr}")

    def test_live_http_backend_endpoints(self) -> None:
        httpd = server.create_http_server("127.0.0.1", 0)
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            # 1. GET /api/health
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                health = json.loads(resp.read().decode("utf-8"))
                self.assertEqual(health["status"], "ok")
                self.assertEqual(health["agents_count"], 7)
                self.assertEqual(health["stages_count"], 6)

            # 2. GET /api/config
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/config", timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                cfg = json.loads(resp.read().decode("utf-8"))
                self.assertEqual(len(cfg["agents"]), 7)

            # 3. POST /api/simulate
            req = urllib.request.Request(
                f"http://127.0.0.1:{port}/api/simulate",
                data=json.dumps({"company": "Cairo Smart Retail", "value_usd": 55000}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                sim = json.loads(resp.read().decode("utf-8"))
                self.assertEqual(sim["agents_engaged"], 7)
                self.assertEqual(
                    sim["pipeline_order"],
                    ["ENTER", "RESEARCH", "PIPELINE", "APPROVAL", "DELIVERY", "RETAIN"],
                )
                self.assertEqual(len(sim["steps"]), 6)

            # 4. GET / serves index.html
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=5) as resp:
                self.assertEqual(resp.status, 200)
                body = resp.read().decode("utf-8")
                self.assertIn("AI Company City OS", body)
        finally:
            httpd.shutdown()
            httpd.server_close()


if __name__ == "__main__":
    unittest.main()
