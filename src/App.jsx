import { useState } from "react";

const FLUIDS = [
  {
    id: "engine_oil", name: "Engine Oil", icon: "🛢️", critical: true, color: "#f59e0b",
    intervalMiles: 5000,
    description: "Lubricates engine internals, reduces friction and heat.",
    conditions: ["Clean / Amber", "Dark Brown", "Black / Sludgy", "Milky (coolant mix)", "Low Level", "Burnt Smell"],
    conditionGuide: {
      "Clean / Amber":        { status: "good",     note: "Fresh oil — no action needed." },
      "Dark Brown":           { status: "fair",     note: "Normal wear — change due soon." },
      "Black / Sludgy":       { status: "bad",      note: "Overdue for change. Risk of engine damage." },
      "Milky (coolant mix)":  { status: "critical", note: "Coolant leak into oil. Possible head gasket failure." },
      "Low Level":            { status: "bad",      note: "Check for leaks. Top off and inspect." },
      "Burnt Smell":          { status: "bad",      note: "Possible leak onto exhaust or overheating." },
    },
    checks: ["Level on dipstick", "Color & clarity", "Viscosity / consistency", "Smell test", "Foam or bubbles", "Metal particles (wipe dipstick)"],
    mileRec: "Change every 5,000 mi (conventional) or 7,500–10,000 mi (synthetic).",
  },
  {
    id: "coolant", name: "Coolant / Antifreeze", icon: "🌡️", critical: true, color: "#06b6d4",
    intervalMiles: 30000,
    description: "Regulates engine temperature, prevents freezing and boiling.",
    conditions: ["Bright Green / Orange / Pink", "Diluted / Pale", "Brown / Rusty", "Low Level", "Oily Film (oil mix)", "Foamy"],
    conditionGuide: {
      "Bright Green / Orange / Pink": { status: "good",     note: "Healthy coolant — check freeze point." },
      "Diluted / Pale":               { status: "fair",     note: "Mixture off — retest freeze protection." },
      "Brown / Rusty":                { status: "bad",      note: "Rust/scale buildup. Flush immediately." },
      "Low Level":                    { status: "bad",      note: "Check for leaks. Risk of overheating." },
      "Oily Film (oil mix)":          { status: "critical", note: "Head gasket failure suspected. Do not drive." },
      "Foamy":                        { status: "critical", note: "Air in system or head gasket issue." },
    },
    checks: ["Level in reservoir", "Color & clarity", "Freeze point test (refractometer)", "pH strip test", "Reservoir cap condition", "Hose condition (no cracks)"],
    mileRec: "Flush every 30,000 mi or 2–3 years. Test freeze point annually.",
  },
  {
    id: "brake_fluid", name: "Brake Fluid", icon: "🛑", critical: true, color: "#ef4444",
    intervalMiles: 30000,
    description: "Hydraulic fluid that transfers brake pedal force to calipers.",
    conditions: ["Clear / Light Yellow", "Golden / Slight Amber", "Dark Brown", "Black / Contaminated", "Low Level", "Moisture > 3%"],
    conditionGuide: {
      "Clear / Light Yellow":   { status: "good",     note: "Fresh fluid — good condition." },
      "Golden / Slight Amber":  { status: "fair",     note: "Some moisture absorbed — test moisture level." },
      "Dark Brown":             { status: "bad",      note: "High moisture content. Boiling point severely reduced." },
      "Black / Contaminated":   { status: "critical", note: "Immediate flush required. Seals may be damaged." },
      "Low Level":              { status: "bad",      note: "Check for brake leaks or worn pads." },
      "Moisture > 3%":          { status: "bad",      note: "Replace fluid. Risk of vapor lock under heavy braking." },
    },
    checks: ["Level in master cylinder", "Color & clarity", "Moisture test strip / tester", "Brake pedal feel (spongy?)", "ABS warning light check", "Reservoir cap seal"],
    mileRec: "Flush every 2 years or 30,000 mi regardless of appearance. Moisture test annually.",
  },
  {
    id: "power_steering", name: "Power Steering Fluid", icon: "🔄", critical: false, color: "#8b5cf6",
    intervalMiles: 50000,
    description: "Hydraulic fluid for power steering assist system.",
    conditions: ["Clear / Light Pink", "Amber / Golden", "Dark / Burnt", "Foamy / Aerated", "Low Level", "Gritty / Particles"],
    conditionGuide: {
      "Clear / Light Pink":  { status: "good",     note: "Good condition." },
      "Amber / Golden":      { status: "fair",     note: "Aging — change at next service." },
      "Dark / Burnt":        { status: "bad",      note: "Oxidized. Flush recommended." },
      "Foamy / Aerated":     { status: "bad",      note: "Air in system — check for leaks and pump wear." },
      "Low Level":           { status: "bad",      note: "Check for hose or rack leaks." },
      "Gritty / Particles":  { status: "critical", note: "Pump or rack wear. Flush immediately." },
    },
    checks: ["Level on dipstick/cap", "Color & smell", "Foam test", "Steering noise (whine/groan)", "Hose condition", "Rack boots for leaks"],
    mileRec: "Flush every 50,000 mi or 3–5 years. Inspect hoses annually.",
  },
  {
    id: "transmission", name: "Transmission Fluid", icon: "⚙️", critical: true, color: "#f97316",
    intervalMiles: 60000,
    description: "Lubricates and cools automatic or manual transmission components.",
    conditions: ["Bright Red / Pink", "Dark Red / Brown", "Dark Brown / Black", "Burnt Smell", "Low Level", "Metal Flakes"],
    conditionGuide: {
      "Bright Red / Pink":    { status: "good",     note: "Fresh fluid — good condition." },
      "Dark Red / Brown":     { status: "fair",     note: "Worn — change recommended." },
      "Dark Brown / Black":   { status: "bad",      note: "Severely degraded. Change immediately." },
      "Burnt Smell":          { status: "critical", note: "Overheating history. Inspect transmission." },
      "Low Level":            { status: "bad",      note: "Check for leaks at pan gasket, cooler lines." },
      "Metal Flakes":         { status: "critical", note: "Internal transmission damage. Inspect immediately." },
    },
    checks: ["Level on dipstick (engine warm/running)", "Color & clarity", "Smell test", "Shift quality test", "Pan for leaks", "Cooler line condition"],
    mileRec: "Automatic: flush every 60,000 mi. Manual: change every 30,000–50,000 mi.",
  },
  {
    id: "differential", name: "Differential Fluid", icon: "🔩", critical: false, color: "#10b981",
    intervalMiles: 50000,
    description: "Lubricates front/rear differential gears. AWD/4WD vehicles may have multiple.",
    conditions: ["Clean / Amber", "Dark / Thick", "Metallic / Shiny", "Burnt", "Milky (water mix)", "Low Level"],
    conditionGuide: {
      "Clean / Amber":     { status: "good",     note: "Good condition." },
      "Dark / Thick":      { status: "fair",     note: "Due for change." },
      "Metallic / Shiny":  { status: "bad",      note: "Gear wear present. Inspect differential." },
      "Burnt":             { status: "bad",      note: "Overheating or severe wear." },
      "Milky (water mix)": { status: "critical", note: "Water intrusion. Axle seal or vent issue." },
      "Low Level":         { status: "bad",      note: "Check seals and fill plugs for leaks." },
    },
    checks: ["Level at fill plug", "Color & consistency", "Metal particle check (drain plug magnet)", "Smell test", "Axle seal leaks", "Vent condition"],
    mileRec: "Change every 30,000–50,000 mi. Off-road use: every 15,000 mi.",
  },
  {
    id: "transfer_case", name: "Transfer Case Fluid", icon: "🏔️", critical: false, color: "#64748b",
    intervalMiles: 60000,
    description: "Lubricates 4WD/AWD transfer case gears and chains.",
    conditions: ["Clean / Amber", "Dark Brown", "Metallic", "Burnt", "Low Level", "N/A (FWD Vehicle)"],
    conditionGuide: {
      "Clean / Amber":     { status: "good", note: "Good condition." },
      "Dark Brown":        { status: "fair", note: "Change due." },
      "Metallic":          { status: "bad",  note: "Internal wear — inspect." },
      "Burnt":             { status: "bad",  note: "Overheating. Inspect chain and sprockets." },
      "Low Level":         { status: "bad",  note: "Check seals for leaks." },
      "N/A (FWD Vehicle)": { status: "na",   note: "Not applicable." },
    },
    checks: ["Level at fill plug", "Color check", "Metal particle check", "4WD engagement test", "Leak inspection"],
    mileRec: "Change every 30,000–60,000 mi or when 4WD engagement is rough.",
  },
  {
    id: "windshield_washer", name: "Windshield Washer Fluid", icon: "💧", critical: false, color: "#3b82f6",
    intervalMiles: 0,
    description: "Cleaning solution for windshield wipers — safety-critical for visibility.",
    conditions: ["Full / Blue", "Low", "Empty", "Diluted / Water Only", "Frozen"],
    conditionGuide: {
      "Full / Blue":          { status: "good", note: "Good to go." },
      "Low":                  { status: "fair", note: "Top off soon." },
      "Empty":                { status: "bad",  note: "Refill immediately for visibility safety." },
      "Diluted / Water Only": { status: "fair", note: "Risk of freezing. Use proper fluid." },
      "Frozen":               { status: "bad",  note: "Use winter-rated fluid for local temps." },
    },
    checks: ["Reservoir level", "Freeze protection rating", "Nozzle spray test", "Wiper blade condition"],
    mileRec: "Top off as needed. Use freeze-rated fluid in winter.",
  },
  {
    id: "ac_refrigerant", name: "A/C Refrigerant", icon: "❄️", critical: false, color: "#a78bfa",
    intervalMiles: 0,
    description: "R-134a or R-1234yf refrigerant for air conditioning system.",
    conditions: ["Proper Pressure", "Low Pressure", "No Cold Air", "Oily Residue at Fittings", "N/A (No A/C)"],
    conditionGuide: {
      "Proper Pressure":          { status: "good", note: "System operating correctly." },
      "Low Pressure":             { status: "bad",  note: "Refrigerant leak. Recharge after leak repair." },
      "No Cold Air":              { status: "bad",  note: "Compressor, refrigerant, or electrical issue." },
      "Oily Residue at Fittings": { status: "bad",  note: "Refrigerant/oil leak at Schrader valve or fitting." },
      "N/A (No A/C)":             { status: "na",   note: "Not applicable." },
    },
    checks: ["High/low side pressure test", "Compressor engagement", "Vent temperature output", "Leak dye/UV check", "Condenser condition"],
    mileRec: "Inspect every 2 years. Recharge only after fixing leaks.",
  },
];

