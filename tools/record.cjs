/* 真机式验收：用 Chromium 录下页面从打开到滚到底的过程 */
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const BASE = process.env.BASE || "http://127.0.0.1:4173";
const OUT = process.env.OUT || "/workspace/offset-recordings";
fs.mkdirSync(OUT, { recursive: true });

async function smoothScroll(page, total, ms) {
  await page.evaluate(
    async ({ total, ms }) => {
      const start = performance.now();
      const y0 = window.scrollY;
      await new Promise((res) => {
        const step = (t) => {
          const p = Math.min(1, (t - start) / ms);
          // ease-in-out 让滚动有起有落
          const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          window.scrollTo(0, y0 + total * e);
          if (p < 1) requestAnimationFrame(step);
          else res();
        };
        requestAnimationFrame(step);
      });
    },
    { total, ms },
  );
}

async function clip(name, url, viewport, seconds = 16) {
  const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
    recordVideo: { dir: path.join(OUT, "raw"), size: viewport },
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2600); // 开场
  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  await smoothScroll(page, total, (seconds - 4) * 1000);
  await page.waitForTimeout(1200);
  const video = page.video();
  await ctx.close();
  const src = await video.path();
  await browser.close();
  console.log(name, "->", src);
  return src;
}

(async () => {
  const home = await clip("home-desktop", BASE + "/", { width: 1440, height: 900 }, 28);
  const detail = await clip("detail-friendsim", BASE + "/products/friendsim/", { width: 1440, height: 900 }, 20);
  const mobile = await clip("home-mobile", BASE + "/", { width: 390, height: 844 }, 20);
  fs.writeFileSync(
    path.join(OUT, "manifest.json"),
    JSON.stringify({ home, detail, mobile }, null, 1),
  );
})();
