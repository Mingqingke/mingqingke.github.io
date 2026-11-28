import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { site, philosophy } from "../data/site";
import { projects, counts, statusLabel, categories } from "../data/projects";
import { Lines } from "../components/Reveal";
import { useTransitionNavigate } from "../lib/navigate";
import { IconGithub, IconMail, IconWeChat, IconQQ, IconDouyin } from "../components/Icons";

const P = (slug: string) => projects.find((p) => p.slug === slug)!;

/** 四个有真实界面的作品，做成可切换的窗口 */
const scenes = [
  {
    slug: "friendsim",
    tab: "FriendSim",
    kind: "phones" as const,
    images: ["/media/shots/friendsim-hear.webp", "/media/shots/friendsim-hello.webp"],
  },
  {
    slug: "mingqingke",
    tab: "明青柯",
    kind: "phone" as const,
    images: ["/media/shots/mingqingke-chat.webp"],
  },
  {
    slug: "event-horizon",
    tab: "事件视界",
    kind: "wide" as const,
    images: ["/media/shots/blackhole.webp"],
  },
  {
    slug: "qiansixi",
    tab: "牵丝戏",
    kind: "pair" as const,
    images: ["/media/shots/qiansixi-10s.webp", "/media/shots/qiansixi-210s.webp"],
  },
];

