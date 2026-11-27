import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { categories, projects, statusLabel, type CategoryId } from "../data/projects";
import { Mark } from "../components/Mark";
import { IconSearch, IconArrowUpRight } from "../components/Icons";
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
        key
          ? [p.name, p.latin, p.tagline, ...p.tech].join(" ").toLowerCase().includes(key)
          : true,
      )
      .sort((a, b) => a.order - b.order);
  }, [cat, q]);

  return (
    <>
      <div className="wrap">
        <div className="page-head">
          <Reveal>
            <p className="eyebrow">All Work · {projects.length}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="page-title">全部项目</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="page-lede">
              按用途分成四类。已发布的是有签名安装包或可直接打开的页面；开发中的有源码与构建产物；实验只到验证为止。
            </p>
          </Reveal>
        </div>
      </div>

      <div className="wrap">
        <div className="toolbar">
          <div className="chips">
            <button className="chip" data-on={cat === "all"} onClick={() => setCat("all")}>
              全部 <span className="count">{projects.length}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                className="chip"
                data-on={cat === c.id}
                onClick={() => setCat(c.id)}
              >
                {c.name}
                <span className="count">{projects.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>
          <label className="field">
            <IconSearch width={14} height={14} style={{ color: "var(--ink-3)" }} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="按名称或技术筛选"
              aria-label="按名称或技术筛选"
            />
          </label>
        </div>

        <div className="grid-list">
          {list.map((p, i) => (
            <motion.a
              key={p.slug}
              href={`/products/${p.slug}`}
              className="mini-card"
              style={{ ["--accent" as string]: p.accent }}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                go(`/products/${p.slug}`);
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: Math.min(i * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mini-head">
                {p.icon ? (
                  <img
                    className="mini-icon"
                    src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                    alt=""
                    width={38}
                    height={38}
                    loading="lazy"
                    aria-hidden="true"
                  />
                ) : null}
                <div>
                  <div className="mini-name">{p.name}</div>
                  <div className="mini-sub">
                    {p.latin} {p.version ? `· v${p.version}` : ""}
                  </div>
                </div>
              </div>
              <p className="mini-tag">{p.tagline}</p>
              <div className="mini-foot">
                <span>{statusLabel[p.status]}</span>
                <IconArrowUpRight width={13} height={13} />
              </div>
            </motion.a>
          ))}
        </div>

        {list.length === 0 && <div className="empty">没有匹配的项目，换个关键词试试。</div>}

        <div style={{ paddingBottom: 40 }}>
          <Link to="/updates" className="link-arrow">
            看版本记录 <IconArrowUpRight width={14} height={14} />
          </Link>
        </div>
      </div>
    </>
  );
}
