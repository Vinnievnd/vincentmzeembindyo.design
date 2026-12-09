#!/usr/bin/env node
/*
 * Sync the hand-edited static site (../*.html + ../assets) into this Next.js app.
 *
 * The static HTML in the parent "Draft Portfolio" folder is the source of truth.
 * For each mapped page this script:
 *   - extracts the page body (between </nav> and the footer) and any <style> blocks,
 *   - rewrites asset paths (assets/x -> /assets/x) and .html links (-> Next routes),
 *   - copies every referenced asset into public/assets/,
 *   - records the page's scripts (inline + shared libs) in their original order,
 *   - writes content/static/<name>.js and a thin page.js that renders it.
 * It also copies the shared CSS (assets/*.css -> app/styles/) and the shared JS
 * libraries (-> lib/static-scripts.js).
 *
 * Usage:  npm run sync:static        (run locally, then commit + push)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.resolve(ROOT, "..");

// static file -> { route dir under app/, content name }
const PAGES = {
  "index.html": { dir: "app", name: "home" },
  "Projects.html": { dir: "app/projects", name: "projects" },
  "Concepts.html": { dir: "app/concepts", name: "concepts" },
  "Posterfolio.html": { dir: "app/posterfolio", name: "posterfolio" },
  "Logofolio.html": { dir: "app/logofolio", name: "logofolio" },
  "PikaBox.html": { dir: "app/work/pikabox", name: "pikabox" },
  "Fortune eCash v2.html": { dir: "app/work/fortune-ecash", name: "fortune-ecash" },
  "AgriFlow.html": { dir: "app/work/agriflow", name: "agriflow" },
  "Advenio.html": { dir: "app/work/advenio", name: "advenio" },
  "MLearn.html": { dir: "app/work/mlearn", name: "mlearn" },
  "Toedur.html": { dir: "app/work/toedur", name: "toedur" },
  "Simplia.html": { dir: "app/work/simplia", name: "simplia" },
  "Chii Neema.html": { dir: "app/work/chii-neema", name: "chii-neema" },
  "Tickety.html": { dir: "app/work/tickety", name: "tickety" },
};

// .html link targets -> routes (covers pages that are not synced, too)
const ROUTES = {
  "index.html": "/", "Home.html": "/", "Projects.html": "/projects", "Concepts.html": "/concepts",
  "Resume.html": "/resume", "Posterfolio.html": "/posterfolio", "Logofolio.html": "/logofolio",
  "PikaBox.html": "/work/pikabox", "Fortune eCash v2.html": "/work/fortune-ecash",
  "Fortune eCash.html": "/work/fortune-ecash", "AgriFlow.html": "/work/agriflow",
  "Advenio.html": "/work/advenio", "MLearn.html": "/work/mlearn", "Toedur.html": "/work/toedur",
  "Simplia.html": "/work/simplia", "Chii Neema.html": "/work/chii-neema", "Tickety.html": "/work/tickety",
  "Amarachi.html": "/brand/amarachi", "Everything Riri.html": "/brand/everything-riri",
  "Kindhearts.html": "/brand/kindhearts", "Daftari Kenya.html": "/brand/daftari-kenya",
  "Brea Cakes.html": "/brand/brea-cakes",
};

// Shared JS libraries the static pages load (motion.js is handled the same way so
// scroll-reveal also works after client-side navigation).
const LIBS = ["interactions-lib.js", "interactions.js", "wf-slider.js", "motion.js"];

// Font stylesheet already provided by next/font in app/layout.js
const BASE_FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght,8..60,200..900;1,8..60,200..900&family=Plus+Jakarta+Sans:ital,wght,200..800;1,200..800&family=JetBrains+Mono:ital,wght,100..800;1,100..800&family=Caveat:wght..700&display=swap";

const copied = new Set();
function copyAsset(rel) {
  const clean = decodeURIComponent(rel.split(/[?#]/)[0]);
  if (copied.has(clean)) return;
  const from = path.join(SRC, clean);
  const to = path.join(ROOT, "public", clean);
  if (!fs.existsSync(from)) { console.warn(`  ! missing asset: ${clean}`); return; }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  const a = fs.statSync(from);
  if (!fs.existsSync(to) || fs.statSync(to).size !== a.size) fs.copyFileSync(from, to);
  copied.add(clean);
}

function rewrite(html) {
  // asset references in attributes and inline css
  html = html.replace(/((?:src|href|poster|data-src|srcset)=["'])assets\//g, "$1/assets/");
  html = html.replace(/url\((['"]?)assets\//g, "url($1/assets/");
  const live = html.replace(/<!--[\s\S]*?-->/g, ""); // ignore commented-out markup
  for (const m of live.matchAll(/(?:src|href|poster|data-src)=["']\/(assets\/[^"']+)["']/g)) copyAsset(m[1]);
  for (const m of live.matchAll(/srcset=["']([^"']+)["']/g))
    for (const part of m[1].split(",")) { const u = part.trim().split(/\s+/)[0]; if (u.startsWith("/assets/")) copyAsset(u.slice(1)); }
  for (const m of live.matchAll(/url\(['"]?\/(assets\/[^'")]+)['"]?\)/g)) copyAsset(m[1]);
  // links between pages
  html = html.replace(/href=(["'])([^"'#]+?\.html)(#[^"']*)?\1/g, (all, q, file, hash = "") => {
    const route = ROUTES[decodeURIComponent(file)];
    return route ? `href=${q}${route}${hash}${q}` : all;
  });
  return html;
}

function extract(file) {
  const raw = fs.readFileSync(path.join(SRC, file), "utf8");
  const head = raw.slice(0, raw.indexOf("<body"));
  const bodyTag = (raw.match(/<body([^>]*)>/) || [])[1] || "";
  const label = (bodyTag.match(/data-screen-label="([^"]*)"/) || [])[1] || "";
  const bodyClass = (bodyTag.match(/class="([^"]*)"/) || [])[1] || "";

  const styles = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  const fonts = [...head.matchAll(/<link[^>]+href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/g)]
    .map((m) => m[1].replace(/&amp;/g, "&")).filter((h) => h !== BASE_FONT_HREF);

  let body = raw.slice(raw.indexOf("<body"), raw.lastIndexOf("</body>"));
  // scripts in document order
  const scripts = [];
  for (const m of body.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    const srcAttr = (m[1].match(/src="([^"]+)"/) || [])[1];
    if (srcAttr) {
      const lib = path.basename(srcAttr);
      if (LIBS.includes(lib)) scripts.push({ lib });
      else console.warn(`  ! unknown script ${srcAttr} in ${file}`);
    } else if (m[2].trim()) scripts.push({ code: m[2] });
  }
  body = body.replace(/<script[\s\S]*?<\/script>/g, "");
  // page content: after the site nav, before the site footer (Nav/Footer come from app/layout.js)
  const navEnd = body.indexOf("</nav>");
  let start = navEnd >= 0 ? navEnd + 6 : body.indexOf(">") + 1;
  let end = body.search(/<footer class="cta-footer"/);
  if (end < 0) end = body.length;
  let content = body.slice(start, end).trim();
  // anything after the footer that is not the footer itself (e.g. modal roots)
  const footerClose = body.indexOf("</footer>", end);
  if (footerClose >= 0) {
    const tail = body.slice(footerClose + 9).trim();
    if (tail) content += "\n" + tail;
  }
  // inline <style> blocks that live inside the body stay in the html as-is
  return { label, bodyClass, styles, fonts, scripts, html: rewrite(content), css: rewrite(styles.join("\n")) };
}

function pageSource(name, existing) {
  const meta = existing.match(/export const metadata = [\s\S]*?\n};\n/);
  return `// Generated by scripts/sync-static.mjs from the static site — edit the static HTML, then re-run \`npm run sync:static\`.
import StaticPage from "@/components/StaticPage";
import content from "@/content/static/${name}";
${meta ? "\n" + meta[0] : ""}
export default function Page() {
  return <StaticPage {...content} />;
}
`;
}

// ---- shared CSS ------------------------------------------------------------
const FONT_FIX = `  /* --font-serif/--font-sans/--font-mono are set directly on <html> by
     next/font's .variable classes in app/layout.js (already include a
     fallback) — redeclaring them here would be a cyclic var(), which CSS
     treats as invalid. Only --font-script needs mapping, since its target
     name differs from next/font's --font-caveat. */
  --font-script: var(--font-caveat), cursive;`;
const cssFiles = fs.readdirSync(path.join(SRC, "assets")).filter((f) => f.endsWith(".css"));
for (const f of cssFiles) {
  let css = rewrite(fs.readFileSync(path.join(SRC, "assets", f), "utf8"));
  css = css.replace(/url\((['"]?)(?!\/|data:|https?:)([^'")]+)\1\)/g, (all, q, rel) => {
    const p = path.posix.join("assets", rel); copyAsset(p); return `url(${q}/${p}${q})`;
  });
  if (f === "styles.css") {
    css = css.replace(/  --font-serif:[^\n]*\n  --font-sans:[^\n]*\n  --font-mono:[^\n]*\n  --font-script:[^\n]*/, FONT_FIX);
    if (!css.includes("var(--font-caveat)")) throw new Error("styles.css font block not found — check FONT_FIX");
  }
  fs.writeFileSync(path.join(ROOT, "app/styles", f), css);
}
const globals = path.join(ROOT, "app/globals.css");
let g = fs.readFileSync(globals, "utf8");
for (const f of cssFiles) if (!g.includes(`./styles/${f}`)) g = g.trimEnd() + `\n@import "./styles/${f}";\n`;
fs.writeFileSync(globals, g);

// ---- shared JS libraries ----------------------------------------------------
const libOut = LIBS.map((l) => `  ${JSON.stringify(l)}: ${JSON.stringify(fs.readFileSync(path.join(SRC, "assets", l), "utf8"))},`).join("\n");
fs.writeFileSync(path.join(ROOT, "lib/static-scripts.js"),
  `// Generated by scripts/sync-static.mjs — copies of the static site's shared JS.\nexport const STATIC_LIBS = {\n${libOut}\n};\n`);

// ---- pages -------------------------------------------------------------------
fs.mkdirSync(path.join(ROOT, "content/static"), { recursive: true });
for (const [file, { dir, name }] of Object.entries(PAGES)) {
  const c = extract(file);
  const data = { label: c.label, bodyClass: c.bodyClass, fonts: c.fonts, css: c.css, html: c.html, scripts: c.scripts };
  fs.writeFileSync(path.join(ROOT, "content/static", `${name}.js`),
    `// Generated by scripts/sync-static.mjs from "${file}" — do not edit by hand.\nconst content = ${JSON.stringify(data, null, 1)};\nexport default content;\n`);
  const pagePath = path.join(ROOT, dir, "page.js");
  const existing = fs.existsSync(pagePath) ? fs.readFileSync(pagePath, "utf8") : "";
  fs.writeFileSync(pagePath, pageSource(name, existing));
  console.log(`synced ${file} -> ${dir}/page.js (${c.scripts.length} scripts, ${c.fonts.length} extra fonts)`);
}
console.log(`assets copied/checked: ${copied.size}`);
