#!/usr/bin/env python3
"""
AI Company City OS — Lightweight FastAPI / Stdlib HTTP Backend
==============================================================
Author:  Eng. Ibrahim Elghazaly (م. إبراهيم الغزالي)
Role:    AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy
Web:     https://tantajobs.com | https://tantajobs.com/projects
Contact: WhatsApp +20 109 803 0332
License: MIT

Serves the isometric AI Company OS web dashboard and provides JSON REST APIs:
  - GET  /api/health    : Server status & loaded agent roster count
  - GET  /api/config    : Full `agents_config.json` topology
  - POST /api/simulate  : Deterministic 6-stage lead pipeline execution trace
"""

from __future__ import annotations

import argparse
import json
import mimetypes
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parent
CONFIG_PATH = BASE_DIR / "agents_config.json"


def load_config() -> Dict[str, Any]:
    """Read and parse `agents_config.json`."""
    return json.loads(CONFIG_PATH.read_text(encoding="utf-8"))


def run_pipeline_simulation(payload: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Execute a deterministic 6-stage multi-agent lead journey across all 7 agents."""
    cfg = load_config()
    agents_by_id = {a["id"]: a for a in cfg["agents"]}
    payload = payload or {}

    default_lead = cfg["demo_leads"][0]
    lead_company = str(payload.get("company") or default_lead["company_en"])
    deal_value = float(payload.get("value_usd") or default_lead["value_usd"])
    lead_id = str(payload.get("lead_id") or default_lead["id"])

    steps: List[Dict[str, Any]] = []
    total_latency_ms = 0
    for stage in cfg["pipeline_stages"]:
        owner = agents_by_id[stage["owner_agent"]]
        support_ids = stage.get("support_agents", [])
        support_names = [agents_by_id[sid]["name_en"] for sid in support_ids if sid in agents_by_id]
        step_latency = int(owner["kpis"]["latency_ms"]) + sum(
            int(agents_by_id[sid]["kpis"]["latency_ms"]) for sid in support_ids if sid in agents_by_id
        )
        total_latency_ms += step_latency
        steps.append(
            {
                "stage": stage["id"],
                "label_ar": stage["label_ar"],
                "owner_agent_id": owner["id"],
                "owner_agent_name": owner["name_en"],
                "support_agents": support_names,
                "handoff_to": stage["handoff_to"],
                "action_en": f"[{lead_company}] {owner['sample_action_en']}",
                "action_ar": f"[{lead_company}] {owner['sample_action_ar']}",
                "latency_ms": step_latency,
                "status": "COMPLETED",
            }
        )

    return {
        "simulation_id": f"SIM-{int(datetime.now(timezone.utc).timestamp())}",
        "timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "lead": {
            "id": lead_id,
            "company": lead_company,
            "value_usd": deal_value,
        },
        "pipeline_order": [s["id"] for s in cfg["pipeline_stages"]],
        "agents_engaged": len(cfg["agents"]),
        "total_latency_ms": total_latency_ms,
        "steps": steps,
    }


# Optional FastAPI ASGI app when `fastapi` is installed
try:
    from fastapi import FastAPI
    from fastapi.responses import FileResponse, JSONResponse

    app = FastAPI(
        title="AI Company City OS Backend",
        version="1.0.0",
        description="Isometric Multi-Agent Command Center API by Eng. Ibrahim Elghazaly",
    )

    @app.get("/api/health")
    def api_health() -> JSONResponse:
        cfg = load_config()
        return JSONResponse(
            {
                "status": "ok",
                "engine": "fastapi",
                "agents_count": len(cfg["agents"]),
                "stages_count": len(cfg["pipeline_stages"]),
            }
        )

    @app.get("/api/config")
    def api_config() -> JSONResponse:
        return JSONResponse(load_config())

    @app.post("/api/simulate")
    def api_simulate(body: Optional[Dict[str, Any]] = None) -> JSONResponse:
        return JSONResponse(run_pipeline_simulation(body))

    @app.get("/")
    def serve_root() -> FileResponse:
        return FileResponse(BASE_DIR / "index.html")

except ImportError:
    app = None  # Stdlib ThreadingHTTPServer fallback runs cleanly with zero dependencies


class DashboardRequestHandler(BaseHTTPRequestHandler):
    """Zero-dependency HTTP handler serving static UI files and JSON REST APIs."""

    server_version = "AICompanyOS/1.0"

    def _send_json(self, data: Dict[str, Any], status: int = HTTPStatus.OK) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _serve_file(self, file_path: Path) -> None:
        if not file_path.exists() or not file_path.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "Resource not found")
            return
        # Guard against path traversal
        try:
            file_path.resolve().relative_to(BASE_DIR.resolve())
        except ValueError:
            self.send_error(HTTPStatus.FORBIDDEN, "Forbidden path")
            return

        content = file_path.read_bytes()
        mime, _ = mimetypes.guess_type(str(file_path))
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", f"{mime or 'application/octet-stream'}; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_GET(self) -> None:  # noqa: N802
        clean_path = self.path.split("?", 1)[0]
        if clean_path == "/api/health":
            cfg = load_config()
            self._send_json(
                {
                    "status": "ok",
                    "engine": "stdlib-http",
                    "agents_count": len(cfg["agents"]),
                    "stages_count": len(cfg["pipeline_stages"]),
                }
            )
            return
        if clean_path == "/api/config":
            self._send_json(load_config())
            return

        target = "index.html" if clean_path in ("/", "") else clean_path.lstrip("/")
        allowed = {"index.html", "app.js", "styles.css", "agents_config.json"}
        if target not in allowed:
            self.send_error(HTTPStatus.NOT_FOUND, "Not found")
            return
        self._serve_file(BASE_DIR / target)

    def do_POST(self) -> None:  # noqa: N802
        clean_path = self.path.split("?", 1)[0]
        if clean_path != "/api/simulate":
            self.send_error(HTTPStatus.NOT_FOUND, "Endpoint not found")
            return
        length = int(self.headers.get("Content-Length", "0"))
        body_raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(body_raw.decode("utf-8")) if body_raw.strip() else {}
        except json.JSONDecodeError:
            self._send_json({"error": "Invalid JSON body"}, status=HTTPStatus.BAD_REQUEST)
            return
        self._send_json(run_pipeline_simulation(payload))

    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        return


def create_http_server(host: str = "127.0.0.1", port: int = 8088) -> ThreadingHTTPServer:
    """Instantiate a local ThreadingHTTPServer bound to host:port."""
    return ThreadingHTTPServer((host, port), DashboardRequestHandler)


def main() -> int:
    parser = argparse.ArgumentParser(description="Run AI Company City OS Dashboard Server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8088)
    args = parser.parse_args()

    srv = create_http_server(args.host, args.port)
    print(f"AI Company City OS live at http://{args.host}:{args.port} (Ctrl+C to stop)")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
