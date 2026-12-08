/**
 * AI Company City OS — Isometric 3D Command Center Controller
 * Author: Eng. Ibrahim Elghazaly (م. إبراهيم الغزالي) — https://tantajobs.com
 */

const FALLBACK_CONFIG = {
  platform: {
    name_en: "AI Company City OS — 3D Isometric Command Center",
    name_ar: "نظام تشغيل الشركة الذكية — مركز القيادة ثلاثي الأبعاد",
    author: "Eng. Ibrahim Elghazaly (م. إبراهيم الغزالي)",
    website: "https://tantajobs.com"
  },
  pipeline_stages: [
    { id: "ENTER", index: 0, label_en: "ENTER", label_ar: "استقبال العميل", owner_agent: "director", handoff_to: "lead_intelligence" },
    { id: "RESEARCH", index: 1, label_en: "RESEARCH", label_ar: "الاستخبارات والبحث", owner_agent: "lead_intelligence", handoff_to: "sales_followup" },
    { id: "PIPELINE", index: 2, label_en: "PIPELINE", label_ar: "مسار المبيعات", owner_agent: "sales_followup", handoff_to: "director" },
    { id: "APPROVAL", index: 3, label_en: "APPROVAL", label_ar: "الاعتماد التنفيذي", owner_agent: "director", handoff_to: "seo_aeo" },
    { id: "DELIVERY", index: 4, label_en: "DELIVERY", label_ar: "التنفيذ والإنتاج", owner_agent: "content_studio", support_agents: ["seo_aeo", "marketing"], handoff_to: "client_success" },
    { id: "RETAIN", index: 5, label_en: "RETAIN", label_ar: "نجاح العميل", owner_agent: "client_success", handoff_to: "director" }
  ],
  agents: [
    { id: "director", name_en: "Director", name_ar: "المدير التنفيذي للوكلاء", department_en: "Executive Orchestration HQ", department_ar: "مقر القيادة والتنسيق", role_en: "Central orchestrator routing tasks and approvals.", role_ar: "المنسّق المركزي لتوجيه المهام والاعتمادات.", grid: { x: 2, y: 2 }, height: 96, color: "#38bdf8", accent: "#0284c7", model: "claude-opus / gemini-2.5-pro", stages: ["ENTER", "APPROVAL"], tools: ["task_router", "approval_gate"], kpis: { tasks_today: 148, latency_ms: 420, autonomy_pct: 94, sla_pct: 99.6 }, sample_action_en: "Scored inbound lead & dispatched workflow.", sample_action_ar: "تقييم العميل وتوزيع المهام." },
    { id: "lead_intelligence", name_en: "Lead Intelligence", name_ar: "استخبارات العملاء", department_en: "Data & Enrichment Tower", department_ar: "برج البيانات", role_en: "Enriches companies and ICP fit.", role_ar: "إثراء بيانات الشركات المستهدفة.", grid: { x: 0, y: 1 }, height: 74, color: "#22d3ee", accent: "#0891b2", model: "gemini-2.5-flash", stages: ["RESEARCH"], tools: ["domain_enricher", "icp_scorer"], kpis: { tasks_today: 312, latency_ms: 680, autonomy_pct: 97, sla_pct: 99.2 }, sample_action_en: "Compiled account dossier.", sample_action_ar: "إعداد ملف استخباراتي متكامل." },
    { id: "sales_followup", name_en: "Sales Follow-Up", name_ar: "متابعة المبيعات", department_en: "Revenue & CRM Hub", department_ar: "مركز المبيعات", role_en: "Bilingual outreach & proposals.", role_ar: "المتابعات الذكية وإعداد العروض.", grid: { x: 0, y: 3 }, height: 70, color: "#34d399", accent: "#059669", model: "claude-sonnet", stages: ["PIPELINE"], tools: ["whatsapp_crm", "proposal_builder"], kpis: { tasks_today: 229, latency_ms: 510, autonomy_pct: 91, sla_pct: 98.9 }, sample_action_en: "Sent ROI proposal & booked call.", sample_action_ar: "إرسال العرض وحجز الاجتماع." },
    { id: "seo_aeo", name_en: "SEO & AEO", name_ar: "تحسين البحث والإجابة", department_en: "Search Visibility Lab", department_ar: "مختبر الظهور الذكي", role_en: "Schema, llms.txt & AI citations.", role_ar: "تحسين محركات البحث والإجابة.", grid: { x: 2, y: 0 }, height: 68, color: "#a78bfa", accent: "#7c3aed", model: "gemini-2.5-pro", stages: ["DELIVERY"], tools: ["schema_auditor", "aeo_probe"], kpis: { tasks_today: 184, latency_ms: 840, autonomy_pct: 96, sla_pct: 99.4 }, sample_action_en: "Published AEO citation cluster.", sample_action_ar: "نشر مخططات الظهور الذكي." },
    { id: "content_studio", name_en: "Content Studio", name_ar: "استوديو المحتوى", department_en: "Generative Media Factory", department_ar: "مصنع المحتوى", role_en: "Video scripts, decks & assets.", role_ar: "إنتاج نصوص الفيديو والوسائط.", grid: { x: 4, y: 1 }, height: 82, color: "#f472b6", accent: "#db2777", model: "gemini-2.5-pro", stages: ["DELIVERY"], tools: ["script_writer", "storyboard_composer"], kpis: { tasks_today: 165, latency_ms: 920, autonomy_pct: 89, sla_pct: 99.1 }, sample_action_en: "Produced bilingual launch campaign pack.", sample_action_ar: "إنتاج حزمة الإطلاق الإبداعية." },
    { id: "marketing", name_en: "Marketing", name_ar: "التسويق والنمو", department_en: "Growth & Demand Engine", department_ar: "محرك التسويق", role_en: "Campaigns & ROAS optimization.", role_ar: "الحملات الإعلانية وتحسين العائد.", grid: { x: 4, y: 3 }, height: 76, color: "#fbbf24", accent: "#d97706", model: "claude-sonnet", stages: ["DELIVERY"], tools: ["campaign_launcher", "roas_optimizer"], kpis: { tasks_today: 204, latency_ms: 590, autonomy_pct: 92, sla_pct: 99.0 }, sample_action_en: "Optimized paid ROAS allocation.", sample_action_ar: "تحسين توزيع الميزانية الإعلانية." },
    { id: "client_success", name_en: "Client Success", name_ar: "نجاح العملاء", department_en: "Retention & Care", department_ar: "الاحتفاظ بالعملاء", role_en: "Executive KPI digests & renewals.", role_ar: "تقارير الأداء وتجديد العقود.", grid: { x: 2, y: 4 }, height: 78, color: "#fb7185", accent: "#e11d48", model: "claude-sonnet", stages: ["RETAIN"], tools: ["nps_pulse", "rtl_kpi_digest"], kpis: { tasks_today: 136, latency_ms: 470, autonomy_pct: 95, sla_pct: 99.7 }, sample_action_en: "Delivered Executive ROI Digest.", sample_action_ar: "تسليم تقرير العائد التنفيذي." }
  ],
  connections: [
    { from: "director", to: "lead_intelligence", channel: "lead.ingest" },
    { from: "lead_intelligence", to: "sales_followup", channel: "dossier.ready" },
    { from: "sales_followup", to: "director", channel: "proposal.approval" },
    { from: "director", to: "seo_aeo", channel: "delivery.seo" },
    { from: "director", to: "content_studio", channel: "delivery.content" },
    { from: "director", to: "marketing", channel: "delivery.growth" },
    { from: "content_studio", to: "marketing", channel: "creative.bundle" },
    { from: "marketing", to: "client_success", channel: "attribution.kpi" },
    { from: "client_success", to: "director", channel: "retention.telemetry" }
  ],
  demo_leads: [
    { id: "LEAD-2026-841", company_en: "Riyadh Horizon Retail Group", company_ar: "مجموعة أفق الرياض للتجزئة", value_usd: 48000, source: "WhatsApp Enterprise", region: "Saudi Arabia" }
  ]
};

