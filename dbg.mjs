import { chromium } from "playwright";
const b = await chromium.launch();
for (const vp of [{width:390,height:844},{width:1440,height:900}]) {
  const ctx = await b.newContext({ viewport: vp });
  const p = await ctx.newPage();
  const errs = [];
  p.on("console", m => { if (m.type() === "error") errs.push(m.text().slice(0,300)); });
  p.on("pageerror", e => errs.push("PAGEERROR: " + e.message.slice(0,400)));
  await p.goto("http://127.0.0.1:3100/orders", { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  const info = await p.evaluate(() => ({ html: document.body.innerText.slice(0,120), nodes: document.querySelectorAll("main *").length, w: document.documentElement.scrollWidth }));
  console.log(vp.width, JSON.stringify(info), "ERRORS:", errs.length ? errs : "none");
  await ctx.close();
}
await b.close();
