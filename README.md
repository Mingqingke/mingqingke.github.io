# OFFSET

独立产品工作室的官网。17 件作品，一名作者。

- 站点：<https://mingqingke.github.io/>
- 结构：首页 / 全部作品 / 每件作品的详情页 / 记录 / 关于
- 数据：`src/data/projects.ts` 是唯一数据源，卡片、分类、搜索、详情、动态都从它读

## 视觉

浅色优先。纸面（#F1EEE7）+ 象牙白 + 浅灰分区，近黑字，一个朱红强调色（#E0402A）。
标题用思源宋体子集，拉丁与正文用 Inter，都自托管。品牌概念是「偏移」：
首屏标题压着一层红色错位副本 作品用横向轨道 事件视界用深色剧场做滚动缩放
动效只用 transform / opacity / clip-path，尊重 prefers-reduced-motion。

## 真实性约定

版本号、安装包体积、日期、仓库地址都来自各项目的 README / CHANGELOG / 版本配置与构建产物。
没有的东西不写：没有截图的项目只做图标与字排，不合成假界面；没有公开仓库的项目不放假下载入口。

## 结构

```
src/
  data/projects.ts     作品数据（唯一数据源）
  data/site.ts         品牌、方法与联系
  components/          导航、页脚、搜索、动效原语、品牌标记
  pages/               Home / Products / Project / Updates / About / NotFound
  lib/seo.ts           每个路由的标题、描述、canonical 与路由表
scripts/prerender.mjs  构建期把 21 个路由渲染成静态 HTML，并生成 sitemap / robots / 404
tools/                 图标转换（Android 自适应图标 → SVG）、字体子集、浏览器自检
```

## 本地

```bash
npm ci
npm run dev            # 本地开发
npm run build:all      # 客户端 + SSR 预渲染 → dist/
npm run preview        # 预览构建结果
```

字体子集在文案变动后重跑：`python3 tools/subset_fonts.py`（只保留源码里用到的汉字）。

## 技术

React 18 · Vite 5 · React Router 6 · Motion 11 · 原生 View Transitions · TypeScript。
样式手写，无 UI 框架；没有统计脚本、没有第三方请求。

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages。
预渲染保证 `/products/<slug>/` 这类地址可以直接打开、刷新与被抓取。

## 动效

- 进入站点的一次性品牌开场，可点击跳过，同一会话不重复
- 卡片 → 详情页：同一元素的 View Transition 形变（同名 `view-transition-name`）
- 首屏标题逐行遮罩升起、手机与渲染图先于正文落位
- 作品区块图片用 clip-path 拉开，而不是整体淡入
- `prefers-reduced-motion` 下全部退化为静态
