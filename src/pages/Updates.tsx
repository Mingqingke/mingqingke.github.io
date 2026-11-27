import { Link } from "react-router-dom";
import { updates, counts } from "../data/projects";
import { Reveal } from "../components/Reveal";
import { IconArrowUpRight } from "../components/Icons";

export function Updates() {
  const years = Array.from(new Set(updates.map((u) => u.date.slice(0, 4)))).sort((a, b) => (a < b ? 1 : -1));

  return (
    <div className="wrap">
      <div className="page-head">
        <Reveal>
          <p className="eyebrow">Changelog · {updates.length}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="page-title">版本与进展</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="page-lede">
            只记录发生过的事：构建产物、CHANGELOG 条目、发布日。{counts.released} 个已发布，
            {counts.developing} 个在开发，{counts.experimental} 个停在验证阶段。
          </p>
        </Reveal>
      </div>

      {years.map((y) => (
        <section key={y} style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 0",
              borderTop: "1px solid var(--line)",
            }}
          >
            <span className="eyebrow">{y}</span>
            <span style={{ flex: 1, height: 1, background: "var(--line)" }} />
            <span className="eyebrow">
              {updates.filter((u) => u.date.startsWith(y)).length} 条
            </span>
          </div>

          <div className="updates">
            {updates
              .filter((u) => u.date.startsWith(y))
              .map((u, i) => (
                <Reveal key={`${u.slug}-${u.version}-${i}`} delay={Math.min(i * 0.03, 0.2)}>
                  <Link
                    to={`/products/${u.slug}`}
                    className="update-row"
                    style={{ ["--accent" as string]: u.accent }}
                  >
                    <span className="update-date">{u.date.slice(5)}</span>
                    <div className="update-main">
                      <h3>
                        <span className="update-dot" />
                        {u.project}
                        <span className="update-ver">v{u.version}</span>
                      </h3>
                      <ul className="update-notes">
                        {u.notes.map((n, j) => (
                          <li key={j}>{n}</li>
                        ))}
                      </ul>
                      {u.artifact && <div className="update-artifact">{u.artifact}</div>}
                    </div>
                    <IconArrowUpRight className="update-go" width={16} height={16} />
                  </Link>
                </Reveal>
              ))}
          </div>
        </section>
      ))}

      <div style={{ padding: "12px 0 40px" }}>
        <Link to="/products" className="link-arrow">
          回到全部项目 <IconArrowUpRight width={14} height={14} />
        </Link>
      </div>
    </div>
  );
}
