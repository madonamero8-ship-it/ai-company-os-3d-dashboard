# AGENTS.md — AI Agent Operating Instructions

## Project Identity
- **Repository:** `madonamero8-ship-it/ai-company-os-3d-dashboard`
- **Author:** Eng. Ibrahim Elghazaly (م. إبراهيم الغزالي) — AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy
- **Website:** https://tantajobs.com
- **Projects Portfolio:** https://tantajobs.com/projects
- **WhatsApp:** +20 109 803 0332
- **License:** MIT

## Architecture Overview
Isometric "AI Company City OS" command center orchestrating **7 specialized AI agents**:
1. `director` — Executive Orchestration HQ
2. `lead_intelligence` — Data & Enrichment Tower
3. `sales_followup` — Revenue & CRM Hub
4. `seo_aeo` — Search & AI Visibility Lab
5. `content_studio` — Generative Media Factory
6. `marketing` — Growth & Demand Engine
7. `client_success` — Retention & Executive Care

Across a live 6-stage lead lifecycle: `ENTER -> RESEARCH -> PIPELINE -> APPROVAL -> DELIVERY -> RETAIN`.

## File Map
- `agents_config.json`: Canonical multi-agent topology, coordinates, KPIs, bilingual strings, and pipeline stages.
- `index.html`, `styles.css`, `app.js`: Zero-build isometric HTML5 Canvas UI with bilingual EN/AR toggle, live simulation stepper, agent inspector, event bus, and JSON export.
- `server.py`: Dual-mode backend (FastAPI ASGI when installed, zero-dependency Python stdlib `ThreadingHTTPServer` fallback).
- `tests/test_dashboard.py`: Validates `agents_config.json`, HTML DOM anchors, JS syntax via `node --check`, and live HTTP API endpoints.

## Standard Commands
```bash
# Run automated smoke & API tests
python3 -m unittest discover -s tests -v

# Check JS syntax directly
node --check app.js

# Start local dashboard server (stdlib, zero dependencies)
python3 server.py --port 8088

# Optional: run via FastAPI/Uvicorn
uvicorn server:app --reload --port 8088
```
