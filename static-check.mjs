import { chromium } from "playwright";
const base = "http://127.0.0.1:3200/mirsad-dashboard";
const b = await chromium.launch();
const errs = [];
async function check(path, opts = {}) {
  const ctx = await b.newContext({ viewport: opts.viewport || { width: 1440, height: 900 }, colorScheme: opts.dark ? "dark" : "light", locale: "ar-EG" });
  const p = await ctx.newPage();
  p.on("pageerror", e => errs.push(path + ": " + e.message.slice(0, 120)));
  p.on("console", m => { if (m.type() === "error") errs.push(path + " console: " + m.text().slice(0, 120)); });
  await p.addInitScript(({ dark }) => { localStorage.setItem("theme", dark ? "dark" : "light"); localStorage.setItem("mirsad-lang", "ar"); }, { dark: !!opts.dark });
  const res = await p.goto(base + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  const info = await p.evaluate(() => ({ dir: document.documentElement.dir, font: getComputedStyle(document.body).fontFamily.slice(0, 40), cards: document.querySelectorAll(".rounded-2xl").length, svg: document.querySelectorAll("svg.recharts-surface").length, w: document.documentElement.scrollWidth }));
  if (opts.shot) await p.screenshot({ path: `/downloads/shots/${opts.shot}.png`, fullPage: !!opts.full });
  console.log(path || "/", res.status(), JSON.stringify(info));
  await ctx.close();
}
await check("/", { shot: "static-overview", full: true });
await check("/orders/", { shot: "static-orders" });
await check("/reports/", {});
await check("/settings/", {});
await check("/login/", {});
await check("/", { dark: true, shot: "static-overview-dark" });
await check("/", { viewport: { width: 390, height: 844 }, shot: "static-overview-mobile" });
console.log("ERRORS:", errs.length ? errs.slice(0, 6) : "none");
await b.close();
