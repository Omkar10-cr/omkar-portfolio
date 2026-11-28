import { $, esc, terms, overlap } from "../common.js";

const KEY = "omkar-agent-memory-v1";
let memory = [];
try {
  memory = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch {
  memory = [];
}

const chat = $("#chat");
const memoryEl = $("#memory");

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    /* storage disabled */
  }
};

function bubble(role, html) {
  const node = document.createElement("div");
  node.style.cssText =
    role === "user"
      ? "align-self:flex-end;max-width:85%;background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:14px 14px 4px 14px;padding:10px 13px;font-size:13.5px;line-height:1.55"
      : "align-self:flex-start;max-width:90%;background:rgba(255,255,255,0.04);border:1px solid var(--line);border-radius:14px 14px 14px 4px;padding:11px 13px;font-size:13.5px;line-height:1.6";
  node.innerHTML = html;
  chat.appendChild(node);
  return node;
}

function renderMemory() {
  memoryEl.innerHTML = memory.length
    ? memory
        .map(
          (m, i) => `<div style="border:1px solid var(--line);border-radius:10px;padding:9px 11px;display:flex;gap:8px;justify-content:space-between;align-items:flex-start">
            <span style="font-size:12.5px;line-height:1.5;color:var(--muted)">${esc(m)}</span>
            <button class="btn small ghost" data-del="${i}" aria-label="Forget">×</button>
          </div>`,
        )
        .join("")
    : `<p class="muted" style="font-size:12.5px;margin:0">Nothing stored yet.</p>`;

  for (const b of memoryEl.querySelectorAll("[data-del]")) {
    b.addEventListener("click", () => {
      memory.splice(Number(b.dataset.del), 1);
      save();
      renderMemory();
    });
  }
}

function extractFact(text) {
  const m = text.match(/^(?:please\s+)?remember(?:\s+that)?\s+(.+)$/i);
  if (m) return m[1].trim();
  if (/^(my name is|i am|i'm)\s+/i.test(text)) return text.trim();
  if (/^i (prefer|use|work|ship|like|need)\b/i.test(text)) return text.trim();
  return null;
}

function recall(question) {
  const q = terms(question);
  let best = null;
  let bestScore = 0;
  for (const fact of memory) {
    const s = overlap(q, fact);
    if (s > bestScore) {
      bestScore = s;
      best = fact;
    }
  }
  return bestScore >= 0.34 ? best : null;
}

function respond(text) {
  const fact = extractFact(text);
  if (fact) {
    if (!memory.some((m) => m.toLowerCase() === fact.toLowerCase())) memory.push(fact);
    save();
    renderMemory();
    bubble("bot", `Stored. I&rsquo;ll bring that up later: <em>${esc(fact)}</em>`);
    return;
  }

  const known = recall(text);
  if (known) {
    bubble("bot", `From memory — ${esc(known)} <span class="tiny" style="display:block;margin-top:6px">recalled from ${memory.length} stored fact${memory.length === 1 ? "" : "s"}</span>`);
    return;
  }

  bubble(
    "bot",
    memory.length
      ? `I don&rsquo;t have anything stored about that. I know ${memory.length} thing${memory.length === 1 ? "" : "s"} about you — see the panel. Tell me another with &ldquo;remember&hellip;&rdquo;`
      : `Nothing in memory yet. Try: <em>remember that I ship on Fridays</em>.`,
  );
}

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#msg");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  bubble("user", esc(text));
  const node = bubble("bot", `<span class="muted">Thinking…</span>`);
  setTimeout(() => {
    node.remove();
    respond(text);
  }, 240);
});

$("#clear").addEventListener("click", () => {
  memory = [];
  save();
  renderMemory();
  bubble("bot", "Memory cleared.");
});

bubble(
  "bot",
  `Session started with <strong>${memory.length}</strong> stored fact${memory.length === 1 ? "" : "s"}. ${memory.length ? "Ask me about them." : "Tell me something with &ldquo;remember&hellip;&rdquo;."}`,
);
renderMemory();
