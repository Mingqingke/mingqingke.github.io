import { Link } from "react-router-dom";
import { IconMark } from "./Icons";
import { site } from "../data/site";
import { categories, projects, byCategory } from "../data/projects";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand">
              <IconMark className="brand-mark" />
              <span>{site.name}</span>
              <span className="brand-latin">{site.latin}</span>
            </div>
            <p>
              {site.description}
            </p>
            <a href={site.mail ? `mailto:${site.mail}` : site.github} className="link-arrow">
              {site.mail}
            </a>
          </div>

          {categories.slice(0, 3).map((c) => (
            <div className="footer-col" key={c.id}>
              <h4>{c.name}</h4>
              <ul>
                {byCategory(c.id)
                  .slice(0, 5)
                  .map((p) => (
                    <li key={p.slug}>
                      <Link to={`/products/${p.slug}`}>{p.name}</Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {year} {site.name} · 全部内容由作者本人编写</span>
          <span>
            {projects.length} 个项目 · 数据取自各项目仓库与构建产物 · 最近整理 {new Date().toISOString().slice(0, 10)}
          </span>
        </div>
      </div>
    </footer>
  );
}
