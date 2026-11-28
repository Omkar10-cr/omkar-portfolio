import { $, esc, terms } from "../common.js";

const SAMPLE = `Omkar Naik — Full-stack web developer
naikomkar1001@gmail.com · github.com/Omkar10-cr · Bengaluru, India

Experience
Full-Stack Engineer Intern, Zetheta Algorithms (Jun 2026 – Aug 2026)
Built client-facing features in React.js and Python/Flask on a live production codebase. Designed REST endpoints for web and mobile clients, reducing round trips by 40 percent. Refactored state management and cut unnecessary re-renders in three core views.

Projects
Women Safety Analytics — Next.js dashboard, React Native app and Flask/MySQL API.
PDF Intel Chat — React 19 and Convex document Q&A with page-level citations.

Education
B.Sc. Computer Science, Shree L.R. Tiwari Degree College (2026)

Skills
JavaScript, TypeScript, React, Next.js, Python, Flask, Node.js, MySQL, REST APIs, Tailwind CSS, Git`;

const SKILLS = [
  "javascript", "typescript", "react", "next.js", "python", "flask", "node", "mysql", "rest", "tailwind",
  "convex", "sql", "docker", "aws", "graphql", "redux", "postgres", "mongodb", "git", "testing",
];

const SECTIONS = [
  ["experience", ["experience", "employment", "work history"]],
  ["projects", ["project", "projects"]],
  ["education", ["education", "b.sc", "bachelor", "degree"]],
  ["skills", ["skills", "technologies", "stack"]],
  ["contact", ["@", "github.com", "linkedin.com"]],
];

const resume = $("#resume");
const result = $("#result");

function analyze(text) {
  const lower = text.toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const found = SKILLS.filter((s) => lower.includes(s));
  const missingSections = SECTIONS.filter(([, keys]) => !keys.some((k) => lower.includes(k))).map(([name]) => name);
  const present = SECTIONS.length - missingSections.length;
  const numbers = (text.match(/\b\d+([.,]\d+)?\s?(%|percent|x|k|m|ms|seconds|users)?/gi) || []).length;
  const bullets = (text.match(/^\s*[-•*]/gm) || []).length;

  const skillScore = Math.min(1, found.length / 9);
  const structureScore = present / SECTIONS.length;
  const impactScore = Math.min(1, numbers / 6);
  const lengthScore = words.length < 80 ? 0.35 : words.length > 900 ? 0.6 : 1;

  const total = Math.round((skillScore * 0.34 + structureScore * 0.26 + impactScore * 0.24 + lengthScore * 0.16) * 100);

  const tips = [];
  if (missingSections.length) tips.push(`Add the missing sections: ${missingSections.join(", ")}.`);
  if (numbers < 3) tips.push("Quantify results — percentages, time saved, users or scale.");
  if (bullets < 3) tips.push("Use bullet points for each role; paragraphs hide the outcomes.");
  if (found.length < 6) tips.push("Name the core stack explicitly: recruiters filter on keywords.");
  if (words.length > 900) tips.push("Tighten to one page; the strongest two roles carry the resume.");
  if (!tips.length) tips.push("Strong resume. Tailor the summary line to each role you apply for.");
  if (!/@/.test(text)) tips.push("No email found — add contact details at the top.");

  return { total, found, missingSections, tips, words: words.length, numbers, bullets,
    parts: [
      ["Skills coverage", skillScore],
      ["Structure", structureScore],
      ["Measurable impact", impactScore],
      ["Length", lengthScore],
    ] };
}

function render(r) {
  result.innerHTML = `
    <div class="row" style="justify-content: space-between; align-items: flex-end">
      <div>
        <p class="label" style="margin-bottom: 4px">Overall</p>
        <div class="metric">${r.total}<small>/ 100</small></div>
      </div>
      <div class="row" style="gap: 6px">
        <span class="chip">${r.words} words</span>
        <span class="chip">${r.found.length} skills</span>
      </div>
    </div>
    <hr class="hairline" />
    <div class="stack" style="gap: 12px">
      ${r.parts
        .map(
          ([name, v]) => `<div>
            <div class="tiny" style="display:flex;justify-content:space-between;margin-bottom:6px">
              <span>${name}</span><span>${Math.round(v * 100)}%</span>
            </div>
            <div class="meter"><i style="width:${Math.max(3, Math.round(v * 100))}%"></i></div>
          </div>`,
        )
        .join("")}
    </div>
    <hr class="hairline" />
    <div>
      <p class="label">Skills detected</p>
      <div class="row" style="gap: 7px">
        ${r.found.length ? r.found.map((s) => `<span class="chip accent">${esc(s)}</span>`).join("") : '<span class="muted" style="font-size:13px">None recognised.</span>'}
      </div>
    </div>
    <div>
      <p class="label">What to fix</p>
      <ul class="stack" style="gap: 8px; margin: 0; padding-left: 18px; color: var(--muted); font-size: 13px; line-height: 1.55">
        ${r.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
      </ul>
    </div>
  `;
}

$("#analyze").addEventListener("click", () => {
  const text = resume.value.trim();
  if (text.length < 40) {
    result.innerHTML = `<p class="label">Analysis</p><p class="note">Paste at least a few lines of a resume first.</p>`;
    return;
  }
  render(analyze(text));
});

$("#sample").addEventListener("click", () => {
  resume.value = SAMPLE;
  render(analyze(SAMPLE));
});

resume.value = SAMPLE;
