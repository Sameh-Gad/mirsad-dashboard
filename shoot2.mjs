import { chromium } from "playwright";
const b = await chromium.launch();
for (const [name, path, vp] of [["orders-mobile","/orders",{width:390,height:844}],["reports-mobile","/reports",{width:390,height:844}],["settings-mobile","/settings",{width:390,height:844}]]) {
  const ctx = await b.newContext({ viewport: vp });
  const p = await ctx.newPage();
  await p.goto("http://127.0.0.1:3100" + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  console.log(name, await p.evaluate(() => document.documentElement.scrollWidth));
  await p.screenshot({ path: `/downloads/shots/${name}.png` });
  await ctx.close();
}
await b.close();
