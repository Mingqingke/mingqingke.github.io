/* 找出窄屏下超出视口的元素 */
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://127.0.0.1:4173";

(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
    reducedMotion: "no-preference",
  });
  const page = await ctx.newPage();
  for (const r of ["/", "/products", "/products/friendsim", "/products/mingqingke", "/updates", "/about"]) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const out = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const bad = [];
      document.querySelectorAll("body *").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.width === 0) return;
        if (b.right > w + 1 || b.left < -1) {
          bad.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className || "").toString().slice(0, 40),
            left: Math.round(b.left),
            right: Math.round(b.right),
          });
        }
      });
      return { w, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 10) };
    });
    console.log(r, "sw", out.sw, "cw", out.w, JSON.stringify(out.bad));
  }
  await browser.close();
})();
