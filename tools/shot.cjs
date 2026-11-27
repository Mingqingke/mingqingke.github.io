const { chromium } = require("playwright");
const [url, out, w, h, scrollTo, sel] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ["--no-sandbox"] });
  const c = await b.newContext({
    viewport: { width: Number(w), height: Number(h) },
    reducedMotion: "no-preference",
    deviceScaleFactor: Number(process.env.DPR || 1),
    isMobile: process.env.MOBILE === "1",
    hasTouch: process.env.MOBILE === "1",
  });
  const p = await c.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(2400);
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 700) {
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(80);
  }
  await p.evaluate((v) => window.scrollTo(0, v), Number(scrollTo || 0));
  await p.waitForTimeout(800);
  if (sel && sel !== "-") {
    const el = await p.$(sel);
    await el.screenshot({ path: out });
  } else {
    await p.screenshot({ path: out });
  }
  console.log("saved", out);
  await b.close();
})();