const UI_STRINGS = {
  en: {
    dir: "ltr",
    langBtn: "العربية",
    title: "AI Company City OS — 3D Isometric Command Center",
    subtitle: "7 Autonomous Specialized AI Agents · Live Lead Pipeline Orchestration · Real JSON Telemetry",
    runSim: "Run Simulation",
    stopSim: "Pause Simulation",
    step: "Step Stage",
    reset: "Reset",
    exportBtn: "Export JSON",
    pipelineTitle: "Live Lead Pipeline: ENTER -> RESEARCH -> PIPELINE -> APPROVAL -> DELIVERY -> RETAIN",
    canvasHeading: "Isometric AI Company Campus (Click any department tower to inspect)",
    inspectorHeading: "Agent Command Inspector",
    logHeading: "Live Orchestration Event Bus",
    idleStatus: "IDLE — Ready to dispatch",
    runningStatus: "SIMULATION ACTIVE — Autonomous Handoffs Running",
    doneStatus: "COMPLETED — Full 6-Stage Lead Lifecycle Verified"
  },
  ar: {
    dir: "rtl",
    langBtn: "English",
    title: "نظام تشغيل الشركة الذكية — مركز القيادة ثلاثي الأبعاد",
    subtitle: "7 وكلاء ذكاء اصطناعي متخصصين · مسار حي لدورة حياة العميل · تصدير JSON فوري",
    runSim: "تشغيل المحاكاة",
    stopSim: "إيقاف مؤقت",
    step: "المرحلة التالية",
    reset: "إعادة ضبط",
    exportBtn: "تصدير JSON",
    pipelineTitle: "مسار العميل الحي: استقبال -> بحث -> مبيعات -> اعتماد -> تنفيذ -> احتفاظ",
    canvasHeading: "خريطة مدينة الشركة الذكية ثلاثية الأبعاد (اضغط على أي برج للفحص)",
    inspectorHeading: "محلل الوكيل الذكي",
    logHeading: "سجل أحداث التنسيق الفوري",
    idleStatus: "جاهز — في انتظار بدء المحاكاة",
    runningStatus: "المحاكاة نشطة — تسليم تلقائي بين الوكلاء",
    doneStatus: "مكتمل — تم تنفيذ دورة العميل بالكامل عبر المراحل الست"
  }
};