export function Home() {
  const go = useTransitionNavigate();
  const reduce = useReducedMotion();
  const c = site.contacts;
  const [i, setI] = useState(0);
  const active = P(scenes[i].slug);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const winScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const winY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const rest = projects
    .filter((p) => !scenes.some((s) => s.slug === p.slug))
    .sort((a, b) => a.order - b.order);

  const open = (slug: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(`/products/${slug}`);
  };

  return (
    <>
      <section className="hero3" ref={heroRef}>
        <div className="shell hero3-inner">
          <h1 className="hero3-title">
            <Lines lines={["把复杂收进去", "把简单留给你"]} delay={0.05} />
          </h1>

          <p className="hero3-line">十七件 Android 与 Web 软件 一个人做完</p>
          <div className="hero3-links">
            <Link to="/products">全部作品</Link>
            <Link to="/about">工作室</Link>
          </div>

          <div className="stage">
            <div className="stage-ribbon" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>

            <motion.div
              className="win"
              style={{ scale: reduce ? 1 : winScale, y: reduce ? 0 : winY }}
            >
              <div className="win-bar">
                <span className="win-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="win-name">{active.name}</span>
                <span className="win-meta">
                  {active.version ? `v${active.version}` : ""} {active.platform}
                </span>
              </div>

              <div className="win-body">
                <aside className="win-rail" aria-label="切换作品">
                  {scenes.map((sc, idx) => {
                    const p = P(sc.slug);
                    return (
                      <button
                        key={sc.slug}
                        className="rail-item"
                        data-on={idx === i}
                        onClick={() => setI(idx)}
                        onMouseEnter={() => setI(idx)}
                      >
                        {p.icon ? (
                          <img
                            src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                            alt=""
                            aria-hidden="true"
                          />
                        ) : (
                          <span className="rail-dot" />
                        )}
                        <span>{sc.tab}</span>
                      </button>
                    );
                  })}
                </aside>

                <div className="win-screen">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.slug}
                      initial={{ opacity: 0, filter: "blur(12px)", scale: 1.012 }}
                      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                      exit={{ opacity: 0, filter: "blur(12px)", scale: 0.994 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {scenes[i].kind === "wide" ? (
                        <div className="scene scene--wide">
                          <img src={scenes[i].images[0]} alt={`${active.name} 界面`} />
                        </div>
                      ) : scenes[i].kind === "pair" ? (
                        <div className="scene scene--pair">
                          {scenes[i].images.map((src) => (
                            <img key={src} src={src} alt={`${active.name} 画面`} />
                          ))}
                        </div>
                      ) : (
                        <div className={`scene scene--phones scene--phones-${scenes[i].images.length}`}>
                          {scenes[i].images.map((src) => (
                            <div className="scene-phone" key={src}>
                              <img src={src} alt={`${active.name} 界面`} />
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <aside className="win-side">
                  <div className="side-row">
                    <span>版本</span>
                    <b>{active.version ?? "—"}</b>
                  </div>
                  <div className="side-row">
                    <span>分类</span>
                    <b>{categories.find((x) => x.id === active.category)?.name}</b>
                  </div>
                  <div className="side-row">
                    <span>状态</span>
                    <b style={{ color: active.status === "released" ? "var(--blue)" : undefined }}>
                      {statusLabel[active.status]}
                    </b>
                  </div>
                  <div className="side-row">
                    <span>平台</span>
                    <b>{active.platform}</b>
                  </div>
                  <a
                    className="side-open"
                    href={`/products/${active.slug}`}
                    onClick={open(active.slug)}
                  >
                    打开作品
                  </a>
                </aside>
              </div>
            </motion.div>

            <div className="tabs tabs--mobile" role="tablist" aria-label="切换作品">
              {scenes.map((sc, idx) => (
                <button
                  key={sc.slug}
                  className="tab"
                  data-on={idx === i}
                  role="tab"
                  aria-selected={idx === i}
                  onClick={() => setI(idx)}
                >
                  {idx === i && (
                    <motion.span
                      layoutId="tab-pill-m"
                      className="tab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {sc.tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 作品索引：其余十三件 */}
      <section className="shell works2">
        <div className="works2-head">
          <h2>作品</h2>
          <Link to="/products">全部 {counts.total} 件</Link>
        </div>

        <div className="rows">
          {rest.map((p) => (
            <a key={p.slug} href={`/products/${p.slug}`} className="row3" onClick={open(p.slug)}>
              <span className="row3-name">
                {p.icon ? (
                  <img
                    src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                  />
                ) : null}
                {p.name}
              </span>
              <span className="row3-line">{p.tagline}</span>
              <span className="row3-meta" data-s={p.status}>
                <i />
                {p.version ? `v${p.version}` : categories.find((x) => x.id === p.category)?.name}
                {" · "}
                {statusLabel[p.status]}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 一句陈述 */}
      <section className="shell say">
        <p>
          软件可以安静一点
          <span> 不必每个界面都在喊</span>
        </p>
        <div className="say-note">
          做的是系统不给的小功能 和一些需要耐心的界面 十七件里七件有签名安装包 其余都停在能跑的状态
        </div>
      </section>

      {/* 工作室 */}
      <section className="shell studio3">
        <h2>
          一个人写 一个人维护
          <br />
          十七件东西都在真机上跑过
        </h2>
        <div className="contacts">
          <a className="contact-row" href={c.github} target="_blank" rel="noreferrer noopener">
            <IconGithub width={14} height={14} />
            <b>Mingqingke</b>
          </a>
          <span className="contact-row">
            <IconWeChat width={14} height={14} />
            <b>{c.wechat}</b>
          </span>
          <span className="contact-row">
            <IconQQ width={14} height={14} />
            <b>{c.qq}</b>
          </span>
          <span className="contact-row">
            <IconDouyin width={14} height={14} />
            <b>{c.douyin}</b>
          </span>
          <a className="contact-row" href={`mailto:${c.mail}`}>
            <IconMail width={14} height={14} />
            <b>{c.mail}</b>
          </a>
        </div>
      </section>

      {/* 三条判断：只保留一句一句的短句 不做编号 */}
      <section className="shell" style={{ paddingBottom: 40 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 24,
            borderTop: "1px solid var(--line)",
            paddingTop: 24,
          }}
        >
          {philosophy.map((p) => (
            <div key={p.title}>
              <div style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 6 }}>{p.title}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.7, color: "var(--ink-2)" }}>{p.body}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
