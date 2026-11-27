# 青器 QINGQI

独立数字产品工作室的官网。17 个项目，一名作者。

- 站点：<https://mingqingke.github.io/>
- 内容：首页 / 全部项目 / 每个项目的详情页 / 版本记录 / 关于
- 数据：`src/data/projects.ts` 是唯一数据源，卡片、分类、搜索、详情、动态都从它读

## 真实性约定

页面里的版本号、安装包体积、日期、仓库地址，都来自各项目目录中的 README、CHANGELOG、版本配置与构建产物。
没有的东西不写：没有截图的项目只做图标与字排，不合成假界面；没有公开仓库的项目不放假下载入口。

## 结构

```
src/
  data/projects.ts     产品数据（唯一数据源）
  data/site.ts         品牌、理念、底座
  components/          导航、卡片、搜索面板、动效原语
  pages/               Home / Products / Project / Updates / About / NotFound
  lib/seo.ts           每个路由的标题、描述、canonical 与路由表
scripts/prerender.mjs  构建期把 21 个路由渲染成静态 HTML，并生成 sitemap / robots / 404
tools/                 图标转换（Android 自适应图标 → SVG）、浏览器自检脚本
```

## 本地

```bash
npm ci
npm run dev            # 本地开发
npm run build:all      # 客户端 + SSR 预渲染 → dist/
npm run preview        # 预览构建结果
```

## 技术

React 18 · Vite 5 · React Router 6 · Motion 11 · 原生 View Transitions · TypeScript。
样式是手写 CSS，无 UI 框架；字体只有一份 Inter 拉丁子集，自行托管，无外部请求。

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。
预渲染保证了 `/products/<slug>` 这类地址可以直接打开、刷新与被抓取，而不是靠 404 兜底。

## 动效

- 进入站点的一次性品牌开场，可点击跳过，同一会话不重复
- 卡片 → 详情页：同一元素的 View Transition 形变（同名 `view-transition-name`），不支持的浏览器直接切换
- 首屏标题逐行遮罩升起、图标浮层随滚动产生视差
- 章节内容进入视口时淡入并轻微上移；`prefers-reduced-motion` 下全部退化为静态