const STATUS_CFG = {
  good:     { label: "GOOD",     color: "#22c55e", bg: "rgba(34,197,94,.13)",   icon: "✓" },
  fair:     { label: "FAIR",     color: "#f59e0b", bg: "rgba(245,158,11,.13)",  icon: "!" },
  bad:      { label: "SERVICE",  color: "#ef4444", bg: "rgba(239,68,68,.13)",   icon: "✗" },
  critical: { label: "CRITICAL", color: "#dc2626", bg: "rgba(220,38,38,.18)",   icon: "⚠" },
  na:       { label: "N/A",      color: "#64748b", bg: "rgba(100,116,139,.10)", icon: "—" },
  pending:  { label: "PENDING",  color: "#4b5563", bg: "rgba(75,85,99,.08)",    icon: "?" },
};

const isValidName  = v => v.trim().length >= 2 && /^[a-zA-Z\s'\-.]+$/.test(v.trim());
const isValidYear  = v => /^\d{4}$/.test(v) && +v >= 1900 && +v <= new Date().getFullYear() + 2;
const isValidText  = v => v.trim().length >= 2 && /^[a-zA-Z0-9\s\-]+$/.test(v.trim());
const isValidMiles = v => /^\d+$/.test(v) && +v > 0 && +v < 999999;
const isValidVin   = v => v.length === 17;
const isValidEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isValidPhone = v => v.replace(/\D/g, "").length >= 10;

function fState(value, validator, touched) {
  if (!touched || value === "") return "empty";
  return validator(value) ? "valid" : "invalid";
}

function getMileRec(fluid, miles) {
  if (!miles || fluid.intervalMiles === 0) return null;
  const m = parseInt(miles);
  if (isNaN(m)) return null;
  const rem = m % fluid.intervalMiles;
  const pct = rem / fluid.intervalMiles;
  const nextService = Math.ceil(m / fluid.intervalMiles) * fluid.intervalMiles;
  const milesUntil = nextService - m;
  if (pct >= 0.95 || m >= nextService)
    return { label: "OVERDUE",  color: "#ef4444", milesUntil: 0, nextService, urgent: true };
  if (pct >= 0.80)
    return { label: "DUE SOON", color: "#f59e0b", milesUntil, nextService, urgent: false };
  return   { label: "ON TRACK", color: "#22c55e", milesUntil, nextService, urgent: false };
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#080b11;--s1:#0d1119;--s2:#141a24;--s3:#1a2130;
  --border:#1f2a3a;--text:#dde4f0;--muted:#4d617a;
  --accent:#38bdf8;--yellow:#fbbf24;--green:#22c55e;--red:#ef4444;
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;min-height:100vh;-webkit-font-smoothing:antialiased}
.hdr{background:var(--s1);border-bottom:2px solid var(--accent);padding:0 16px;position:sticky;top:0;z-index:200}
.hdr-in{max-width:880px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;padding:11px 0}
.logo{display:flex;align-items:center;gap:10px}
.logo-mark{width:38px;height:38px;border-radius:8px;background:linear-gradient(135deg,#38bdf8,#0284c7);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.logo-txt h1{font-family:'Rajdhani',sans-serif;font-size:20px;font-weight:700;letter-spacing:2px;color:#fff;line-height:1}
.logo-txt p{font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;margin-top:1px}
.main{max-width:880px;margin:0 auto;padding:18px 16px 80px}
.card{background:var(--s1);border:1px solid var(--border);border-radius:12px;margin-bottom:14px;overflow:hidden}
.card-hdr{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;cursor:pointer;user-select:none}
.card-hdr:hover{background:var(--s2)}
.card-title{font-family:'Rajdhani',sans-serif;font-size:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dot{width:7px;height:7px;border-radius:50%;flex-shrink:0}
.form-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:11px}
.fld{position:relative}
.fld label{display:block;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
.fld input{width:100%;background:var(--s2);border:1.5px solid var(--border);border-radius:8px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;padding:9px 36px 9px 11px;outline:none;transition:border-color .2s}
.fld input:focus{border-color:var(--accent)}
.fld input::placeholder{color:var(--muted);font-weight:400}
.fld input.valid{border-color:var(--green)!important;background:rgba(34,197,94,.04)!important}
.fld input.invalid{border-color:var(--red)!important;background:rgba(239,68,68,.05)!important}
.fld-icon{position:absolute;right:10px;bottom:10px;font-size:13px;pointer-events:none}
.fld-err{font-size:10px;color:var(--red);margin-top:3px;font-weight:600}
.vin-row{display:flex;gap:7px}
.vin-row input{flex:1}
.btn-vin{background:var(--accent);color:#000;font-weight:700;font-size:11px;letter-spacing:1px;padding:0 13px;border:none;border-radius:8px;cursor:pointer;white-space:nowrap;text-transform:uppercase;font-family:'DM Sans',sans-serif;transition:opacity .2s}
.btn-vin:hover{opacity:.85}
.btn-vin:disabled{opacity:.35;cursor:not-allowed}
.gate{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.3);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;gap:10px;align-items:flex-start}
.gate h3{font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:700;letter-spacing:1px;color:var(--red);margin-bottom:5px}
.gate ul{display:flex;flex-wrap:wrap;gap:6px;list-style:none}
.gate ul li{background:rgba(239,68,68,.15);color:var(--red);font-size:11px;font-weight:700;padding:2px 8px;border-radius:5px}
.tog-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;align-items:center;justify-content:space-between}
.seg{display:flex;background:var(--s2);border:1px solid var(--border);border-radius:8px;overflow:hidden}
.seg-btn{padding:7px 14px;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:700;letter-spacing:.5px;cursor:pointer;border:none;background:transparent;color:var(--muted);transition:all .15s;text-transform:uppercase}
.seg-btn.on{background:var(--accent);color:#000}
.summary{display:flex;gap:10px;flex-wrap:wrap;align-items:center;background:var(--s1);border:1px solid var(--border);border-radius:10px;padding:13px 16px;margin-bottom:14px}
.ss .num{font-family:'Rajdhani',sans-serif;font-size:26px;font-weight:700;line-height:1}
.ss .lbl{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-top:1px}
.sdiv{width:1px;height:32px;background:var(--border)}
.pw{flex:1;min-width:90px}
.pl{display:flex;justify-content:space-between;margin-bottom:4px;font-size:10px;font-weight:700;letter-spacing:1px;color:var(--muted);text-transform:uppercase}
.pb{height:5px;background:var(--border);border-radius:3px;overflow:hidden}
.pf{height:100%;border-radius:3px;transition:width .5s;background:linear-gradient(90deg,var(--accent),var(--green))}
.fcard{background:var(--s2);border:1.5px solid var(--border);border-radius:10px;margin-bottom:10px;overflow:hidden;transition:border-color .2s}
.fcard-h{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;user-select:none}
.fcard-h:hover{background:var(--s3)}
.fcard-ic{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.fcard-m{flex:1;min-width:0}
.fcard-n{font-family:'Rajdhani',sans-serif;font-size:16px;font-weight:700;letter-spacing:.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fcard-d{font-size:11px;color:var(--muted);margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fcard-r{display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end}
.sbadge{padding:3px 8px;border-radius:6px;font-size:10px;font-weight:800;letter-spacing:.8px;text-transform:uppercase}
.mbadge{font-size:10px;font-weight:800;padding:3px 8px;border-radius:6px;letter-spacing:.5px}
.crit-b{background:rgba(239,68,68,.15);color:#ef4444;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;letter-spacing:.8px}
.fbody{padding:14px;border-top:1px solid var(--border)}
.slabel{font-size:9px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:7px}
/* DONE TOGGLE */
.done-row{display:flex;align-items:center;gap:10px;background:var(--s1);border:1px solid var(--border);border-radius:8px;padding:10px 13px;margin-bottom:12px}
.done-label{flex:1;font-size:13px;font-weight:600}
.done-label span{font-size:11px;color:var(--muted);display:block;margin-top:1px;font-weight:400}
.sw{width:46px;height:26px;border-radius:13px;border:none;cursor:pointer;position:relative;transition:background .25s;flex-shrink:0;outline:none}
.sw::after{content:'';position:absolute;width:20px;height:20px;border-radius:50%;background:#fff;top:3px;left:3px;transition:left .25s;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.sw.on{background:var(--green)}
.sw.off{background:var(--border)}
.sw.on::after{left:23px}
/* MILE REC */
.mrec{border-radius:8px;padding:9px 13px;margin-bottom:12px;font-size:12px;font-weight:700;display:flex;align-items:flex-start;gap:8px;line-height:1.5}
/* CONDITIONS */
.cond-grid{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.cond-btn{padding:6px 11px;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;border:1.5px solid var(--border);background:transparent;color:var(--muted);transition:all .15s;font-family:'DM Sans',sans-serif}
.cond-btn:hover{border-color:var(--text);color:var(--text)}
.cond-res{border-radius:8px;padding:9px 13px;margin-bottom:12px;display:flex;gap:9px;align-items:flex-start}
.cond-res strong{font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;display:block;margin-bottom:2px}
.cond-res p{font-size:13px}
/* CHECKLIST */
.chk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:7px;margin-bottom:12px}
.chk-item{display:flex;align-items:center;gap:8px;background:var(--s1);border:1.5px solid var(--border);border-radius:7px;padding:8px 10px;transition:border-color .15s}
.chk-name{flex:1;font-size:12px;font-weight:500}
.chk-togs{display:flex;gap:4px}
.ctog{width:42px;height:24px;border-radius:5px;border:1.5px solid var(--border);background:transparent;font-size:10px;font-weight:800;cursor:pointer;color:var(--muted);transition:all .15s;font-family:'DM Sans',sans-serif}
.ctog.p.on{background:var(--green);border-color:var(--green);color:#000}
.ctog.f.on{background:var(--red);border-color:var(--red);color:#fff}
/* NOTES */
.fnotes{width:100%;background:var(--s1);border:1.5px solid var(--border);border-radius:8px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:13px;padding:9px 11px;outline:none;resize:vertical;min-height:55px;transition:border-color .2s}
.fnotes:focus{border-color:var(--accent)}
.fnotes::placeholder{color:var(--muted)}
/* ACTIONS */
.actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}
.btn{display:flex;align-items:center;gap:6px;padding:11px 17px;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;border:none;transition:all .2s}
.btn-blue{background:var(--accent);color:#000}.btn-blue:hover{opacity:.85;transform:translateY(-1px)}
.btn-yellow{background:var(--yellow);color:#000}.btn-yellow:hover{opacity:.85}
.btn-green2{background:var(--green);color:#000}.btn-green2:hover{opacity:.85}
.btn-ghost{background:transparent;color:var(--text);border:1.5px solid var(--border)}.btn-ghost:hover{border-color:var(--accent);color:var(--accent)}
/* MODAL */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:500;display:flex;align-items:center;justify-content:center;padding:16px}
.modal{background:#fff;color:#111;border-radius:12px;width:100%;max-width:780px;max-height:92vh;overflow-y:auto;font-family:'DM Sans',sans-serif}
.modal-foot{display:flex;gap:9px;padding:13px 22px;border-top:1px solid #ddd;background:#f9f9f9;position:sticky;bottom:0}
.m-btn{padding:10px 17px;border-radius:7px;font-weight:700;cursor:pointer;border:none;font-size:13px;font-family:'DM Sans',sans-serif}
.m-btn.pr{background:#111;color:#fff}.m-btn.em{background:#fbbf24;color:#000}.m-btn.cl{background:#eee;color:#333}
/* EMAIL MODAL */
.emod{background:var(--s1);color:var(--text);border-radius:12px;width:100%;max-width:430px;overflow:hidden}
.emod-h{padding:17px 20px;border-bottom:1px solid var(--border)}
.emod-h h3{font-family:'Rajdhani',sans-serif;font-size:21px;font-weight:700;letter-spacing:1px}
.emod-b{padding:17px 20px}
.efld{margin-bottom:12px}
.efld label{display:block;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
.efld input{width:100%;background:var(--s2);border:1.5px solid var(--border);border-radius:8px;color:var(--text);font-size:14px;font-weight:500;padding:9px 11px;outline:none;font-family:'DM Sans',sans-serif;transition:border-color .2s}
.efld input:focus{border-color:var(--accent)}
.einfo{background:var(--s2);border-radius:8px;padding:11px;font-size:12px;color:var(--muted);margin-bottom:12px;line-height:1.6}
.ebtns{display:flex;gap:9px}
.sent{text-align:center;padding:28px}
.sent .ck{font-size:50px;margin-bottom:10px}
.sent p{font-weight:700;color:var(--green);font-size:15px}
/* PRINT DOC */
.pdoc{padding:28px 30px}
.pdoc-h{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #38bdf8;padding-bottom:13px;margin-bottom:16px}
.pdoc-brand h2{font-family:'Rajdhani',sans-serif;font-size:28px;font-weight:700;letter-spacing:2px;color:#111}
.pdoc-brand p{font-size:10px;letter-spacing:2px;color:#888;text-transform:uppercase;margin-top:2px}
.pdoc-tag{background:#07090f;color:#38bdf8;font-family:'Rajdhani',sans-serif;font-size:12px;font-weight:700;letter-spacing:2px;padding:5px 12px;border-radius:6px;text-transform:uppercase}
.pdoc-veh{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;background:#f5f7fa;border-radius:8px;padding:13px;margin-bottom:16px}
.pf2 label{font-size:8px;font-weight:800;letter-spacing:1.5px;color:#999;text-transform:uppercase}
.pf2 p{font-size:13px;font-weight:700;color:#111;margin-top:1px}
.pdoc-sum{display:flex;gap:9px;margin-bottom:16px}
.psb{flex:1;text-align:center;padding:10px;border-radius:8px}
.psb .big{font-family:'Rajdhani',sans-serif;font-size:26px;font-weight:700;line-height:1}
.psb .sm{font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-top:2px}
.pfl{margin-bottom:12px;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden}
.pfl-h{display:flex;align-items:center;gap:9px;padding:8px 12px;background:#f5f7fa;border-bottom:1px solid #e5e7eb;flex-wrap:wrap}
.pfl-fn{font-family:'Rajdhani',sans-serif;font-size:14px;font-weight:700;color:#111}
.pfl-fs{margin-left:auto;padding:2px 8px;border-radius:5px;font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase}
.pfl-b{padding:9px 12px}
.pcks{display:grid;grid-template-columns:repeat(2,1fr);gap:3px;margin-bottom:7px}
.pck{display:flex;align-items:center;justify-content:space-between;padding:3px 7px;border-radius:4px;font-size:11px}
.pck.pa{background:#e8faf0}.pck.fa{background:#fde8e8}.pck.pe{background:#f5f5f5}
.pck-s{font-weight:800;font-size:10px}
.pck.pa .pck-s{color:#16a34a}.pck.fa .pck-s{color:#dc2626}.pck.pe .pck-s{color:#aaa}
.pnote{font-size:12px;padding:6px 9px;background:#fffbe8;border-radius:5px;border-left:3px solid #fbbf24;color:#333;margin-top:5px}
.pdoc-foot{border-top:1px solid #ddd;padding-top:12px;margin-top:16px;display:flex;justify-content:space-between;align-items:flex-end;font-size:10px;color:#aaa}
.sig{border-top:1px solid #aaa;width:175px;padding-top:3px;font-size:9px;text-transform:uppercase;letter-spacing:1px}
@media(max-width:640px){
  .form-grid{grid-template-columns:1fr 1fr}
  .pdoc-veh{grid-template-columns:repeat(2,1fr)}
  .pcks{grid-template-columns:1fr}
  .fcard-r .mbadge,.fcard-r .crit-b{display:none}
}
@media(max-width:380px){.form-grid{grid-template-columns:1fr}}
`;

export default function FluidApp() {
  const [secOpen, setSecOpen] = useState({ info: true });
  const [touched, setTouch]   = useState({});
  const [vehicle, setVehicle] = useState({
    tech:"", year:"", make:"", model:"", miles:"",
    vin:"", customer:"", email:"", phone:"",
    date: new Date().toISOString().slice(0,10),
  });
  const [vinLoading, setVinLoading] = useState(false);
  const [viewMode,   setViewMode]   = useState("all");
  const [expanded,   setExpanded]   = useState(null);
  const [conditions, setConditions] = useState({});
  const [fChecks,    setFChecks]    = useState({});
  const [fNotes,     setFNotes]     = useState({});
  const [done,       setDone]       = useState({});
  const [showPrint,  setShowPrint]  = useState(false);
  const [showEmail,  setShowEmail]  = useState(false);
  const [emailAddr,  setEmailAddr]  = useState("");
  const [sent,       setSent]       = useState(false);

  const FIELDS = {
    tech:     { label:"Tech / Inspector Name", validate:isValidName,  hint:"Letters only (no numbers/symbols)" },
    year:     { label:"Year",                  validate:isValidYear,  hint:"Must be a valid 4-digit year" },
    make:     { label:"Make",                  validate:isValidText,  hint:"Letters only" },
    model:    { label:"Model",                 validate:isValidText,  hint:"Letters and numbers only" },
    miles:    { label:"Mileage",               validate:isValidMiles, hint:"Numbers only (no commas)" },
    customer: { label:"Customer Name",         validate:isValidName,  hint:"Letters only (no numbers/symbols)" },
  };
  const REQUIRED = ["tech","year","make","model","miles","customer"];
  const missing  = REQUIRED.filter(k => !FIELDS[k].validate(vehicle[k]));
  const ready    = missing.length === 0;

  function setV(k,v){ setVehicle(p=>({...p,[k]:v})); setTouch(p=>({...p,[k]:true})); }
  function blur(k){ setTouch(p=>({...p,[k]:true})); }

  function cls(k){
    const s = fState(vehicle[k], FIELDS[k]?.validate || (()=>true), touched[k]);
    return s==="valid"?"valid":s==="invalid"?"invalid":"";
  }
  function icon(k){
    const s = fState(vehicle[k], FIELDS[k]?.validate || (()=>true), touched[k]);
    return s==="valid"?"✅":s==="invalid"?"❌":"";
  }
  function err(k){
    return fState(vehicle[k], FIELDS[k]?.validate || (()=>true), touched[k])==="invalid"
      ? <div className="fld-err">⚠ {FIELDS[k]?.hint}</div> : null;
  }

  async function lookupVin(){
    if(vehicle.vin.length<17) return;
    setVinLoading(true);
    try{
      const r = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vehicle.vin}?format=json`);
      const d = await r.json();
      const res = d.Results?.[0];
      if(res){
        setVehicle(p=>({
          ...p,
          year:  res.ModelYear||p.year,
          make:  res.Make  ? res.Make[0]+res.Make.slice(1).toLowerCase()  : p.make,
          model: res.Model ? res.Model[0]+res.Model.slice(1).toLowerCase(): p.model,
        }));
        setTouch(p=>({...p,year:true,make:true,model:true}));
      }
    }catch{}
    setVinLoading(false);
  }

  function toggleDone(id){ setDone(p=>({...p,[id]:!p[id]})); }
  function setCondition(id,c){ setConditions(p=>({...p,[id]:p[id]===c?null:c})); }
  function setCheck(id,chk,val){
    setFChecks(p=>{
      const prev=p[id]||{};
      return{...p,[id]:{...prev,[chk]:prev[chk]===val?null:val}};
    });
  }
  function getStatus(fluid){
    if(done[fluid.id]) return "good";
    const c=conditions[fluid.id];
    if(!c) return "pending";
    return fluid.conditionGuide[c]?.status||"pending";
  }

  const visible   = viewMode==="critical" ? FLUIDS.filter(f=>f.critical) : FLUIDS;
  const goodCnt   = FLUIDS.filter(f=>getStatus(f)==="good").length;
  const fairCnt   = FLUIDS.filter(f=>getStatus(f)==="fair").length;
  const badCnt    = FLUIDS.filter(f=>["bad","critical"].includes(getStatus(f))).length;
  const inspCnt   = FLUIDS.filter(f=>getStatus(f)!=="pending").length;
  const pct       = Math.round((inspCnt/FLUIDS.length)*100);

  function sendEmail(){ setSent(true); setTimeout(()=>{setShowEmail(false);setSent(false);},2200); }

  const PrintDoc = () => (
    <div className="pdoc">
      <div className="pdoc-h">
        <div className="pdoc-brand">
          <h2>💧 FERTECH</h2>
          <p>Full Vehicle Fluid Inspection Report</p>
        </div>
        <div>
          <div className="pdoc-tag">Fluid Inspection</div>
          <p style={{fontSize:10,color:"#888",marginTop:5,textAlign:"right"}}>{vehicle.date}</p>
        </div>
      </div>
      <div className="pdoc-veh">
        {[["Year",vehicle.year],["Make",vehicle.make],["Model",vehicle.model],
          ["Mileage",vehicle.miles?`${Number(vehicle.miles).toLocaleString()} mi`:"—"],
          ["VIN",vehicle.vin||"—"],["Customer",vehicle.customer||"—"],
          ["Phone",vehicle.phone||"—"],["Tech / Inspector",vehicle.tech||"—"]
        ].map(([l,v])=>(
          <div className="pf2" key={l}><label>{l}</label><p>{v||"—"}</p></div>
        ))}
      </div>
      <div className="pdoc-sum">
        {[["#22c55e","#e8faf0",goodCnt,"Good"],["#f59e0b","#fffbe8",fairCnt,"Fair"],
          ["#ef4444","#fde8e8",badCnt,"Service Needed"],["#38bdf8","#e8f7ff",inspCnt,`Inspected / ${FLUIDS.length}`]
        ].map(([c,bg,n,l])=>(
          <div className="psb" key={l} style={{background:bg}}>
            <div className="big" style={{color:c}}>{n}</div>
            <div className="sm" style={{color:c}}>{l}</div>
          </div>
        ))}
      </div>
      {FLUIDS.map(fluid=>{
        const isDone=done[fluid.id];
        const cond=conditions[fluid.id];
        const guide=cond?fluid.conditionGuide[cond]:null;
        const status=getStatus(fluid);
        const sc=STATUS_CFG[status];
        const fc=fChecks[fluid.id]||{};
        const note=fNotes[fluid.id];
        const mr=getMileRec(fluid,vehicle.miles);
        return(
          <div className="pfl" key={fluid.id}>
            <div className="pfl-h">
              <span style={{fontSize:17}}>{fluid.icon}</span>
              <span className="pfl-fn">{fluid.name}</span>
              {fluid.critical&&<span style={{fontSize:9,color:"#ef4444",fontWeight:800}}>★ CRITICAL</span>}
              {isDone&&<span style={{fontSize:9,color:"#22c55e",fontWeight:800}}>✓ RECENTLY SERVICED</span>}
              {mr&&!isDone&&<span style={{fontSize:9,fontWeight:800,color:mr.color}}>{mr.label}</span>}
              <span className="pfl-fs" style={{background:sc.bg,color:sc.color}}>{sc.label}</span>
            </div>
            <div className="pfl-b">
              {isDone&&<div className="pnote" style={{borderColor:"#22c55e"}}>Customer confirmed recently serviced — marked On Track.</div>}
              {!isDone&&cond&&<div style={{fontSize:12,color:"#555",marginBottom:4}}><strong>Observed condition: </strong>{cond}</div>}
              {!isDone&&guide&&<div className="pnote">{guide.note}</div>}
              {!isDone&&mr&&fluid.intervalMiles>0&&(
                <div style={{fontSize:11,color:mr.color,fontWeight:700,margin:"5px 0"}}>
                  📍 At {Number(vehicle.miles).toLocaleString()} mi — next service ~{Number(mr.nextService).toLocaleString()} mi · {mr.label}
                  {mr.milesUntil>0?` (${Number(mr.milesUntil).toLocaleString()} mi away)`:" — OVERDUE"}
                </div>
              )}
              {Object.keys(fc).some(k=>fc[k])&&(
                <div className="pcks" style={{marginTop:6}}>
                  {fluid.checks.map(chk=>{
                    const v=fc[chk]; if(!v) return null;
                    return(
                      <div className={`pck ${v==="pass"?"pa":"fa"}`} key={chk}>
                        <span>{chk}</span>
                        <span className="pck-s">{v==="pass"?"PASS":"FAIL"}</span>
                      </div>
                    );
                  })}
                </div>
              )}
              {note&&<div className="pnote" style={{borderColor:"#38bdf8"}}><strong>Tech Note: </strong>{note}</div>}
              <div style={{fontSize:10,color:"#aaa",marginTop:5}}>{fluid.mileRec}</div>
            </div>
          </div>
        );
      })}
      <div className="pdoc-foot">
        <div><div className="sig">Customer Signature</div></div>
        <div><div className="sig">Inspector · {vehicle.tech||"___________"}</div></div>
        <div style={{textAlign:"right"}}><p>FERTECH</p><p>Generated: {new Date().toLocaleString()}</p></div>
      </div>
    </div>
  );

  return (
    <>
      <style>{CSS}</style>
      <div>
        <header className="hdr">
          <div className="hdr-in">
            <div className="logo">
              <div className="logo-mark">💧</div>
              <div className="logo-txt">
                <h1>FERTECH</h1>
                <p>Vehicle Fluid Inspection</p>
              </div>
            </div>
          </div>
        </header>

        <main className="main">

          {/* VEHICLE INFO */}
          <div className="card">
            <div className="card-hdr" onClick={()=>setSecOpen(s=>({...s,info:!s.info}))}>
              <div className="card-title">
                <span className="dot" style={{background:ready?"#22c55e":"#ef4444"}}/>
                Vehicle & Customer Info
                {!ready&&<span style={{fontSize:10,color:"#ef4444",fontWeight:700}}>
                  — {missing.length} required field{missing.length>1?"s":""} missing
                </span>}
                {ready&&<span style={{fontSize:10,color:"#22c55e",fontWeight:700}}>— ✓ Complete</span>}
              </div>
              <span style={{color:"var(--muted)",fontSize:11}}>{secOpen.info?"▲":"▼"}</span>
            </div>
            {secOpen.info&&(
              <div style={{padding:16}}>
                <div className="form-grid">

                  <div className="fld">
                    <label>Tech / Inspector Name</label>
                    <input placeholder="e.g. John Rivera" className={cls("tech")}
                      value={vehicle.tech} onChange={e=>setV("tech",e.target.value)} onBlur={()=>blur("tech")}/>
                    <span className="fld-icon">{icon("tech")}</span>
                    {err("tech")}
                  </div>

                  <div className="fld">
                    <label>Date</label>
                    <input type="date" value={vehicle.date} onChange={e=>setV("date",e.target.value)}/>
                  </div>

                  <div className="fld">
                    <label>Year</label>
                    <input placeholder="2020" className={cls("year")}
                      value={vehicle.year} onChange={e=>setV("year",e.target.value)} onBlur={()=>blur("year")}/>
                    <span className="fld-icon">{icon("year")}</span>
                    {err("year")}
                  </div>

                  <div className="fld">
                    <label>Make</label>
                    <input placeholder="Toyota" className={cls("make")}
                      value={vehicle.make} onChange={e=>setV("make",e.target.value)} onBlur={()=>blur("make")}/>
                    <span className="fld-icon">{icon("make")}</span>
                    {err("make")}
                  </div>

                  <div className="fld">
                    <label>Model</label>
                    <input placeholder="Camry" className={cls("model")}
                      value={vehicle.model} onChange={e=>setV("model",e.target.value)} onBlur={()=>blur("model")}/>
                    <span className="fld-icon">{icon("model")}</span>
                    {err("model")}
                  </div>

                  <div className="fld">
                    <label>Mileage</label>
                    <input placeholder="98000" className={cls("miles")}
                      value={vehicle.miles} onChange={e=>setV("miles",e.target.value)} onBlur={()=>blur("miles")}/>
                    <span className="fld-icon">{icon("miles")}</span>
                    {err("miles")}
                  </div>

                  <div className="fld" style={{gridColumn:"1/-1"}}>
                    <label>VIN — optional, auto-fills year / make / model</label>
                    <div className="vin-row">
                      <input placeholder="17-character VIN" maxLength={17}
                        className={vehicle.vin?(isValidVin(vehicle.vin)?"valid":"invalid"):""}
                        value={vehicle.vin} onChange={e=>setV("vin",e.target.value.toUpperCase())}/>
                      <button className="btn-vin" onClick={lookupVin}
                        disabled={vinLoading||vehicle.vin.length<17}>
                        {vinLoading?"Decoding…":"🔍 Decode VIN"}
                      </button>
                    </div>
                    {vehicle.vin&&!isValidVin(vehicle.vin)&&
                      <div className="fld-err">⚠ VIN must be exactly 17 characters</div>}
                  </div>

                  <div className="fld">
                    <label>Customer Name</label>
                    <input placeholder="Full name" className={cls("customer")}
                      value={vehicle.customer} onChange={e=>setV("customer",e.target.value)} onBlur={()=>blur("customer")}/>
                    <span className="fld-icon">{icon("customer")}</span>
                    {err("customer")}
                  </div>

                  <div className="fld">
                    <label>Customer Email — optional</label>
                    <input type="email" placeholder="email@example.com"
                      className={vehicle.email?(isValidEmail(vehicle.email)?"valid":"invalid"):""}
                      value={vehicle.email} onChange={e=>setV("email",e.target.value)}/>
                    <span className="fld-icon">{vehicle.email?(isValidEmail(vehicle.email)?"✅":"❌"):""}</span>
                  </div>

                  <div className="fld">
                    <label>Customer Phone — optional</label>
                    <input placeholder="(312) 555-0100"
                      className={vehicle.phone?(isValidPhone(vehicle.phone)?"valid":"invalid"):""}
                      value={vehicle.phone} onChange={e=>setV("phone",e.target.value)}/>
                    <span className="fld-icon">{vehicle.phone?(isValidPhone(vehicle.phone)?"✅":"❌"):""}</span>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* GATE */}
          {!ready&&(
            <div className="gate">
              <span style={{fontSize:20,flexShrink:0}}>🔒</span>
              <div>
                <h3>Complete Required Info to Begin Inspection</h3>
                <p style={{fontSize:11,color:"#aaa",marginBottom:7}}>Missing or invalid fields:</p>
                <ul>{missing.map(k=><li key={k}>{FIELDS[k].label}</li>)}</ul>
              </div>
            </div>
          )}

          {/* FLUID SECTION */}
          {ready&&(
            <>
              <div className="summary">
                <div className="ss"><div className="num" style={{color:"var(--text)"}}>{FLUIDS.length}</div><div className="lbl">Fluids</div></div>
                <div className="sdiv"/>
                <div className="ss"><div className="num" style={{color:"#22c55e"}}>{goodCnt}</div><div className="lbl">Good</div></div>
                <div className="ss"><div className="num" style={{color:"#f59e0b"}}>{fairCnt}</div><div className="lbl">Fair</div></div>
                <div className="ss"><div className="num" style={{color:"#ef4444"}}>{badCnt}</div><div className="lbl">Service</div></div>
                <div className="sdiv"/>
                <div className="pw">
                  <div className="pl"><span>Progress</span><span style={{color:"var(--accent)"}}>{pct}%</span></div>
                  <div className="pb"><div className="pf" style={{width:`${pct}%`}}/></div>
                </div>
              </div>

              <div className="tog-row">
                <div className="seg">
                  <button className={`seg-btn ${viewMode==="all"?"on":""}`} onClick={()=>setViewMode("all")}>
                    All Fluids ({FLUIDS.length})
                  </button>
                  <button className={`seg-btn ${viewMode==="critical"?"on":""}`} onClick={()=>setViewMode("critical")}>
                    ★ Critical Only ({FLUIDS.filter(f=>f.critical).length})
                  </button>
                </div>
                <span style={{fontSize:11,color:"var(--muted)",fontWeight:600}}>
                  🚗 {Number(vehicle.miles).toLocaleString()} mi · {vehicle.year} {vehicle.make} {vehicle.model}
                </span>
              </div>

              {visible.map(fluid=>{
                const isOpen  = expanded===fluid.id;
                const isDone  = !!done[fluid.id];
                const status  = getStatus(fluid);
                const sc      = STATUS_CFG[status];
                const cond    = conditions[fluid.id];
                const guide   = cond?fluid.conditionGuide[cond]:null;
                const mr      = getMileRec(fluid,vehicle.miles);

                return(
                  <div className="fcard" key={fluid.id}
                    style={{borderColor:isDone?"#22c55e88":isOpen?fluid.color+"66":"var(--border)"}}>

                    <div className="fcard-h" onClick={()=>setExpanded(isOpen?null:fluid.id)}>
                      <div className="fcard-ic" style={{background:fluid.color+"22"}}>{fluid.icon}</div>
                      <div className="fcard-m">
                        <div className="fcard-n">
                          {fluid.name}
                          {fluid.critical&&<span className="crit-b">CRITICAL</span>}
                        </div>
                        <div className="fcard-d">{fluid.description}</div>
                      </div>
                      <div className="fcard-r">
                        {isDone
                          ?<span className="sbadge" style={{background:"#22c55e22",color:"#22c55e"}}>✓ ON TRACK</span>
                          :<span className="sbadge" style={{background:sc.bg,color:sc.color}}>{sc.icon} {sc.label}</span>
                        }
                        {mr&&!isDone&&(
                          <span className="mbadge" style={{background:mr.color+"22",color:mr.color}}>{mr.label}</span>
                        )}
                        <span style={{color:"var(--muted)",fontSize:11,marginLeft:4}}>{isOpen?"▲":"▼"}</span>
                      </div>
                    </div>

                    {isOpen&&(
                      <div className="fbody">

                        {/* RECENTLY SERVICED TOGGLE */}
                        <div className="done-row">
                          <div className="done-label">
                            Customer says this was recently serviced
                            <span>Toggle ON → marks as ✓ On Track and skips inspection</span>
                          </div>
                          <button className={`sw ${isDone?"on":"off"}`} onClick={()=>toggleDone(fluid.id)}/>
                        </div>

                        {!isDone&&(
                          <>
                            {/* MILEAGE REC */}
                            {fluid.intervalMiles>0&&mr&&(
                              <div className="mrec" style={{background:mr.color+"18",border:`1px solid ${mr.color}44`,color:mr.color}}>
                                <span>📍</span>
                                <div>
                                  <strong>{mr.label}</strong> at {Number(vehicle.miles).toLocaleString()} mi
                                  &nbsp;— next service ~<strong>{Number(mr.nextService).toLocaleString()} mi</strong>
                                  {mr.milesUntil>0&&<span style={{opacity:.8}}> · {Number(mr.milesUntil).toLocaleString()} mi remaining</span>}
                                  {mr.urgent&&<span style={{display:"block",marginTop:2}}>⚠ OVERDUE — Schedule service immediately</span>}
                                  <span style={{display:"block",fontWeight:400,marginTop:2,opacity:.8}}>{fluid.mileRec}</span>
                                </div>
                              </div>
                            )}
                            {fluid.intervalMiles===0&&(
                              <div className="mrec" style={{background:"rgba(100,116,139,.1)",border:"1px solid #2a3a4a",color:"var(--muted)"}}>
                                ℹ {fluid.mileRec}
                              </div>
                            )}

                            {/* CONDITION */}
                            <div className="slabel">Fluid Condition — Select what you observe</div>
                            <div className="cond-grid">
                              {fluid.conditions.map(c=>{
                                const g=fluid.conditionGuide[c];
                                const active=cond===c;
                                const sc2=g?STATUS_CFG[g.status]:STATUS_CFG.pending;
                                return(
                                  <button key={c} className={`cond-btn ${active?"sel":""}`}
                                    onClick={()=>setCondition(fluid.id,c)}
                                    style={active?{background:sc2.color,borderColor:sc2.color,color:"#fff"}:{}}>
                                    {c}
                                  </button>
                                );
                              })}
                            </div>

                            {guide&&(
                              <div className="cond-res" style={{background:STATUS_CFG[guide.status].bg}}>
                                <span style={{fontSize:18}}>{STATUS_CFG[guide.status].icon}</span>
                                <div>
                                  <strong style={{color:STATUS_CFG[guide.status].color}}>{STATUS_CFG[guide.status].label}</strong>
                                  <p>{guide.note}</p>
                                </div>
                              </div>
                            )}

                            {/* CHECKLIST */}
                            <div className="slabel">Inspection Checklist</div>
                            <div className="chk-grid">
                              {fluid.checks.map(chk=>{
                                const val=fChecks[fluid.id]?.[chk];
                                return(
                                  <div className="chk-item" key={chk}
                                    style={val==="fail"?{borderColor:"#ef4444",background:"rgba(239,68,68,.06)"}:
                                           val==="pass"?{borderColor:"#22c55e",background:"rgba(34,197,94,.04)"}:{}}>
                                    <span className="chk-name">{chk}</span>
                                    <div className="chk-togs">
                                      <button className={`ctog p ${val==="pass"?"on":""}`} onClick={()=>setCheck(fluid.id,chk,"pass")}>OK</button>
                                      <button className={`ctog f ${val==="fail"?"on":""}`} onClick={()=>setCheck(fluid.id,chk,"fail")}>NO</button>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </>
                        )}

                        <div className="slabel">Tech Notes</div>
                        <textarea className="fnotes"
                          placeholder={isDone?`Note when ${fluid.name} was last serviced…`:`Notes for ${fluid.name}…`}
                          value={fNotes[fluid.id]||""}
                          onChange={e=>setFNotes(p=>({...p,[fluid.id]:e.target.value}))}/>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="actions">
                <button className="btn btn-blue"   onClick={()=>setShowPrint(true)}>🖨 Print Report</button>
                <button className="btn btn-yellow" onClick={()=>setShowEmail(true)}>✉ Email Report</button>
                <button className="btn btn-green2" onClick={()=>{setShowPrint(true);setShowEmail(true);}}>📤 Print & Email</button>
                <button className="btn btn-ghost"  onClick={()=>{setConditions({});setFChecks({});setFNotes({});setDone({});}}>↺ Clear All</button>
              </div>
            </>
          )}
        </main>

        {showPrint&&(
          <div className="overlay" onClick={e=>e.target===e.currentTarget&&setShowPrint(false)}>
            <div className="modal">
              <PrintDoc/>
              <div className="modal-foot">
                <button className="m-btn pr" onClick={()=>window.print()}>🖨 Print</button>
                <button className="m-btn em" onClick={()=>{setShowPrint(false);setShowEmail(true);}}>✉ Email Instead</button>
                <button className="m-btn cl" onClick={()=>setShowPrint(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {showEmail&&(
          <div className="overlay" onClick={e=>e.target===e.currentTarget&&setShowEmail(false)}>
            <div className="emod">
              <div className="emod-h"><h3>✉ Email Fluid Report</h3></div>
              <div className="emod-b">
                {sent?(
                  <div className="sent"><div className="ck">✅</div><p>Report sent successfully!</p></div>
                ):(
                  <>
                    <div className="efld">
                      <label>Recipient Email</label>
                      <input type="email" placeholder="customer@email.com"
                        value={emailAddr||vehicle.email} onChange={e=>setEmailAddr(e.target.value)}/>
                    </div>
                    <div className="efld">
                      <label>Subject</label>
                      <input readOnly value={`Fluid Inspection – ${vehicle.year} ${vehicle.make} ${vehicle.model} – FERTECH`}
                        style={{color:"var(--muted)"}}/>
                    </div>
                    <div className="einfo">
                      Includes all {FLUIDS.length} fluid inspections, mileage recommendations, condition assessments, pass/fail checklists, tech notes, and FERTECH footer.
                    </div>
                    <div className="ebtns">
                      <button className="btn btn-yellow" style={{flex:1}} onClick={sendEmail}>Send Report</button>
                      <button className="btn btn-ghost" onClick={()=>setShowEmail(false)}>Cancel</button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
