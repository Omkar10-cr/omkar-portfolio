import { $, esc } from "../common.js";

const INCIDENTS = [
  { zone: "North", kind: "Unsafe lighting reported", risk: "high", mins: 4, area: "Sector 12 underpass" },
  { zone: "North", kind: "Route deviation alert", risk: "med", mins: 17, area: "Ring Road service lane" },
  { zone: "East", kind: "Verified escort request", risk: "low", mins: 22, area: "Market gate 3" },
  { zone: "East", kind: "Harassment report filed", risk: "high", mins: 38, area: "Bus depot east" },
  { zone: "South", kind: "SOS resolved by responder", risk: "med", mins: 51, area: "Metro line 2 exit" },
  { zone: "South", kind: "Check-in overdue", risk: "low", mins: 63, area: "Park north gate" },
  { zone: "West", kind: "Crowd density warning", risk: "med", mins: 74, area: "Station approach" },
  { zone: "West", kind: "Patrol completed", risk: "low", mins: 88, area: "Lake promenade" },
];

const RISK_CHIP = { high: "danger", med: "warn", low: "" };
let zone = "All";
let monitoring = true;

const zonesEl = $("#zones");
for (const z of ["All", "North", "South", "East", "West"]) {
  const b = document.createElement("button");
  b.className = "btn small";
  b.textContent = z;
  b.setAttribute("aria-pressed", String(z === zone));
  b.addEventListener("click", () => {
    zone = z;
    for (const other of zonesEl.children) other.setAttribute("aria-pressed", String(other.textContent === z));
    render();
  });
  zonesEl.appendChild(b);
}

function protection() {
  if (!monitoring) return 72;
  const base = 98;
  const high = INCIDENTS.filter((i) => i.risk === "high").length;
  return Math.max(60, base - high * 2 - (zone === "All" ? 0 : 1));
}

function render() {
  const list = zone === "All" ? INCIDENTS : INCIDENTS.filter((i) => i.zone === zone);
  const high = list.filter((i) => i.risk === "high").length;
  const score = protection();

  $("#score").innerHTML = `${score}<small>%</small>`;
  $("#gauge").style.setProperty("--v", `${score}%`);
  $("#monState").textContent = monitoring ? "Active" : "Paused";
  $("#monState").style.color = monitoring ? "#5fe08a" : "#ffd58a";
  $("#sysState").textContent = monitoring ? "online" : "paused";
  $("#sysState").style.color = monitoring ? "#5fe08a" : "#ffd58a";
  $("#toggle").textContent = monitoring ? "Pause" : "Resume";

  $("#stats").innerHTML = [
    ["Active incidents", String(list.length)],
    ["High risk", String(high)],
    ["Avg response", monitoring ? "2m 40s" : "—"],
    ["Zone", zone],
  ]
    .map(
      ([k, v]) => `<div class="row" style="justify-content: space-between">
        <span class="tiny">${k}</span><span class="mono" style="color: var(--cream)">${esc(v)}</span>
      </div>`,
    )
    .join("");

  $("#feed").innerHTML = list
    .map(
      (i) => `<div style="border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:rgba(255,255,255,0.025)">
        <div class="row" style="justify-content: space-between;gap:8px">
          <span style="font-size:13.5px">${esc(i.kind)}</span>
          <span class="chip ${RISK_CHIP[i.risk]}">${i.risk}</span>
        </div>
        <div class="tiny" style="margin-top:6px">${esc(i.area)} · ${esc(i.zone)} · ${i.mins}m ago</div>
      </div>`,
    )
    .join("");
}

$("#toggle").addEventListener("click", () => {
  monitoring = !monitoring;
  render();
});

render();
