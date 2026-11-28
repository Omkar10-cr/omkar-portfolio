import { $, esc, terms } from "../common.js";

const JD = `Senior Frontend Engineer

We are hiring a frontend engineer to own our customer-facing dashboard.

Requirements
- 3+ years building production web applications with React and TypeScript
- Strong Next.js experience, including server components and routing
- Tailwind CSS and component-driven design systems
- REST and GraphQL API integration, with attention to loading and error states
- Testing with Jest or Playwright
- Nice to have: AWS, Docker, CI/CD ownership`;

const CV = `Frontend Engineer — 3 years
Built and shipped customer-facing dashboards in React and TypeScript at two startups.
Moved a marketing site to Next.js with server components and route-level caching.
Designed a Tailwind component library used across four product areas.
Integrated REST APIs and wrote Playwright tests for critical flows.
Comfortable with Git, Vercel deploys and code review.`;

const WEIGHTS = { skills: 0.45, experience: 0.25, education: 0.15, certifications: 0.15 };

function sections(text) {
  const lower = text.toLowerCase();
  return {
    education: /(b\.?sc|bachelor|master|degree|university|college)/i.test(lower),
    certifications: /(certif|aws|azure|gcp|coursera|udemy)/i.test(lower),
  };
}

function score() {
  const jd = $("#jd").value;
  const cv = $("#cv").value;
  if (jd.trim().length < 30 || cv.trim().length < 30) {
    $("#out").innerHTML = `<p class="label">Fit report</p><p class="note">Add a little more text to both fields.</p>`;
    return;
  }

  const jdTerms = terms(jd);
  const cvTerms = new Set(terms(cv));
  const hits = jdTerms.filter((t) => cvTerms.has(t));
  const gaps = jdTerms.filter((t) => !cvTerms.has(t));
  const skillScore = jdTerms.length ? hits.length / jdTerms.length : 0;
  const yearMatch = jd.match(/(\d+)\+?\s*years?/i);
  const haveYears = cv.match(/(\d+)\+?\s*years?/i);
  const experience = yearMatch && haveYears ? Math.min(1, Number(haveYears[1]) / Number(yearMatch[1])) : 0.5;
  const sec = sections(cv);
  const education = sec.education ? 1 : 0.35;
  const certifications = sec.certifications ? 1 : 0.3;

  const total = Math.round(
    (skillScore * WEIGHTS.skills + experience * WEIGHTS.experience + education * WEIGHTS.education + certifications * WEIGHTS.certifications) * 100,
  );

  const verdict =
    total >= 75 ? "Strong fit — shortlist and interview." : total >= 55 ? "Partial fit — worth a screen, probe the gaps." : "Weak fit on paper for this description.";

  const parts = [
    ["Skills coverage", skillScore, WEIGHTS.skills],
    ["Experience", experience, WEIGHTS.experience],
    ["Education", education, WEIGHTS.education],
    ["Certifications", certifications, WEIGHTS.certifications],
  ];

  $("#out").innerHTML = `
    <div class="row" style="justify-content: space-between; align-items: flex-end">
      <div>
        <p class="label" style="margin-bottom: 4px">Relevance</p>
        <div class="metric">${total}<small>/ 100</small></div>
      </div>
      <span class="chip accent">${esc(verdict.split(" — ")[0])}</span>
    </div>
    <p class="note" style="margin-top: 10px">${esc(verdict)}</p>
    <hr class="hairline" />
    <div class="stack" style="gap: 12px">
      ${parts
        .map(
          ([name, v, weight]) => `<div>
            <div class="tiny" style="display:flex;justify-content:space-between;margin-bottom:6px">
              <span>${name} · weight ${Math.round(weight * 100)}%</span>
              <span>${Math.round(v * 100)}%</span>
            </div>
            <div class="meter"><i style="width:${Math.max(3, Math.round(v * 100))}%"></i></div>
          </div>`,
        )
        .join("")}
    </div>
    <hr class="hairline" />
    <div>
      <p class="label">Requirements covered (${hits.length})</p>
      <div class="row" style="gap: 6px">
        ${hits.slice(0, 14).map((h) => `<span class="chip accent">${esc(h)}</span>`).join("") || '<span class="muted" style="font-size:13px">None.</span>'}
      </div>
    </div>
    <div>
      <p class="label">Gaps (${gaps.length})</p>
      <div class="row" style="gap: 6px">
        ${gaps.slice(0, 14).map((g) => `<span class="chip danger">${esc(g)}</span>`).join("") || '<span class="muted" style="font-size:13px">No gaps.</span>'}
      </div>
    </div>
  `;
}

$("#score").addEventListener("click", score);
$("#sample").addEventListener("click", () => {
  $("#jd").value = JD;
  $("#cv").value = CV;
  score();
});

$("#jd").value = JD;
$("#cv").value = CV;
score();
