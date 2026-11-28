import { Link } from "react-router-dom";
import { Brand } from "./Brand";
import { site } from "../data/site";
import { projects, projects as all, counts } from "../data/projects";
import { IconGithub, IconMail, IconWeChat, IconQQ, IconDouyin } from "./Icons";

export function Footer() {
  const c = site.contacts;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p>{site.description}</p>
          </div>

          <div className="footer-col">
            <h4>作品</h4>
            <ul>
              {projects
                .slice()
                .sort((a, b) => a.order - b.order)
                .slice(0, 5)
                .map((p) => (
                  <li key={p.slug}>
                    <Link to={`/products/${p.slug}`}>{p.name}</Link>
                  </li>
                ))}
              <li>
                <Link to="/products" style={{ color: "var(--red)" }}>
                  全部 {counts.total} 件
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>联系</h4>
            <ul>
              <li>
                <span className="contact-row">
                  <IconWeChat width={13} height={13} />
                  <b>{c.wechat}</b>
                </span>
              </li>
              <li>
                <span className="contact-row">
                  <IconQQ width={13} height={13} />
                  <b>{c.qq}</b>
                </span>
              </li>
              <li>
                <span className="contact-row">
                  <IconDouyin width={13} height={13} />
                  <b>{c.douyin}</b>
                </span>
              </li>
              <li>
                <a className="contact-row" href={c.github} target="_blank" rel="noreferrer noopener">
                  <IconGithub width={13} height={13} />
                  <b>Mingqingke</b>
                </a>
              </li>
              <li>
                <a className="contact-row" href={`mailto:${c.mail}`}>
                  <IconMail width={13} height={13} />
                  <b>{c.mail}</b>
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>站点</h4>
            <ul>
              <li>
                <Link to="/products">作品</Link>
              </li>
              <li>
                <Link to="/updates">记录</Link>
              </li>
              <li>
                <Link to="/about">关于</Link>
              </li>
              <li>
                <a href="/sitemap.xml">站点地图</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>说明</h4>
            <ul>
              <li>
                <span style={{ lineHeight: 1.7 }}>版本与日期取自项目文件</span>
              </li>
              <li>
                <span style={{ lineHeight: 1.7 }}>截图来自真实运行画面</span>
              </li>
              <li>
                <span style={{ lineHeight: 1.7 }}>{all.length} 件作品 · 一名作者</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          {site.name}
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {site.name} {site.latin}
          </span>
          <span>Android 与 Web · 独立产品工作室</span>
        </div>
      </div>
    </footer>
  );
}
