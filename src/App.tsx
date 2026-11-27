import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Palette } from "./components/Palette";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Project } from "./pages/Project";
import { Updates } from "./pages/Updates";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { IconMark } from "./components/Icons";
import { site } from "./data/site";
import { canonicalUrl, seoFor } from "./lib/seo";

function useSeo(pathname: string) {
  useEffect(() => {
    const seo = seoFor(pathname);
    document.title = seo.title;
    const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
      let el = document.head.querySelector(selector) as HTMLElement | null;
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", seo.description, () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    });
    set('link[rel="canonical"]', "href", canonicalUrl(seo.path), () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    });
  }, [pathname]);
}

function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setTimeout(onDone, reduce ? 260 : 1750);
    const skip = () => onDone();
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchstart", skip, { passive: true, once: true });
    window.addEventListener("keydown", skip, { once: true });
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = "";
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={onDone}
      aria-hidden="true"
    >
      <div className="intro-inner">
        <motion.div
          initial={{ scale: 0.82, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <IconMark width={40} height={40} style={{ color: "var(--red)" }} />
        </motion.div>
        <motion.div
          className="intro-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "center" }}
        />
        <motion.div
          className="intro-word"
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.24em" }}
          transition={{ duration: 1, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          {site.name}
        </motion.div>
        <motion.div
          className="intro-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {site.latin} · Independent Product Studio
        </motion.div>
      </div>
      <span className="intro-hint">点击任意处进入</span>
    </motion.div>
  );
}

export function App() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [intro, setIntro] = useState(false);
  useSeo(location.pathname);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("qi:intro")) {
        sessionStorage.setItem("qi:intro", "1");
        setIntro(true);
      }
    } catch {
      /* 隐私模式下没有 sessionStorage，直接跳过开场 */
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="app">
      <Nav onSearch={() => setSearchOpen(true)} />

      <main key={location.pathname} className="route">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<Project />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      <Palette open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>{intro && <Intro key="intro" onDone={() => setIntro(false)} />}</AnimatePresence>
    </div>
  );
}
