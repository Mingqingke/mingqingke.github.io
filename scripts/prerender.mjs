/**
 * 构建期预渲染：把每个路由渲染成真正的静态 HTML，
 * 这样详情页可以直接打开、刷新、被搜索引擎抓到，而不是靠 404 兜底。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const { render, allRoutes, seoFor, SITE_URL, canonicalUrl } = await import(
  path.join(root, "dist-ssr", "entry-server.js")
);

const today = new Date().toISOString().slice(0, 10);

function page(route, { noindex = false } = {}) {
  const seo = seoFor(route);
  const url = canonicalUrl(seo.path);
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: "行间 INTERLINE",
        inLanguage: "zh-CN",
        description: seoFor("/").description,
        publisher: { "@id": `${SITE_URL}/#studio` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#studio`,
        name: "行间 INTERLINE",
        url: `${SITE_URL}/`,
        sameAs: ["https://github.com/Mingqingke"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: `${SITE_URL}/` },
          ...(seo.path !== "/"
            ? [{ "@type": "ListItem", position: 2, name: seo.title, item: url }]
            : []),
        ],
      },
    ],
  };
  const body = render(route).replace(/\$&/g, "$&");
  return template
    .replace(/__TITLE__/g, escapeAttr(seo.title))
    .replace(/__DESC__/g, escapeAttr(seo.description))
    .replace(/__URL__/g, url)
    .replace(/__ROBOTS__/g, noindex || seo.robots === "noindex" ? "noindex,follow" : "index,follow")
    .replace("__STRUCTURED__", `<script type="application/ld+json">${JSON.stringify(structured)}</script>`)
    .replace("<!--APP-->", body);
}

function escapeAttr(s) {
  return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

let count = 0;
for (const route of allRoutes) {
  const html = page(route);
  const target =
    route === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, route.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  count++;
}

// GitHub Pages 对未知路径返回 404.html。这里预渲染的正是 NotFound 视图，
// 于是任意未知路径的水合结果与静态标记一致，不会触发 hydration 报错。
fs.writeFileSync(path.join(dist, "404.html"), page("/404", { noindex: true }));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((r) => {
    const seo = seoFor(r);
    const loc = canonicalUrl(seo.path);
    const priority = r === "/" ? "1.0" : r === "/products" ? "0.9" : seo.path.startsWith("/products/") ? "0.8" : "0.6";
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
  })
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

console.log(`prerendered ${count} routes (+404), sitemap with ${allRoutes.length} urls`);
