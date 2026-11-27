import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { IconMark, IconMenu, IconClose, IconSearch } from "./Icons";
import { site } from "../data/site";

const links = [
  { to: "/products", label: "产品" },
  { to: "/updates", label: "动态" },
  { to: "/about", label: "关于" },
];

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="nav" data-solid={solid || open}>
      <div className="wrap nav-inner">
        <Link to="/" className="brand" aria-label={`${site.name} 首页`}>
          <IconMark className="brand-mark" />
          <span>{site.name}</span>
          <span className="brand-latin">{site.latin}</span>
        </Link>

        <nav className="nav-links" aria-label="主导航">
          {links.map((l) => (
            <Link key={l.to} to={l.to} data-active={pathname.startsWith(l.to)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <button className="search-btn" onClick={onSearch} aria-label="搜索产品">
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
          <motion.nav
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            aria-label="移动导航"
          >
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
