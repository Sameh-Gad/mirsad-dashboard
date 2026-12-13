import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: {width:390,height:844} });
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/orders", { waitUntil: "networkidle" });
await p.waitForTimeout(1000);
console.log(JSON.stringify(await p.evaluate(() => {
  const t = document.querySelector("table");
  const sc = t.parentElement;
  const cs = getComputedStyle(sc);
  const chain = [];
  let el = t;
  while (el && el !== document.documentElement) {
    const r = el.getBoundingClientRect();
    chain.push({ tag: el.tagName, w: Math.round(r.width), left: Math.round(r.left), ofx: getComputedStyle(el).overflowX, cw: el.clientWidth, sw: el.scrollWidth });
    el = el.parentElement;
  }
  return { docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, scOverflow: cs.overflowX, chain };
}), null, 1));
await b.close();
