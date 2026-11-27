import { Link } from "react-router-dom";
import { site, aboutParagraphs, foundations, philosophy } from "../data/site";
import { counts } from "../data/projects";
import { Reveal } from "../components/Reveal";
import { IconArrowUpRight, IconGithub, IconMail, IconWeChat, IconQQ, IconDouyin } from "../components/Icons";

const colophon = [
  { k: "数据", v: "各项目的 README CHANGELOG 版本配置与构建产物 日期取自文件本身" },
  { k: "截图", v: "全部来自真实运行画面 没有截图的项目只用图标与字排 不合成假界面" },
  { k: "图标", v: "由各项目自己的自适应图标资源转换而来 不重绘" },
  { k: "字体", v: "思源宋体子集用于标题 Inter 子集用于拉丁 其余走系统字体" },
  { k: "站点", v: "React 与 Vite 构建 页面在构建期预渲染为静态 HTML 没有统计脚本与第三方请求" },
];

export function About() {
  const c = site.contacts;
  return (
    <div className="shell">
      <div className="page-head">
        <Reveal>
          <span className="micro">Studio — {site.since}</span>
        </Reveal>
        <Reveal delay={0.04}>
          <h1 className="page-title">
            {site.name}
            <span className="red">.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="page-lede">{site.tagline}</p>
        </Reveal>
      </div>

      <div className="studio" style={{ paddingTop: "clamp(26px,3.4vw,44px)" }}>
        <div className="studio-lead">
          一个人 一间屋子
          <br />
          一堆还在跑的真机
        </div>
        <div className="studio-note">
          {aboutParagraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <section style={{ marginTop: "clamp(48px,6vw,96px)" }}>
        <div className="p-sec-head">
          <h2 className="h3" style={{ fontFamily: "var(--serif)" }}>
            方法
          </h2>
          <span className="micro">Method</span>
        </div>
        <div className="method" style={{ paddingTop: 0 }}>
          {philosophy.map((p, i) => (
            <Reveal className="method-item" key={p.title} delay={i * 0.04}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "clamp(44px,5.4vw,84px)" }}>
        <div className="p-sec-head">
          <h2 className="h3" style={{ fontFamily: "var(--serif)" }}>
            底座
          </h2>
          <span className="micro">Shared base</span>
        </div>
        <div className="method" style={{ paddingTop: 0 }}>
          {foundations.map((f, i) => (
            <Reveal className="method-item" key={f.index} delay={i * 0.04}>
              <span className="n">{f.index}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              <span className="micro" style={{ display: "block", marginTop: 10 }}>
                {f.fact}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ marginTop: "clamp(44px,5.4vw,84px)" }}>
        <div className="p-sec-head">
          <h2 className="h3" style={{ fontFamily: "var(--serif)" }}>
            联系
          </h2>
          <span className="micro">Contact</span>
        </div>
        <div className="link-list">
          <a className="link-row" href={c.github} target="_blank" rel="noreferrer noopener">
            <span className="k">
              <IconGithub width={14} height={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              GitHub
            </span>
            <span className="v">Mingqingke</span>
            <IconArrowUpRight width={14} height={14} />
          </a>
          <div className="link-row">
            <span className="k">
              <IconWeChat width={14} height={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              微信
            </span>
            <span className="v">{c.wechat}</span>
          </div>
          <div className="link-row">
            <span className="k">
              <IconQQ width={14} height={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              QQ
            </span>
            <span className="v">{c.qq}</span>
          </div>
          <div className="link-row">
            <span className="k">
              <IconDouyin width={14} height={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              抖音
            </span>
            <span className="v">{c.douyin}</span>
          </div>
          <a className="link-row" href={`mailto:${c.mail}`}>
            <span className="k">
              <IconMail width={14} height={14} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              邮箱
            </span>
            <span className="v">{c.mail}</span>
            <IconArrowUpRight width={14} height={14} />
          </a>
        </div>
      </section>

      <section style={{ marginTop: "clamp(44px,5.4vw,84px)" }}>
        <div className="p-sec-head">
          <h2 className="h3" style={{ fontFamily: "var(--serif)" }}>
            说明
          </h2>
          <span className="micro">Colophon</span>
        </div>
        <div>
          {colophon.map((co, i) => (
            <Reveal key={co.k} delay={i * 0.03}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "88px minmax(0, 1fr)",
                  gap: 18,
                  padding: "13px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="micro">{co.k}</span>
                <span className="small">{co.v}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="small" style={{ marginTop: 22 }}>
          {counts.total} 件作品 已发布 {counts.released} 开发中 {counts.developing} 实验{" "}
          {counts.experimental}
        </p>
        <div style={{ display: "flex", gap: 20, marginTop: 18 }}>
          <Link to="/products" className="tlink">
            全部作品 <IconArrowUpRight width={13} height={13} />
          </Link>
          <Link to="/updates" className="tlink">
            全部记录 <IconArrowUpRight width={13} height={13} />
          </Link>
        </div>
      </section>

      <div style={{ paddingBottom: 20 }} />
    </div>
  );
}
