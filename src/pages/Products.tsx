import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categories, projects, statusLabel, counts, type CategoryId } from "../data/projects";
import { IconArrowUpRight, IconSearch } from "../components/Icons";
import { useTransitionNavigate } from "../lib/navigate";
import { Reveal } from "../components/Reveal";

export function Products() {
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");
  const go = useTransitionNavigate();

  const list = useMemo(() => {
    const key = q.trim().toLowerCase();
    return projects
      .filter((p) => (cat === "all" ? true : p.category === cat))
      .filter((p) =>
        key ? [p.name, p.latin, p.tagline, ...p.tech].join(" ").toLowerCase().includes(key) : true,
      )
      .sort((a, b) => a.order - b.order);
  }, [cat, q]);

  return (
    <div className="shell">
      <div className="page-head">
        <Reveal>
          <span className="micro">Index — {counts.total} works</span>
        </Reveal>
        <Reveal delay={0.04}>
          <h1 className="page-title">全部作品</h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="page-lede">
            按用途分四类 已发布的有签名安装包或能直接打开的页面
            开发中的有源码与构建产物 实验只到验证为止
          </p>
        </Reveal>
      </div>

      <div className="toolbar">
        <div className="chips">
          <button className="chip" data-on={cat === "all"} onClick={() => setCat("all")}>
            全部 <span className="count">{projects.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} className="chip" data-on={cat === c.id} onClick={() => setCat(c.id)}>
              {c.name}
              <span className="count">{projects.filter((p) => p.category === c.id).length}</span>
            </button>
          ))}
        </div>
        <label className="field">
          <IconSearch width={13} height={13} style={{ color: "var(--ink-3)" }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="按名称或技术筛选"
            aria-label="按名称或技术筛选"
          />
        </label>
      </div>

      <div className="index" style={{ marginTop: 0 }}>
        {list.map((p, i) => (
          <a
            key={p.slug}
            href={`/products/${p.slug}`}
            className="index-row"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              go(`/products/${p.slug}`);
            }}
          >
            <span className="idx-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="idx-name">
              {p.icon ? (
                <img
                  src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
              ) : null}
              <span>
                {p.name}
                <span className="idx-tag">{p.tagline}</span>
              </span>
            </span>
            <span className="idx-cat">{categories.find((c) => c.id === p.category)?.name}</span>
            <span className="idx-ver">{p.version ? `v${p.version}` : "—"}</span>
            <span className="idx-st" data-s={p.status}>
              {statusLabel[p.status]}
            </span>
            <IconArrowUpRight className="idx-go" width={14} height={14} />
          </a>
        ))}
      </div>

      {list.length === 0 && <div className="empty">没有匹配的作品 换个关键词试试</div>}

      <div style={{ padding: "34px 0 10px" }}>
        <Link to="/updates" className="tlink">
          看版本记录 <IconArrowUpRight width={13} height={13} />
        </Link>
      </div>
    </div>
  );
}
