import { site, aboutParagraphs, foundations } from "../data/site";
import { counts } from "../data/projects";
import { Reveal } from "../components/Reveal";
import { IconGithub, IconArrowUpRight } from "../components/Icons";

const colophon = [
  {
    k: "数据来源",
    v: "各项目仓库里的 README、CHANGELOG、版本配置文件与构建产物；日期取自文件本身。",
  },
  {
    k: "截图",
    v: "全部来自真实运行画面。没有截图的项目，只用图标与主题色，不合成假界面。",
  },
  {
    k: "图标",
    v: "由各项目自己的自适应图标资源（mipmap / drawable）转换为矢量，不重绘。",
  },
  {
    k: "站点",
    v: "React + Vite 构建，页面在构建期预渲染为静态 HTML；动画使用 Motion 与 View Transitions。",
  },
  {
    k: "隐私",
    v: "没有统计脚本、没有 Cookie、没有第三方字体与 CDN 请求。",
  },
];

export function About() {
  return (
    <div className="wrap">
      <div className="page-head">
        <Reveal>
          <p className="eyebrow">Studio · {site.since}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="page-title">
            {site.name}
            <span style={{ color: "var(--ink-3)" }}> · {site.latin}</span>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="page-lede">{site.tagline}</p>
        </Reveal>
      </div>

      <div style={{ display: "grid", gap: 18, maxWidth: "64ch", paddingBottom: 12 }}>
        {aboutParagraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.9 }}>{p}</p>
          </Reveal>
        ))}
      </div>

      <section style={{ marginTop: "clamp(40px,6vw,72px)" }}>
        <div className="foundations">
          {foundations.map((f, i) => (
            <Reveal className="found" key={f.index} delay={i * 0.05}>
              <div className="n">{f.index}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "clamp(48px,7vw,88px)" }}>
        <Reveal>
          <p className="eyebrow">Colophon</p>
          <h2 className="section-title" style={{ marginBottom: 28 }}>
            这个网站是怎么来的
          </h2>
        </Reveal>
        <div>
          {colophon.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.04}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(88px, 140px) minmax(0, 1fr)",
                  gap: 20,
                  padding: "16px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="eyebrow" style={{ paddingTop: 3 }}>
                  {c.k}
                </span>
                <span style={{ color: "var(--ink-2)", fontSize: 13.5, lineHeight: 1.8 }}>{c.v}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "clamp(48px,7vw,88px)" }}>
        <Reveal>
          <h2 className="section-title" style={{ marginBottom: 20 }}>
            联系方式
          </h2>
          <div className="access-list" style={{ maxWidth: 620 }}>
            <a className="access" href={site.github} target="_blank" rel="noreferrer noopener">
              <span className="k">GitHub</span>
              <span className="v">github.com/Mingqingke</span>
              <IconGithub width={15} height={15} />
            </a>
            {site.mail && (
              <a className="access" href={`mailto:${site.mail}`}>
                <span className="k">邮件</span>
                <span className="v">{site.mail}</span>
                <IconArrowUpRight width={15} height={15} />
              </a>
            )}
            <div className="access">
              <span className="k">项目数</span>
              <span className="v">
                {counts.total} 个 · 已发布 {counts.released} · 开发中 {counts.developing} · 实验{" "}
                {counts.experimental}
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      <div style={{ paddingBottom: 40 }} />
    </div>
  );
}
