// Renders the home page's share picture, app/opengraph-image.png (1200 x 630), from the page's own fonts, tokens, logo
// and hero line (docs/DECISIONS.md, L29, L33, L36). Re-run it when the hero line changes, then rebuild. The accounting-firm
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

// The hero's desk (components/home/Desk.tsx, lib/home.ts DESK): Sara's morning, what waits for her, and the month-end
// accounts in progress. Keep the rows' amounts in step with lib/home.ts.
const card = ({ wordmark, mark, lines, chip }) => `
<div class="glow"></div>
<div class="left">
  <div class="logo">${wordmark}</div>
  <div class="mid">
    <p class="chip-accent"><span class="dot"></span>${chip}</p>
    <h1 class="display">${lines.map((l, i) => `<span class="${i ? "muted" : ""}">${l}</span>`).join("")}</h1>
    <p class="sub">AI that does your repetitive finance work. A person approves what matters.</p>
  </div>
  <p class="foot">Free 20-minute call <span class="sep">·</span> oneth.ai</p>
</div>
<div class="app">
  <div class="head">${mark}<div><p class="t">Good morning, Sara</p><p class="s">47 tasks done by AI today</p></div><span class="pill"><i></i>AI at work</span></div>
  <div class="panel">
    <div class="lab"><span>Waiting for you</span><span class="warn">4 to approve</span></div>
    ${[
      ["Supplier bill, price changed", "Gulf Packaging · box price up", "3,711.75"],
      ["Reminder to a late customer", "Blue Reef Events · 14 days late", "6,250.00"],
      ["Supplier payments to approve", "6 bills due this week", "24,860.50"],
    ]
      .map(([t, s, a]) => `<div class="tile"><span class="txt"><b>${t}</b><em>${s}</em></span><span class="amt">AED ${a}</span></div>`)
      .join("")}
  </div>
  <div class="panel work"><div class="tile"><span class="txt"><b>November management accounts</b><span class="bar"><b></b></span></span><span class="acc">40%</span></div></div>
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
.app{position:absolute;left:700px;top:92px;width:440px;padding:16px 16px 16px;background:var(--color-canvas);border:1px solid var(--color-line);border-radius:24px;
  box-shadow:0 1px 2px rgb(24 24 27/0.04),0 18px 48px rgb(24 24 27/0.10);font-family:var(--font-inter);font-weight:400;font-size:13px;color:var(--color-ink)}
.head{display:flex;gap:11px;align-items:center;padding:2px 4px 14px}
.head img{width:32px;height:32px}
.t{font-weight:600;font-size:16px;letter-spacing:-0.01em}
.s{margin-top:2px;color:var(--color-muted);font-size:12px}
.pill{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;background:var(--color-accent-soft);color:var(--color-accent-ink);font-weight:600;font-size:12px}
.pill i{width:6px;height:6px;border-radius:50%;background:var(--color-accent)}
.panel{background:var(--color-paper);border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:6px}
.panel.work{margin-top:8px}
.lab{display:flex;justify-content:space-between;align-items:center;padding:2px 4px 6px;font-weight:600;font-size:14px}
.warn{background:var(--color-warn-soft);color:var(--color-warn);border-radius:999px;padding:2px 9px;font-size:11.5px}
.tile{display:flex;align-items:center;gap:10px;background:var(--color-line-soft);border-radius:12px;padding:8px 12px}
.txt{flex:1;min-width:0;display:flex;flex-direction:column}
.txt b{font-weight:600;font-size:13px}
.txt em{font-style:normal;color:var(--color-muted);font-size:11.5px}
.amt{font-weight:600;font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}
.acc{font-weight:600;font-size:12px;color:var(--color-accent-ink)}
.bar{display:block;margin-top:7px;width:100%;height:6px;border-radius:9px;background:var(--color-paper);overflow:hidden}
.bar b{display:block;width:40%;height:100%;background:var(--color-accent);border-radius:9px}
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
