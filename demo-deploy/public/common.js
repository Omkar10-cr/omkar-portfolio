// Shared helpers for the project demos. Everything runs client-side.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const STOP = new Set(
  ("the a an and or of to in for on with is are was were be been being it this that these those as at by from we you your i our their " +
    "will would can could should may might must not no but if then than so such into over under about after before between during " +
    "has have had do does did does also more most other some any all each which who whom whose what when where why how there here")
    .split(" "),
);

export const words = (s) => (String(s).toLowerCase().match(/[a-z][a-z0-9+#.-]{1,}/g) || []);

export const terms = (s) => [...new Set(words(s).filter((w) => w.length > 2 && !STOP.has(w)))];

/** Share of query terms present in the text, 0..1 */
export function overlap(queryTerms, text) {
  if (!queryTerms.length) return 0;
  const set = new Set(terms(text));
  let hit = 0;
  for (const q of queryTerms) if (set.has(q)) hit += 1;
  return hit / queryTerms.length;
}

export const pct = (n) => `${Math.round(n * 100)}%`;

export function setMeter(el, value, color) {
  el.style.width = `${Math.max(2, Math.min(100, Math.round(value * 100)))}%`;
  if (color) el.style.background = color;
}

export function lineDiff(text) {
  return text.split("\n").map((line, i) => ({
    n: i + 1,
    line,
    kind: line.startsWith("+") ? "add" : line.startsWith("-") ? "del" : "same",
  }));
}

export function copyToClipboard(text, button) {
  navigator.clipboard?.writeText(text).then(
    () => {
      if (!button) return;
      const old = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = old), 1200);
    },
    () => {},
  );
}
