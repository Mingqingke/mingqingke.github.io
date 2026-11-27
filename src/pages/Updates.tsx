import { Link } from "react-router-dom";
import { updates, counts } from "../data/projects";
import { Reveal } from "../components/Reveal";
import { IconArrowUpRight } from "../components/Icons";

export function Updates() {
  const years = Array.from(new Set(updates.map((u) => u.date.slice(0, 4)))).sort((a, b) =>
    a < b ? 1 : -1,
  );

  return (
    <div className="shell">
      <div className="page-head">
        <Reveal>
          <span className="micro">Records — {updates.length}</span>
        </Reveal>
        <Reveal delay={0.04}>
          <h1 className="page-title">记录</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="page-lede">
            只记录发生过的事 构建产物 CHANGELOG 条目 发布日
            {counts.released} 件已发布 {counts.developing} 件在开发 {counts.experimental} 件停在验证
          </p>
        </Reveal>
      </div>

      {years.map((y) => (
        <section key={y} style={{ marginTop: "clamp(28px,3.4vw,48px)" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              paddingBottom: 10,
              borderBottom: "1px solid var(--ink)",
            }}
          >
            <span className="serif" style={{ fontSize: 22 }}>
              {y}
            </span>
            <span className="micro" style={{ marginLeft: "auto" }}>
              {updates.filter((u) => u.date.startsWith(y)).length} 条
            </span>
          </div>

          <div>
            {updates
              .filter((u) => u.date.startsWith(y))
              .map((u, i) => (
                <Reveal key={`${u.slug}-${u.version}-${i}`} delay={Math.min(i * 0.02, 0.16)}>
                  <Link to={`/products/${u.slug}`} className="rec">
                    <span className="rec-date">{u.date.slice(5)}</span>
                    <div>
                      <div className="rec-title">
                        {u.project}
                        <span>v{u.version}</span>
                      </div>
                      <ul className="rec-notes">
                        {u.notes.map((n, j) => (
                          <li key={j}>{n}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="rec-art">{u.artifact ?? ""}</span>
                  </Link>
                </Reveal>
              ))}
          </div>
        </section>
      ))}

      <div style={{ padding: "34px 0 10px" }}>
        <Link to="/products" className="tlink">
          全部作品 <IconArrowUpRight width={13} height={13} />
        </Link>
      </div>
    </div>
  );
}
