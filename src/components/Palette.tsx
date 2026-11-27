import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, statusLabel } from "../data/projects";
import { IconSearch, IconClose } from "./Icons";
import { useTransitionNavigate } from "../lib/navigate";

export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const go = useTransitionNavigate();

  const results = useMemo(() => {
    const key = q.trim().toLowerCase();
    if (!key) return projects.slice(0, 6);
    return projects
      .filter((p) =>
        [p.name, p.latin, p.tagline, p.platform, ...p.tech, ...p.features.map((f) => f.title)]
          .join(" ")
          .toLowerCase()
          .includes(key),
      )
      .slice(0, 8);
  }, [q]);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => setIdx(0), [q]);

  const openProject = (slug: string) => {
    onClose();
    setTimeout(() => go(`/products/${slug}`), 10);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const hit = results[idx];
      if (hit) openProject(hit.slug);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="搜索作品"
        >
          <motion.div
            className="palette"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="palette-input">
              <IconSearch width={15} height={15} style={{ color: "var(--ink-3)" }} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="搜索作品 技术 功能"
                aria-label="搜索作品 技术 功能"
                autoComplete="off"
                spellCheck={false}
              />
              <button onClick={onClose} aria-label="关闭搜索" style={{ color: "var(--ink-3)" }}>
                <IconClose width={15} height={15} />
              </button>
            </div>

            <div className="palette-list" role="listbox" aria-label="搜索结果">
              {results.length === 0 && (
                <div className="empty" style={{ padding: "32px 18px" }}>
                  没有匹配的作品
                </div>
              )}
              {results.map((p, i) => (
                <div
                  key={p.slug}
                  className="palette-item"
                  data-on={i === idx}
                  role="option"
                  aria-selected={i === idx}
                  onMouseEnter={() => setIdx(i)}
                  onClick={() => openProject(p.slug)}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 6,
                      background: p.status === "released" ? "var(--red)" : "var(--line-2)",
                      flex: "none",
                    }}
                  />
                  <span className="nm">{p.name}</span>
                  <span className="sub">{statusLabel[p.status]}</span>
                  <span className="tag">{p.tagline}</span>
                </div>
              ))}
            </div>

            <div className="palette-foot">
              <span>↑↓ 选择</span>
              <span>↵ 打开</span>
              <span>esc 关闭</span>
              <span style={{ marginLeft: "auto" }}>{results.length} 项</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