const state = {
  config: null,
  lang: "en",
  selectedAgentId: "director",
  activeStageIdx: -1,
  simRunning: false,
  simTimer: null,
  selectedLeadIdx: 0,
  logs: [],
  packets: [],
  hitBoxes: [],
  pulsePhase: 0
};

const canvas = document.getElementById("cityCanvas");
const ctx = canvas.getContext("2d");

function isoProject(gx, gy) {
  const tileW = 148;
  const tileH = 74;
  const originX = canvas.width * 0.5;
  const originY = 128;
  return {
    x: originX + (gx - gy) * (tileW * 0.5),
    y: originY + (gx + gy) * (tileH * 0.5)
  };
}

function shadeHex(hex, factor) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
  return `rgb(${r}, ${g}, ${b})`;
}

function getAgent(id) {
  return state.config.agents.find((a) => a.id === id);
}

function getCurrentLead() {
  return state.config.demo_leads[state.selectedLeadIdx] || state.config.demo_leads[0];
}

function pushLog(stageId, agentId, message) {
  const ts = new Date().toISOString().slice(11, 19);
  const agent = getAgent(agentId);
  state.logs.unshift({
    ts,
    stage: stageId,
    agent_id: agentId,
    agent_name: agent ? (state.lang === "ar" ? agent.name_ar : agent.name_en) : agentId,
    message
  });
  if (state.logs.length > 60) state.logs.pop();
  renderLogs();
}

