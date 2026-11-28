import { $, esc, terms, overlap } from "../common.js";

const SAMPLE = `--- Page 1 ---
Q3 Operating Review. Revenue came in at 4.2M against a 4.6M plan. The shortfall is concentrated in the enterprise segment, where two renewals slipped into Q4. Self-serve revenue grew 18 percent quarter over quarter and now represents a third of total revenue.

--- Page 2 ---
The renewal of the Meridian contract is scheduled for 14 December. Meridian accounts for 620K of annual recurring revenue and has asked for a security review before signature. Legal has the redline and expects to close within the quarter.

--- Page 3 ---
Forecast. Guidance for Q4 was revised down by 4 percent to reflect longer sales cycles in enterprise. The migration plan for the analytics warehouse is owned by Priya Raman, with a target completion of 20 January. Hiring is paused for two open backend roles until the warehouse migration lands.

--- Page 4 ---
Risks. Dependency on a single cloud region remains the top operational risk. The on-call rotation is understaffed by one engineer through the holidays. Support volume is up 12 percent, driven by the billing change shipped in August.`;

const doc = $("#doc");
const chat = $("#chat");
doc.value = SAMPLE;

function pages(text) {
  const parts = text.split(/---\s*Page\s*(\d+)\s*---/i);
  const out = [];
  for (let i = 1; i < parts.length; i += 2) {
    out.push({ page: Number(parts[i]), text: (parts[i + 1] || "").trim() });
  }
  if (!out.length) out.push({ page: 1, text: text.trim() });
  return out;
}

function sentences(text) {
  return text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
}

function bubble(role, html) {
  const node = document.createElement("div");
  node.style.cssText =
    role === "user"
      ? "align-self:flex-end;max-width:86%;background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:14px 14px 4px 14px;padding:10px 14px;font-size:13.5px;line-height:1.55"
      : "align-self:flex-start;max-width:92%;background:rgba(255,255,255,0.04);border:1px solid var(--line);border-radius:14px 14px 14px 4px;padding:12px 14px;font-size:13.5px;line-height:1.6";
  node.innerHTML = html;
  chat.appendChild(node);
  chat.scrollTop = chat.scrollHeight;
  return node;
}

function answer(question) {
  const q = terms(question);
  const all = pages(doc.value);
  const scored = [];

  for (const p of all) {
    for (const s of sentences(p.text)) {
      const score = overlap(q, s);
      if (score > 0.15) scored.push({ page: p.page, text: s.trim(), score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const best = scored.slice(0, 2);

  if (!best.length) {
    return `<strong>Not in the document.</strong><br /><span class="muted">I could not find a passage that answers that. Try rephrasing, or ask about revenue, renewals, ownership or risk.</span>`;
  }

  const body = best.map((b) => esc(b.text)).join(" ");
  const sources = best
    .map(
      (b) => `<div style="margin-top:10px;border:1px solid var(--line);border-radius:10px;padding:9px 11px">
        <div class="tiny" style="display:flex;justify-content:space-between;gap:8px">
          <span>Page ${b.page}</span><span>${Math.round(b.score * 100)}% match</span>
        </div>
        <div style="margin-top:6px;font-size:12px;line-height:1.5;color:var(--muted)">${esc(b.text.slice(0, 160))}${b.text.length > 160 ? "…" : ""}</div>
      </div>`,
    )
    .join("");

  return `${body}<div>${sources}</div>`;
}

function ask(question) {
  if (!question.trim()) return;
  bubble("user", esc(question));
  const node = bubble("bot", `<span class="muted">Retrieving passages…</span>`);
  setTimeout(() => {
    node.innerHTML = answer(question);
    chat.scrollTop = chat.scrollHeight;
  }, 220);
}

$("#ask").addEventListener("submit", (e) => {
  e.preventDefault();
  const value = $("#q").value;
  $("#q").value = "";
  ask(value);
});

for (const b of document.querySelectorAll("[data-ask]")) {
  b.addEventListener("click", () => ask(b.dataset.ask));
}

bubble(
  "bot",
  `Indexed <strong>${pages(SAMPLE).length} pages</strong>. Ask something and I will answer from the strongest passages only.`,
);
