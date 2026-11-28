import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

/**
 * Static shells for the case studies.
 *
 * The app is client rendered, so every route used to ship the same empty
 * document. This writes a real HTML file per project with its own title,
 * description and social tags, plus a <noscript> summary, so the case studies
 * are indexable and shareable. The SPA still mounts on top and takes over.
 *
 * Run after `vite build`: node scripts/prerender.mjs
 */
const SITE = "https://omkar-portfolio-public.vercel.app";
const src = readFileSync("dist/index.html", "utf8");

// Read the project copy straight from the data module so titles never drift.
const data = readFileSync("src/data/projects.ts", "utf8");
const projects = [...data.matchAll(/slug: "([^"]+)"[\s\S]*?title: "([^"]+)"[\s\S]*?tagline:\s*\n?\s*"([^"]+)"/g)].map(
  (m) => ({ slug: m[1], title: m[2], tagline: m[3].replace(/\s+/g, " ") }),
);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function shell({ title, description, path, heading, body }) {
  let html = src;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${SITE}${path}" />`,
  );
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(description)}" />`,
  );
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${SITE}${path}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  );
  html = html.replace(
    "<div id=\"root\"></div>",
    `<div id="root"></div>\n  <noscript><main><h1>${esc(heading)}</h1><p>${esc(body)}</p><p><a href="${SITE}/">Omkar Naik — full-stack web developer</a></p></main></noscript>`,
  );
  return html;
}

for (const p of projects) {
  const path = `/projects/${p.slug}`;
  const html = shell({
    title: `${p.title} — Omkar Naik`,
    description: p.tagline,
    path,
    heading: p.title,
    body: p.tagline,
  });
  const dir = `dist/projects/${p.slug}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
}

console.log(`prerendered ${projects.length} case-study shells`);