function spawnPacket(fromId, toId, color) {
  const fromA = getAgent(fromId);
  const toA = getAgent(toId);
  if (!fromA || !toA) return;
  state.packets.push({
    from: fromA.grid,
    to: toA.grid,
    t: 0,
    speed: 0.015 + Math.random() * 0.008,
    color: color || fromA.color
  });
}

function activateStage(stageIdx) {
  const stages = state.config.pipeline_stages;
  if (stageIdx < 0 || stageIdx >= stages.length) return;
  state.activeStageIdx = stageIdx;
  const stage = stages[stageIdx];
  const lead = getCurrentLead();
  const leadName = state.lang === "ar" ? lead.company_ar : lead.company_en;

  state.selectedAgentId = stage.owner_agent;
  const owner = getAgent(stage.owner_agent);
  const action = state.lang === "ar" ? owner.sample_action_ar : owner.sample_action_en;
  pushLog(stage.id, owner.id, `[${leadName}] ${action}`);

  spawnPacket(owner.id, stage.handoff_to, owner.color);
  (stage.support_agents || []).forEach((sid) => {
    const sup = getAgent(sid);
    if (sup) {
      spawnPacket(owner.id, sid, sup.color);
      spawnPacket(sid, stage.handoff_to, sup.color);
      pushLog(stage.id, sid, `[${leadName}] ${state.lang === "ar" ? sup.sample_action_ar : sup.sample_action_en}`);
    }
  });

  renderStepper();
  renderAgentChips();
  renderInspector();
  updateStatusBadge();
}

function stepForward() {
  const next = state.activeStageIdx + 1;
  if (next >= state.config.pipeline_stages.length) {
    stopSimulation();
    updateStatusBadge();
    return;
  }
  activateStage(next);
}

function startSimulation() {
  if (state.simRunning) {
    stopSimulation();
    return;
  }
  if (state.activeStageIdx >= state.config.pipeline_stages.length - 1) {
    state.activeStageIdx = -1;
  }
  state.simRunning = true;
  document.getElementById("runSimBtn").textContent = UI_STRINGS[state.lang].stopSim;
  updateStatusBadge();
  stepForward();
  state.simTimer = setInterval(() => {
    if (state.activeStageIdx >= state.config.pipeline_stages.length - 1) {
      stopSimulation();
      updateStatusBadge();
    } else {
      stepForward();
    }
  }, 1900);
}

function stopSimulation() {
  state.simRunning = false;
  if (state.simTimer) {
    clearInterval(state.simTimer);
    state.simTimer = null;
  }
  document.getElementById("runSimBtn").textContent = UI_STRINGS[state.lang].runSim;
}

function resetSimulation() {
  stopSimulation();
  state.activeStageIdx = -1;
  state.logs = [];
  state.packets = [];
  state.selectedAgentId = "director";
  renderStepper();
  renderAgentChips();
  renderInspector();
  renderLogs();
  updateStatusBadge();
}

function updateStatusBadge() {
  const el = document.getElementById("simStatusBadge");
  const t = UI_STRINGS[state.lang];
  if (state.simRunning) {
    el.textContent = t.runningStatus;
    el.style.color = "#38bdf8";
  } else if (state.activeStageIdx >= state.config.pipeline_stages.length - 1) {
    el.textContent = t.doneStatus;
    el.style.color = "#34d399";
  } else {
    el.textContent = t.idleStatus;
    el.style.color = "#94a3b8";
  }
}

function renderStepper() {
  const track = document.getElementById("stepperTrack");
  track.innerHTML = state.config.pipeline_stages.map((s, idx) => {
    const cls = idx === state.activeStageIdx ? "active" : idx < state.activeStageIdx ? "done" : "";
    const owner = getAgent(s.owner_agent);
    const label = state.lang === "ar" ? `${s.id} · ${s.label_ar}` : s.label_en;
    const ownerLabel = owner ? (state.lang === "ar" ? owner.name_ar : owner.name_en) : s.owner_agent;
    return `
      <div class="stage-node ${cls}" data-stage-idx="${idx}">
        <div class="stage-tag">${idx + 1}. ${label}</div>
        <div class="stage-sub">${ownerLabel}</div>
      </div>
    `;
  }).join("");

  track.querySelectorAll(".stage-node").forEach((node) => {
    node.addEventListener("click", () => {
      stopSimulation();
      activateStage(Number(node.dataset.stageIdx));
    });
  });
}

