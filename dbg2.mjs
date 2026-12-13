import { chromium } from "playwright";
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: {width:390,height:844} });
const p = await ctx.newPage();
await p.goto("http://127.0.0.1:3100/orders", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
const res = await p.evaluate(() => {
  const out = [];
  document.querySelectorAll("*").forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > 400 || r.left < -5) {
      out.push({ tag: el.tagName, cls: (el.className && el.className.toString().slice(0,80)) || "", w: Math.round(r.width), left: Math.round(r.left), sw: el.scrollWidth });
    }
  });
  return out.slice(0, 25);
});
console.log(JSON.stringify(res, null, 1));
await b.close();
