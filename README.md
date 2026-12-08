# AI Company City OS — 3D Isometric Command Center 🏙️🤖

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![7 AI Agents](https://img.shields.io/badge/Multi--Agent-7%20Specialized%20Agents-0284c7.svg)](agents_config.json)
[![Bilingual AR/EN](https://img.shields.io/badge/UI-Arabic%20RTL%20%2B%20English%20LTR-059669.svg)](index.html)
[![Zero-Build Canvas](https://img.shields.io/badge/Frontend-Isometric%20HTML5%20Canvas-7c3aed.svg)](app.js)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2F%20Python%20HTTP-0891b2.svg)](server.py)

**Interactive Isometric "AI Company City OS" Command Center** visualizing **7 autonomous specialized AI agents** (`Director`, `Lead Intelligence`, `Sales Follow-Up`, `SEO & AEO`, `Content Studio`, `Marketing`, `Client Success`), animated 3D department towers & glowing data conduits, a live 6-stage lead pipeline stepper (`ENTER -> RESEARCH -> PIPELINE -> APPROVAL -> DELIVERY -> RETAIN`), bilingual Arabic/English toggle, real JSON snapshot export, and a lightweight FastAPI/HTTP simulation backend.

> **لوحة قيادة «مدينة الشركة الذكية» ثلاثية الأبعاد (AI Company City OS)** — مركز تحكم تفاعلي يُجسّد 7 وكلاء ذكاء اصطناعي متخصصين داخل مبانٍ ثلاثية الأبعاد متصلة بشبكة تدفق بيانات حية، مع مسار متكامل لدورة حياة العميل (`ENTER -> RESEARCH -> PIPELINE -> APPROVAL -> DELIVERY -> RETAIN`)، وضع محاكاة تفاعلي، دعم كامل للغتين العربية والإنجليزية، وتصدير فوري لحالة التشغيل بصيغة JSON.

---

## 🏗️ Multi-Agent Topology / معمارية الوكلاء السبعة

```mermaid
flowchart LR
    ENTER["1. ENTER\n(Director)"] --> RESEARCH["2. RESEARCH\n(Lead Intelligence)"]
    RESEARCH --> PIPELINE["3. PIPELINE\n(Sales Follow-Up)"]
    PIPELINE --> APPROVAL["4. APPROVAL\n(Director + Human Gate)"]
    APPROVAL --> DELIVERY["5. DELIVERY\n(SEO & AEO + Content Studio + Marketing)"]
    DELIVERY --> RETAIN["6. RETAIN\n(Client Success)"]
    RETAIN -.-> ENTER
```

---

## ✨ Features / المميزات الرئيسية

- **7 Specialized AI Department Nodes:** Click any 3D isometric building tower (`Director`, `Lead Intelligence`, `Sales Follow-Up`, `SEO & AEO`, `Content Studio`, `Marketing`, `Client Success`) to inspect live KPIs, model routing, and tool stacks.
- **6-Stage Lead Pipeline Stepper:** Step manually or click **Run Simulation** to watch enterprise MENA leads flow cleanly across `ENTER -> RESEARCH -> PIPELINE -> APPROVAL -> DELIVERY -> RETAIN` with live glowing data packets and real-time event logs.
- **Bilingual Arabic RTL / English LTR:** Instant one-click switch across all UI panels, agent titles, pipeline stages, and event logs.
- **Real JSON Telemetry Export:** Export the full live command center state, KPI snapshot, and orchestration audit log to `ai-company-os-snapshot.json`.
- **Dual-Stack Python Backend (`server.py`):** Exposes `GET /api/health`, `GET /api/config`, and `POST /api/simulate` via FastAPI when installed, or automatically runs with zero dependencies via Python's stdlib `ThreadingHTTPServer`.

---

## 🚀 Quickstart / التشغيل السريع

```bash
git clone https://github.com/madonamero8-ship-it/ai-company-os-3d-dashboard.git
cd ai-company-os-3d-dashboard

# 1. Run automated Python + Node smoke & HTTP API tests
python3 -m unittest discover -s tests -v

# 2. Launch the interactive Isometric Command Center locally
python3 server.py --port 8088
# Open http://127.0.0.1:8088 in your browser
```

Or run with FastAPI + Uvicorn:

```bash
pip install -r requirements.txt
uvicorn server:app --reload --port 8088
```

---

## 📁 Project Structure

```text
ai-company-os-3d-dashboard/
├── index.html          # Isometric AI Company City OS frontend
├── styles.css          # Dark executive HUD styling + RTL/LTR layout support
├── app.js              # Isometric 3D Canvas engine, animated packets, stepper & JSON export
├── agents_config.json  # Canonical 7-agent roster, 6 pipeline stages & demo leads
├── server.py           # FastAPI + stdlib HTTP backend (`/api/health`, `/api/config`, `/api/simulate`)
├── tests/
│   └── test_dashboard.py # Automated JSON schema, Node JS syntax & live API test suite
├── AGENTS.md           # Machine-readable instructions for AI agents
├── package.json
├── requirements.txt
└── LICENSE
```

---

## 👨‍🏫 Author & Maintainer / المطور والجهة الداعمة

**Eng. Ibrahim Elghazaly (م. إبراهيم الغزالي)**  
**AI Solutions Lead @ ELARABY Group | Founder @ Learn AI Academy**

- 🌐 **Official Website:** [https://tantajobs.com](https://tantajobs.com)
- 🧩 **Projects Portfolio:** [https://tantajobs.com/projects](https://tantajobs.com/projects)
- 💬 **WhatsApp:** [+20 109 803 0332](https://wa.me/201098030332)

Licensed under the [MIT License](LICENSE).