function renderAgentChips() {
  const host = document.getElementById("agentChips");
  host.innerHTML = state.config.agents.map((a) => `
    <span class="chip ${a.id === state.selectedAgentId ? "selected" : ""}" data-agent-id="${a.id}">
      <span class="dot" style="background:${a.color}"></span>
      ${state.lang === "ar" ? a.name_ar : a.name_en}
    </span>
  `).join("");
  host.querySelectorAll(".chip").forEach((c) => {
    c.addEventListener("click", () => {
      state.selectedAgentId = c.dataset.agentId;
      renderAgentChips();
      renderInspector();
    });
  });
}

function renderInspector() {
  const agent = getAgent(state.selectedAgentId) || state.config.agents[0];
  document.getElementById("agentModelTag").textContent = agent.model;
  const name = state.lang === "ar" ? agent.name_ar : agent.name_en;
  const dept = state.lang === "ar" ? agent.department_ar : agent.department_en;
  const role = state.lang === "ar" ? agent.role_ar : agent.role_en;
  document.getElementById("agentInspector").innerHTML = `
    <h2 style="color:${agent.color}">${name}</h2>
    <p style="margin-bottom:6px;"><strong>${dept}</strong></p>
    <p>${role}</p>
    <div class="kpi-grid">
      <div class="kpi-tile"><span>${state.lang === "ar" ? "مهام اليوم" : "Tasks Today"}</span><strong>${agent.kpis.tasks_today}</strong></div>
      <div class="kpi-tile"><span>${state.lang === "ar" ? "زمن الاستجابة" : "Avg Latency"}</span><strong>${agent.kpis.latency_ms} ms</strong></div>
      <div class="kpi-tile"><span>${state.lang === "ar" ? "الاستقلالية" : "Autonomy"}</span><strong>${agent.kpis.autonomy_pct}%</strong></div>
      <div class="kpi-tile"><span>SLA</span><strong>${agent.kpis.sla_pct}%</strong></div>
    </div>
    <div class="tools-list">
      ${agent.tools.map((tool) => `<span class="tool-pill">${tool}</span>`).join("")}
    </div>
  `;
}

function renderLogs() {
  const host = document.getElementById("logConsole");
  document.getElementById("logCount").textContent = `${state.logs.length} ${state.lang === "ar" ? "أحداث" : "events"}`;
  if (!state.logs.length) {
    host.innerHTML = `<div style="color:#64748b;">${state.lang === "ar" ? "اضغط تشغيل المحاكاة لمتابعة تفاعل الوكلاء..." : "Click Run Simulation to observe live multi-agent orchestration..."}</div>`;
    return;
  }
  host.innerHTML = state.logs.map((e) => `
    <div class="log-entry">
      <span class="log-ts">[${e.ts}]</span>
      <span class="log-stage">${e.stage}</span>
      <strong style="color:#38bdf8">${e.agent_name}:</strong>
      <span>${e.message}</span>
    </div>
  `).join("");
}

function renderLeadDropdown() {
  const sel = document.getElementById("leadSelect");
  sel.innerHTML = state.config.demo_leads.map((l, idx) => `
    <option value="${idx}">${state.lang === "ar" ? l.company_ar : l.company_en} ($${l.value_usd.toLocaleString()})</option>
  `).join("");
  sel.value = String(state.selectedLeadIdx);
}

