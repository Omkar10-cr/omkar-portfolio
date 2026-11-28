import { $, esc, lineDiff } from "../common.js";

const SAMPLE = `diff --git a/src/auth/session.ts b/src/auth/session.ts
@@ -18,7 +18,12 @@ export async function getSession(id: string) {
-  const user = db.users.find(id)
+  const user = db.users.find(id)
+  console.log("session lookup", id)
+  if (user.role == "admin") {
+    audit.record({ id, action: "session" })
+  }
+  const token = "sk_live_51H8xQ2eZvKYlo2C"
   return user
 }`;

const RULES = [
  { id: "eval", sev: "blocking", re: /\beval\s*\(/, msg: "eval executes arbitrary input — remove it." },
  { id: "secret", sev: "blocking", re: /(sk_live_|sk_test_|api[_-]?key|secret|password|token|bearer)\s*[:=]\s*["'][^"']{8,}/i, msg: "A credential literal is committed in this line." },
  { id: "await", sev: "blocking", re: /\bdb\.[\w.]*\.(find|findOne|update|delete)\w*\((?![^)]*\bawait\b)/, msg: "Async database call is not awaited, so the caller receives a promise." },
  { id: "eq", sev: "warning", re: /[^=!<>]==[^=]|!=[^=]/, msg: "Loose equality coerces types; use === or !==." },
  { id: "innerHTML", sev: "warning", re: /\.innerHTML\s*=/, msg: "innerHTML on untrusted input is an XSS path; use textContent." },
  { id: "catch", sev: "warning", re: /catch\s*\([^)]*\)\s*\{\s*\}/, msg: "Empty catch block swallows the failure." },
  { id: "log", sev: "nit", re: /console\.(log|debug)\(/, msg: "Debug logging left in the change." },
  { id: "todo", sev: "nit", re: /(TODO|FIXME|XXX)/, msg: "Unresolved TODO in the diff." },
];

const CHIP = { blocking: "danger", warning: "warn", nit: "" };
const diffEl = $("#diff");
const out = $("#out");
diffEl.value = SAMPLE;

function review(text) {
  const rows = lineDiff(text);
  const findings = [];

  for (const row of rows) {
    if (row.kind !== "add") continue;
    for (const rule of RULES) {
      if (rule.re.test(row.line)) {
        findings.push({ line: row.n, sev: rule.sev, msg: rule.msg, code: row.line.trim().slice(0, 120) });
        break;
      }
    }
  }
  return { rows, findings };
}

function render({ rows, findings }) {
  const counts = { blocking: 0, warning: 0, nit: 0 };
  for (const f of findings) counts[f.sev] += 1;
  const verdict = counts.blocking ? "Changes requested" : counts.warning ? "Approved with comments" : "Approved";

  out.innerHTML = `
    <div class="row" style="justify-content: space-between; align-items: flex-start">
      <div>
        <p class="label" style="margin-bottom: 4px">Verdict</p>
        <div class="mono" style="font-size: 13px; color: var(--cream)">${verdict}</div>
      </div>
      <div class="row" style="gap: 6px">
        <span class="chip danger">${counts.blocking} blocking</span>
        <span class="chip warn">${counts.warning} warn</span>
        <span class="chip">${counts.nit} nit</span>
      </div>
    </div>
    <hr class="hairline" />
    ${
      findings.length
        ? findings
            .map(
              (f) => `<div style="border:1px solid var(--line);border-radius:12px;padding:11px 13px;background:rgba(255,255,255,0.025)">
                <div class="row" style="justify-content: space-between;gap:8px">
                  <span class="mono" style="color:var(--muted)">line ${f.line}</span>
                  <span class="chip ${CHIP[f.sev]}">${f.sev}</span>
                </div>
                <div style="margin-top:7px;font-size:13px;line-height:1.55">${esc(f.msg)}</div>
                <pre style="margin:8px 0 0;padding:8px 10px;background:rgba(0,0,0,0.4);border-radius:8px;overflow:auto;font-family:var(--mono);font-size:11px;color:var(--muted)">${esc(f.code)}</pre>
              </div>`,
            )
            .join("")
        : `<p class="note">No findings. Every added line passed the rule set.</p>`
    }
  `;
}

$("#review").addEventListener("click", () => render(review(diffEl.value)));
$("#reset").addEventListener("click", () => {
  diffEl.value = SAMPLE;
  render(review(SAMPLE));
});

render(review(SAMPLE));
