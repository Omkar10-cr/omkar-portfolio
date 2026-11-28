import { $, esc, terms, overlap } from "../common.js";

const DOCS = [
  {
    name: "master-services.pdf",
    page: 4,
    text: "Either party may terminate this agreement for convenience with thirty (30) days written notice. Termination for cause requires immediate notice where a material breach remains uncured after fifteen (15) days.",
  },
  {
    name: "master-services.pdf",
    page: 9,
    text: "Fees are invoiced quarterly in advance and are non-refundable. Late payment accrues interest at 1.5 percent per month from the due date until settled.",
  },
  {
    name: "data-processing.pdf",
    page: 2,
    text: "The processor retains personal data only for the duration of the engagement and deletes it within thirty days of termination, certifying deletion in writing on request.",
  },
  {
    name: "security-annex.pdf",
    page: 1,
    text: "Encryption at rest uses AES-256. Access to production data requires multi-factor authentication and is logged in an immutable audit trail retained for twelve months.",
  },
  {
    name: "annex-b-sla.pdf",
    page: 3,
    text: "The service availability commitment is 99.9 percent measured monthly. Service credits of ten percent of monthly fees apply for each full hour of downtime beyond that threshold.",
  },
];

const docsEl = $("#docs");
const grouped = DOCS.reduce((acc, d) => {
  acc[d.name] = (acc[d.name] || 0) + 1;
  return acc;
}, {});

docsEl.innerHTML = Object.entries(grouped)
  .map(
    ([name, count]) => `<div style="border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;justify-content:space-between;gap:8px">
      <span class="mono" style="color:var(--cream)">${esc(name)}</span>
      <span class="chip">${count} p.</span>
    </div>`,
  )
  .join("");

function search(query) {
  const q = terms(query);
  const hits = DOCS.map((d) => ({ ...d, score: overlap(q, d.text) })).filter((d) => d.score > 0.2);
  hits.sort((a, b) => b.score - a.score);

  if (!hits.length) {
    return `<p class="note">No passage in these documents answers that. Try "termination notice", "encryption", "service credits" or "data deletion".</p>`;
  }

  const top = hits.slice(0, 3);
  const answer = top.map((h, i) => `${esc(h.text)} [${i + 1}]`).join(" ");

  return `
    <div style="font-size:14px;line-height:1.7">${answer}</div>
    <hr class="hairline" />
    <p class="label">Sources</p>
    <div class="stack" style="gap: 8px">
      ${top
        .map(
          (h, i) => `<div style="border:1px solid var(--line);border-radius:10px;padding:10px 12px">
            <div class="tiny" style="display:flex;justify-content:space-between;gap:8px">
              <span>[${i + 1}] ${esc(h.name)} · p.${h.page}</span>
              <span style="color:var(--accent)">${Math.round(h.score * 100)}%</span>
            </div>
          </div>`,
        )
        .join("")}
    </div>`;
}

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("#q").value.trim();
  if (!q) return;
  $("#answer").innerHTML = `<p class="muted" style="font-size:13px;margin:0">Retrieving passages…</p>`;
  setTimeout(() => {
    $("#answer").innerHTML = search(q);
  }, 200);
});