function drawIsoPrism(gx, gy, height, color, isHighlighted, label) {
  const base = isoProject(gx, gy);
  const hw = 44;
  const hh = 22;

  // Ground halo glow for highlighted/active agent
  if (isHighlighted) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(base.x, base.y + 4, hw + 14 + Math.sin(state.pulsePhase) * 4, hh + 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = `${color}33`;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Left vertical face
  ctx.beginPath();
  ctx.moveTo(base.x - hw, base.y);
  ctx.lineTo(base.x, base.y + hh);
  ctx.lineTo(base.x, base.y + hh - height);
  ctx.lineTo(base.x - hw, base.y - height);
  ctx.closePath();
  ctx.fillStyle = shadeHex(color, 0.52);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right vertical face
  ctx.beginPath();
  ctx.moveTo(base.x + hw, base.y);
  ctx.lineTo(base.x, base.y + hh);
  ctx.lineTo(base.x, base.y + hh - height);
  ctx.lineTo(base.x + hw, base.y - height);
  ctx.closePath();
  ctx.fillStyle = shadeHex(color, 0.74);
  ctx.fill();
  ctx.stroke();

  // Top roof diamond
  ctx.beginPath();
  ctx.moveTo(base.x, base.y - hh - height);
  ctx.lineTo(base.x + hw, base.y - height);
  ctx.lineTo(base.x, base.y + hh - height);
  ctx.lineTo(base.x - hw, base.y - height);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "#ffffffaa";
  ctx.stroke();

  // Glowing horizontal architectural floor bands
  ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
  for (let h = 16; h < height - 10; h += 16) {
    ctx.beginPath();
    ctx.moveTo(base.x - hw + 6, base.y - h + 3);
    ctx.lineTo(base.x - 4, base.y + hh - h - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(base.x + 4, base.y + hh - h - 2);
    ctx.lineTo(base.x + hw - 6, base.y - h + 3);
    ctx.stroke();
  }

  // Floating department badge
  ctx.font = "bold 11.5px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
  const tw = ctx.measureText(label).width + 16;
  const bx = base.x - tw * 0.5;
  const by = base.y - height - hh - 26;
  ctx.fillStyle = isHighlighted ? color : "rgba(9, 15, 30, 0.9)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, tw, 20, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = isHighlighted ? "#050914" : "#f1f5f9";
  ctx.textAlign = "center";
  ctx.fillText(label, base.x, by + 13.5);
  ctx.textAlign = "start";

  return { x: base.x - hw, y: base.y - height - hh, w: hw * 2, h: height + hh * 2 };
}

function drawCityFrame() {
  if (!state.config) return;
  state.pulsePhase += 0.06;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Isometric campus floor grid (5x5 tiles)
  ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= 4; gx++) {
    for (let gy = 0; gy <= 4; gy++) {
      const c = isoProject(gx, gy);
      ctx.beginPath();
      ctx.moveTo(c.x, c.y - 36);
      ctx.lineTo(c.x + 72, c.y);
      ctx.lineTo(c.x, c.y + 36);
      ctx.lineTo(c.x - 72, c.y);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Glowing inter-agent energy conduits
  for (const conn of state.config.connections) {
    const a = getAgent(conn.from);
    const b = getAgent(conn.to);
    if (!a || !b) continue;
    const p1 = isoProject(a.grid.x, a.grid.y);
    const p2 = isoProject(b.grid.x, b.grid.y);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.34)";
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // Ambient & active data packets moving along conduits
  if (Math.random() < 0.04 && state.packets.length < 18) {
    const c = state.config.connections[Math.floor(Math.random() * state.config.connections.length)];
    spawnPacket(c.from, c.to);
  }
  state.packets.forEach((p) => {
    p.t += p.speed;
    const p1 = isoProject(p.from.x, p.from.y);
    const p2 = isoProject(p.to.x, p.to.y);
    const x = p1.x + (p2.x - p1.x) * p.t;
    const y = p1.y + (p2.y - p1.y) * p.t;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  state.packets = state.packets.filter((p) => p.t < 1.0);

  // Determine active stage's highlighted agents
  const activeStage = state.activeStageIdx >= 0 ? state.config.pipeline_stages[state.activeStageIdx] : null;
  const activeSet = new Set();
  if (activeStage) {
    activeSet.add(activeStage.owner_agent);
    (activeStage.support_agents || []).forEach((s) => activeSet.add(s));
  }

  // Painter's algorithm sort (back-to-front by gx + gy)
  const sortedAgents = [...state.config.agents].sort((a, b) => (a.grid.x + a.grid.y) - (b.grid.x + b.grid.y));
  state.hitBoxes = [];
  for (const agent of sortedAgents) {
    const highlighted = agent.id === state.selectedAgentId || activeSet.has(agent.id);
    const label = state.lang === "ar" ? agent.name_ar : agent.name_en;
    const box = drawIsoPrism(agent.grid.x, agent.grid.y, agent.height, agent.color, highlighted, label);
    state.hitBoxes.push({ id: agent.id, box });
  }

  requestAnimationFrame(drawCityFrame);
}

function exportSnapshotJson() {
  const snapshot = {
    exported_at: new Date().toISOString(),
    platform: state.config.platform,
    language: state.lang,
    selected_lead: getCurrentLead(),
    active_stage: state.activeStageIdx >= 0 ? state.config.pipeline_stages[state.activeStageIdx].id : "IDLE",
    agents_count: state.config.agents.length,
    agents: state.config.agents.map((a) => ({ id: a.id, name: a.name_en, kpis: a.kpis, stages: a.stages })),
    event_log: state.logs
  };
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "ai-company-os-snapshot.json";
  link.click();
}

function applyLanguage() {
  const t = UI_STRINGS[state.lang];
  document.documentElement.dir = t.dir;
  document.documentElement.lang = state.lang;
  document.getElementById("langToggleBtn").textContent = t.langBtn;
  document.getElementById("appTitle").textContent = t.title;
  document.getElementById("appSubtitle").textContent = t.subtitle;
  document.getElementById("runSimBtn").textContent = state.simRunning ? t.stopSim : t.runSim;
  document.getElementById("stepBtn").textContent = t.step;
  document.getElementById("resetBtn").textContent = t.reset;
  document.getElementById("exportJsonBtn").textContent = t.exportBtn;
  document.getElementById("pipelineTitle").textContent = t.pipelineTitle;
  document.getElementById("canvasHeading").textContent = t.canvasHeading;
  document.getElementById("inspectorHeading").textContent = t.inspectorHeading;
  document.getElementById("logHeading").textContent = t.logHeading;
  renderLeadDropdown();
  renderStepper();
  renderAgentChips();
  renderInspector();
  renderLogs();
  updateStatusBadge();
}

canvas.addEventListener("click", (evt) => {
  const rect = canvas.getBoundingClientRect();
  const cx = (evt.clientX - rect.left) * (canvas.width / rect.width);
  const cy = (evt.clientY - rect.top) * (canvas.height / rect.height);
  for (let i = state.hitBoxes.length - 1; i >= 0; i--) {
    const { id, box } = state.hitBoxes[i];
    if (cx >= box.x && cx <= box.x + box.w && cy >= box.y && cy <= box.y + box.h) {
      state.selectedAgentId = id;
      renderAgentChips();
      renderInspector();
      break;
    }
  }
});

document.getElementById("runSimBtn").addEventListener("click", startSimulation);
document.getElementById("stepBtn").addEventListener("click", () => { stopSimulation(); stepForward(); });
document.getElementById("resetBtn").addEventListener("click", resetSimulation);
document.getElementById("exportJsonBtn").addEventListener("click", exportSnapshotJson);
document.getElementById("leadSelect").addEventListener("change", (e) => {
  state.selectedLeadIdx = Number(e.target.value);
  resetSimulation();
});
document.getElementById("langToggleBtn").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "ar" : "en";
  applyLanguage();
});

async function bootstrap() {
  try {
    const res = await fetch("agents_config.json");
    if (!res.ok) throw new Error("config fetch failed");
    state.config = await res.json();
  } catch (_) {
    state.config = FALLBACK_CONFIG;
  }
  applyLanguage();
  requestAnimationFrame(drawCityFrame);
}

bootstrap();
