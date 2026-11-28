import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Palette } from "./components/Palette";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Project } from "./pages/Project";
import { Updates } from "./pages/Updates";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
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

export function App() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [intro, setIntro] = useState(false);
  useSeo(location.pathname);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("offset:intro")) {
        sessionStorage.setItem("offset:intro", "1");
        setIntro(true);
      }
    } catch {
      /* 没有 sessionStorage 就直接进 */
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [intro]);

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
      <Cursor />

      <AnimatePresence>
        {intro && <Preloader key="pre" onDone={() => setIntro(false)} />}
      </AnimatePresence>
    </div>
  );
}
