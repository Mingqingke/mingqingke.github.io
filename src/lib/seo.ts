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
      title: `${site.name} ${site.latin} · 独立产品工作室`,
      description:
        "行间是一个人的独立产品工作室 做 Android 与 Web 上的小工具 系统 权限 对话 相机 档案 版本与截图都来自真实项目",
      path: "/",
    };
  }

  if (clean === "/products") {
    return {
      title: `全部作品 · ${projects.length} 件 · ${site.name}`,
      description: `行间工作室全部 ${projects.length} 件作品 Android 系统工具 AI 对话 系统层交互 网页实验 含版本 技术与真实截图`,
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
      title: `记录 · ${site.name}`,
      description: "所有作品的真实版本记录 构建产物 CHANGELOG 条目 发布日期",
      path: "/updates",
    };
  }

  if (clean === "/about") {
    return {
      title: `关于 · ${site.name} ${site.latin}`,
      description: "一个人的独立产品工作室 做什么 怎么验证 网站里的数据从哪来",
      path: "/about",
    };
  }

  return {
    title: `页面不存在 · ${site.name}`,
    description: "这个地址不存在 或者那一页已经改过名字",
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
