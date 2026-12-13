import { chromium } from "playwright";
const base = process.env.BASE || "http://127.0.0.1:3100";
const out = process.env.OUT || "/downloads/shots";
const browser = await chromium.launch();
async function shot(name, path, opts = {}) {
  const context = await browser.newContext({
    viewport: opts.viewport || { width: 1440, height: 900 },
    colorScheme: opts.dark ? "dark" : "light",
    locale: opts.lang === "en" ? "en-GB" : "ar-EG",
  });
  const page = await context.newPage();
  await page.addInitScript(({ dark, lang }) => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    localStorage.setItem("mirsad-lang", lang);
  }, { dark: !!opts.dark, lang: opts.lang || "ar" });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(opts.wait || 1500);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: !!opts.full });
  await context.close();
  console.log("shot", name);
}
await shot("overview-ar-light", "/");
await shot("overview-full", "/", { full: true });
await shot("orders-ar-light", "/orders");
await shot("orders-mobile", "/orders", { viewport: { width: 390, height: 844 } });
await shot("reports-full", "/reports", { full: true });
await shot("login-dark", "/login", { dark: true });
await shot("settings-dark", "/settings", { dark: true });
await shot("overview-mobile", "/", { viewport: { width: 390, height: 844 } });
await browser.close();
