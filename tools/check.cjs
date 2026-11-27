/* 用真实浏览器检查：截图、控制台错误、横向溢出、链接可达性。 */
const { chromium } = require("playwright");
const fs = require("node:fs");

const BASE = process.env.BASE || "http://127.0.0.1:4173";
const OUT = "/tmp/shots";
const routes = ["/", "/products", "/products/friendsim", "/products/arc", "/products/vela", "/updates", "/about", "/nope"];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const report = { pages: [], errors: [], overflow: [] };

  for (const [label, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
  ]) {
    const ctx = await browser.newContext({ viewport, reducedMotion: process.env.RM || "reduce", locale: "zh-CN" });
    const page = await ctx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error") report.errors.push(`${label} ${page.url()} :: ${m.text().slice(0, 200)}`);
    });
    page.on("pageerror", (e) => report.errors.push(`${label} PAGEERROR ${page.url()} :: ${String(e).slice(0, 200)}`));

    for (const r of routes) {
      await page.goto(BASE + r, { waitUntil: "networkidle" });
      await page.waitForTimeout(r === "/" ? 2400 : 500);
      if (process.env.SCROLL !== "0") {
        // 逐屏滚动，让滚动触发的揭示动画真正跑完，再截图
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < h; y += 700) {
          await page.evaluate((v) => window.scrollTo(0, v), y);
          await page.waitForTimeout(90);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(700);
      }
      const info = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelector("h1")?.textContent?.trim().slice(0, 40) ?? null,
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
        height: document.documentElement.scrollHeight,
        imgs: [...document.images].map((i) => ({
          src: i.currentSrc || i.src,
          ok: i.complete && i.naturalWidth > 0,
        })),
      }));
      if (info.sw > info.cw + 1) report.overflow.push(`${label} ${r} :: ${info.sw} > ${info.cw}`);
      const broken = info.imgs.filter((i) => !i.ok && i.src.startsWith("http")).map((i) => i.src);
      if (broken.length) report.errors.push(`${label} ${r} BROKEN IMG :: ${broken.join(", ")}`);
      const name = `${label}${r.replace(/\//g, "_")}${r.endsWith("/") ? "" : ""}`;
      if (label === "desktop" || ["/", "/products", "/products/friendsim"].includes(r)) {
        await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: process.env.FULL === "1" || r !== "/" });
      }
      report.pages.push({ label, r, ...info, imgs: info.imgs.length });
    }
    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync("/tmp/report.json", JSON.stringify(report, null, 1));
  console.log("pages:", report.pages.length, "errors:", report.errors.length, "overflow:", report.overflow.length);
  report.errors.slice(0, 8).forEach((e) => console.log("ERR", e));
  report.overflow.slice(0, 8).forEach((e) => console.log("OVF", e));
  report.pages.forEach((p) => console.log(p.label, p.r, "h1=", (p.h1 || "-").slice(0, 24), "h=" + p.height, "imgs=" + p.imgs));
})();
