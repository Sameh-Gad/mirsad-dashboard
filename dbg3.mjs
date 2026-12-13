import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: {width:390,height:844} });
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/orders", { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
console.log(JSON.stringify(await p.evaluate(() => {
  const el = document.elementFromPoint(200, 400);
  return {
    scrollX: window.scrollX,
    docScrollLeft: document.documentElement.scrollLeft,
    bodyScrollLeft: document.body.scrollLeft,
    dir: document.documentElement.dir,
    at: el ? el.tagName + "." + (el.className||"").toString().slice(0,50) : null,
    mainRect: (() => { const m = document.querySelector("main"); const r = m.getBoundingClientRect(); return {left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width)}; })(),
    bodyOverflow: getComputedStyle(document.body).overflow,
  };
}), null, 1));
await p.screenshot({ path: "/downloads/shots/orders-mobile-full.png", fullPage: true });
await b.close();
