// Renders the home page's share picture, app/opengraph-image.png (1200 x 630), from the page's own fonts, tokens, logo
// and hero line (docs/DECISIONS.md, L29, L33). Re-run it when the hero line changes, then rebuild. The accounting-firm
// page's picture is made by scripts/og-image.mjs.
//
//   cd landing
//   npm run build && npx next start -p 3210 -H 127.0.0.1     (in a second terminal)
//   node scripts/og-image-home.mjs [out.png] [base url]
//
// Uses the Playwright that the app (../frontend) installs; set PLAYWRIGHT_DIR to use another copy. Renders in
// Microsoft Edge.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_DIR || "../../frontend/node_modules/playwright");

const OUT = process.argv[2] ?? fileURLToPath(new URL("../app/opengraph-image.png", import.meta.url));
const BASE = process.argv[3] ?? "http://127.0.0.1:3210";

const tick = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

// The hero's card (lib/home.ts, TODAY): the first rows, the one waiting for a person, and the report in progress.
const card = ({ wordmark, mark, lines, chip }) => `
<div class="glow"></div>
<div class="left">
  <div class="logo">${wordmark}</div>
  <div class="mid">
    <p class="chip-accent"><span class="dot"></span>${chip}</p>
    <h1 class="display">${lines.map((l, i) => `<span class="${i ? "muted" : ""}">${l}</span>`).join("")}</h1>
    <p class="sub">AI that does your back office's repetitive work. A person approves what matters.</p>
  </div>
  <p class="foot">Free 20-minute call <span class="sep">·</span> oneth.ai</p>
</div>
<div class="app">
  <div class="head">${mark}<div><p class="t">This morning</p><p class="s">Done by AI, checked by your team</p></div></div>
  <div class="row"><span class="ok">${tick}</span><span class="txt">Read 14 supplier invoices and keyed them in</span></div>
  <div class="row"><span class="ok">${tick}</span><span class="txt">Matched 52 bank lines to what they pay for</span></div>
  <div class="row"><span class="wait"><i></i></span><span class="txt">Drafted reminders for 3 customers who are late</span><span class="btn">Review</span></div>
  <div class="row"><span class="ok">${tick}</span><span class="txt">Updated 6 orders from signed delivery notes</span></div>
  <div class="row"><span class="work"><i></i></span><span class="txt">Putting together November’s sales report<span class="bar"><b></b></span></span></div>
</div>`;

const css = `
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{position:relative;background:var(--color-canvas);color:var(--color-ink);font-family:var(--font-geist-sans);-webkit-font-smoothing:antialiased}
p,h1{margin:0}
.glow{position:absolute;left:520px;top:-300px;width:1000px;height:760px;border-radius:50%;background:radial-gradient(closest-side,rgb(3 63 254/0.10),transparent)}
.left{position:absolute;left:72px;top:60px;bottom:58px;width:600px;display:flex;flex-direction:column}
.logo svg{height:38px;width:auto;color:var(--color-ink);display:block}
.mid{margin-top:auto;margin-bottom:auto}
.chip-accent{display:inline-flex;align-items:center;gap:9px;height:36px;padding:0 15px;border-radius:999px;background:var(--color-accent-soft);color:var(--color-accent-ink);font-size:17px;font-weight:550}
.dot{width:7px;height:7px;border-radius:50%;background:var(--color-accent)}
h1.display{margin-top:22px;font-size:62px;display:flex;flex-direction:column}
.muted{color:var(--color-muted)}
.sub{margin-top:22px;font-size:24px;line-height:1.35;color:var(--color-muted);max-width:540px;letter-spacing:-0.01em}
.foot{font-size:19px;font-weight:550;color:var(--color-accent-ink);letter-spacing:-0.005em}
.sep{color:var(--color-faint);margin:0 4px}
.app{position:absolute;left:712px;top:104px;width:420px;padding:20px 22px 10px;background:var(--color-paper);border:1px solid var(--color-line);border-radius:24px;
  box-shadow:0 1px 2px rgb(24 24 27/0.04),0 18px 48px rgb(24 24 27/0.08);font-family:var(--font-inter);font-weight:400;font-size:13.5px;color:var(--color-ink)}
.head{display:flex;gap:12px;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--color-line-soft)}
.head img{width:30px;height:30px}
.t{font-weight:600;font-size:15.5px;letter-spacing:-0.01em}
.s{margin-top:2px;color:var(--color-muted);font-size:12.5px}
.row{display:flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid var(--color-line-soft)}
.row:last-child{border-bottom:0}
.row>span:first-child{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%}
.ok{background:var(--color-ok-soft);color:var(--color-ok)}
.wait{background:var(--color-warn-soft)}.wait i{width:8px;height:8px;border-radius:50%;background:var(--color-warn)}
.work{background:var(--color-accent-soft)}.work i{width:8px;height:8px;border-radius:50%;background:var(--color-accent)}
.txt{flex:1;line-height:1.35}
.bar{display:block;margin-top:7px;width:190px;height:6px;border-radius:9px;background:var(--color-line-soft);overflow:hidden}
.bar b{display:block;width:64%;height:100%;background:var(--color-accent);border-radius:9px}
.btn{flex:none;display:inline-flex;align-items:center;height:30px;padding:0 13px;border-radius:999px;background:var(--color-ink);color:var(--color-paper);font-weight:600;font-size:12.5px}
`;

const browser = await chromium.launch({ channel: "msedge" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const info = await page.evaluate(() => {
    const h1 = document.querySelector("#hero-title");
    return {
      htmlClass: document.documentElement.className,
      css: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href),
      wordmark: document.querySelector('svg[aria-label="oneth"]')?.outerHTML ?? "",
      mark: `<img src="${location.origin}/oneth-icon.svg" alt="">`,
      lines: h1 ? [...h1.children].map((s) => s.textContent.replace(/\s+/g, " ").trim()) : [],
      chip: h1?.previousElementSibling?.textContent.trim() ?? "",
    };
  });
  if (!info.wordmark || info.lines.length !== 2 || !info.chip) throw new Error(`Unexpected page: ${JSON.stringify(info)}`);
  const html = `<!doctype html><html class="${info.htmlClass}"><head><meta charset="utf-8">${info.css
    .map((h) => `<link rel="stylesheet" href="${h}">`)
    .join("")}<style>${css}</style></head><body>${card(info)}</body></html>`;
  // Served from the page's own origin so its font files load.
  await page.route(BASE + "/__og-card", (route) => route.fulfill({ status: 200, contentType: "text/html", body: html }));
  await page.goto(BASE + "/__og-card", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: OUT });
  console.log(`wrote ${OUT} (${info.lines.join(" / ")})`);
} finally {
  await browser.close();
}
