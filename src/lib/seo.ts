import { projectBySlug, projects } from "../data/projects";
import { site } from "../data/site";

export const SITE_URL = "https://mingqingke.github.io";

/** 静态目录页的真实地址带尾斜杠，canonical 与 sitemap 都按这个写 */
export function canonicalUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path.replace(/\/+$/, "")}/`;
}

export interface Seo {
  title: string;
  description: string;
  path: string;
  robots?: string;
}

export function seoFor(pathname: string): Seo {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/") {
    return {
      title: `${site.name} ${site.latin} · 独立数字产品工作室`,
      description:
        "青器是一个人的工作室：Android 系统工具、对话与 AI、系统层交互与网页实验。版本、体积与截图都来自真实项目。",
      path: "/",
    };
  }

  if (clean === "/products") {
    return {
      title: `全部项目 · ${projects.length} 个 · ${site.name}`,
      description: `青器工作室全部 ${projects.length} 个项目：Android 系统工具、AI 对话、系统层交互与网页实验，含版本、技术与真实截图。`,
      path: "/products",
    };
  }

  if (clean.startsWith("/products/")) {
    const p = projectBySlug(clean.split("/")[2] ?? "");
    if (p) {
      return {
        title: `${p.name} · ${p.tagline} · ${site.name}`,
        description: `${p.tagline}。${p.intro[0].slice(0, 78)}…`,
        path: `/products/${p.slug}`,
      };
    }
  }

  if (clean === "/updates") {
    return {
      title: `版本与进展 · ${site.name}`,
      description: "所有项目的真实版本记录：构建产物、CHANGELOG 条目与发布日期。",
      path: "/updates",
    };
  }

  if (clean === "/about") {
    return {
      title: `关于 · ${site.name} ${site.latin}`,
      description: "一个人的独立数字产品工作室：做什么、怎么验证、网站里的数据从哪来。",
      path: "/about",
    };
  }

  return {
    title: `页面不存在 · ${site.name}`,
    description: "这个页面不存在或已经移动。",
    path: clean,
    robots: "noindex",
  };
}

export const allRoutes = [
  "/",
  "/products",
  ...projects.map((p) => `/products/${p.slug}`),
  "/updates",
  "/about",
];
