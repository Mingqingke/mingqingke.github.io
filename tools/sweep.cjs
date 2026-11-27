const { chromium } = require("playwright");
const fs = require("node:fs");
const urls = fs.readFileSync("/tmp/urls.txt", "utf8").trim().split("\n");
(async () => {
  const b = await chromium.launch({ args: ["--no-sandbox"] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  let bad = 0;
  for (const u of urls) {
    const p = await c.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(String(e).slice(0, 50)));
    p.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 50)); });
    let status = 0;
    try {
      const r = await p.goto(u, { waitUntil: "domcontentloaded", timeout: 45000 });
      status = r.status();
      await p.waitForTimeout(700);
      const h1 = (await p.textContent("h1")) || "-";
      const ov = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (status !== 200 || errs.length || ov > 0) {
        bad++;
        console.log("ISSUE", u, status, "ovf=" + ov, errs.join("|"));
      } else {
        console.log("ok   ", u.replace("https://mingqingke.github.io", ""), "|", h1.trim().slice(0, 16));
      }
    } catch (e) {
      bad++;
      console.log("FAIL", u, String(e).slice(0, 80));
    }
    await p.close();
  }
  console.log("checked", urls.length, "issues", bad);
  await b.close();
})();
