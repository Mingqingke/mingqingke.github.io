import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Brand } from "./Brand";
import { IconSearch, IconClose, IconMenu } from "./Icons";

const links = [
  { to: "/products", label: "作品" },
  { to: "/updates", label: "记录" },
  { to: "/about", label: "关于" },
];

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav" data-solid={solid || open}>
      <div className="shell nav-inner">
        <Brand />

        <nav className="nav-links" aria-label="主导航">
          {links.map((l) => (
            <Link key={l.to} to={l.to} data-active={pathname.startsWith(l.to)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <button className="search-btn" onClick={onSearch} aria-label="搜索作品">
            <IconSearch width={14} height={14} />
            <span>搜索</span>
            <kbd>/</kbd>
          </button>
          <button
            className="nav-burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              top: 64,
              left: 0,
              right: 0,
              background: "var(--paper)",
              borderBottom: "1px solid var(--line)",
              padding: "10px var(--pad) 22px",
            }}
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                style={{
                  display: "block",
                  padding: "12px 0",
                  borderBottom: "1px solid var(--line)",
                  fontFamily: "var(--serif)",
                  fontSize: 20,
                }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="mailto:1908976218@qq.com"
              style={{
                display: "block",
                padding: "12px 0",
                fontFamily: "var(--serif)",
                fontSize: 20,
                color: "var(--red)",
              }}
            >
              联系
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
