import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { site, manifesto, philosophy } from "../data/site";
import { projects, counts, updates, statusLabel, categories } from "../data/projects";
import { Lines } from "../components/Reveal";
import { useTransitionNavigate } from "../lib/navigate";
import { IconArrow, IconArrowUpRight, IconGithub, IconWeChat, IconQQ, IconDouyin, IconMail } from "../components/Icons";

const P = (slug: string) => projects.find((p) => p.slug === slug)!;
const isLatin = (name: string) => /^[\x00-\x7F]/.test(name);

/* ---------- 宣言：逐词点亮 ---------- */
function Word({ children, range, progress }: { children: string; range: [number, number]; progress: any }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span className="w" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

export function Home() {
  const go = useTransitionNavigate();
  const reduce = useReducedMotion();
  const c = site.contacts;

  /* 首屏 */
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const ghostX = useTransform(hp, [0, 1], [0, 58]);
  const ghostY = useTransform(hp, [0, 1], [0, 34]);
  const stageA = useTransform(hp, [0, 1], [0, -70]);
  const stageB = useTransform(hp, [0, 1], [0, -150]);
  const stageC = useTransform(hp, [0, 1], [0, -40]);
  const heroFade = useTransform(hp, [0, 0.9], [1, 0]);

  /* 横向轨：按实际宽度算位移 */
  const railRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress: rp } = useScroll({ target: railRef, offset: ["start start", "end end"] });
  const railX = useTransform(rp, [0, 1], [0, -distance]);
  const railXSpring = useSpring(railX, { stiffness: 260, damping: 40, mass: 0.4 });
  const barScale = useTransform(rp, [0, 1], [0, 1]);

  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 40));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  /* 剧场 */
  const thRef = useRef<HTMLElement>(null);
  const { scrollYProgress: tp } = useScroll({ target: thRef, offset: ["start end", "end end"] });
  const thScale = useTransform(tp, [0, 0.75], [0.62, 1]);
  const thY = useTransform(tp, [0, 1], [40, 0]);

  /* 宣言 */
  const mfRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: mp } = useScroll({ target: mfRef, offset: ["start 0.85", "end 0.45"] });

  const words = useMemo(() => {
    const all: string[] = [];
    manifesto.forEach((line) => line.split(" ").forEach((w) => all.push(w)));
    return all;
  }, []);

  /* 跑马灯 */
  const ticker = updates.slice(0, 8).map((u) => `${u.project} v${u.version} — ${u.date}`);

  const railItems = ["friendsim", "mingqingke", "event-horizon", "qiansixi", "scope", "vela"].map(P);
  const rest = projects
    .filter((p) => !railItems.some((r) => r.slug === p.slug))
    .sort((a, b) => a.order - b.order);

  const open = (slug: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(`/products/${slug}`);
  };

  return (
    <>
      {/* ---------------- 首屏 ---------------- */}
      <section className="h2hero" ref={heroRef}>
        <div className="shell">
          <div className="h2hero-top">
            <span>Independent product studio</span>
            <span>Android × Web · est {site.since}</span>
          </div>

          <motion.div className="h2hero-type" style={{ opacity: heroFade }}>
            <motion.span className="h2hero-ghost" aria-hidden="true" style={{ x: ghostX, y: ghostY }}>
              <span>{site.heroLines[0]}</span>
              <span>{site.heroLines[1]}</span>
            </motion.span>
            <h1 className="mega">
              <Lines lines={site.heroLines} delay={0.06} />
            </h1>
          </motion.div>

          <div className="h2hero-sub">
            <p className="h2hero-note">{site.heroNote}</p>
            <div className="h2hero-meta">
              <div>
                <b>{counts.total}</b>
                <span>件作品</span>
              </div>
              <div>
                <b>{counts.released}</b>
                <span>已发布</span>
              </div>
              <div>
                <b>{counts.developing}</b>
                <span>在做</span>
              </div>
              <div>
                <b>{counts.experimental}</b>
                <span>验证中</span>
              </div>
            </div>
          </div>

          <div className="h2hero-cta">
            <Link className="tlink" to="/products" data-cursor="全部">
              看全部作品 <IconArrow width={13} height={13} />
            </Link>
            <Link className="tlink tlink--red" to="/about" data-cursor="关于">
              工作室
            </Link>
          </div>

          <div className="h2hero-stage">
            <motion.div className="stage-item stage-a" style={{ y: reduce ? 0 : stageA }}>
              <img className="stage-shot" src="/media/shots/friendsim-hello.webp" alt="FriendSim 对话界面" width="560" height="896" />
              <div className="stage-cap">
                <span>
                  <b>FriendSim</b> 对话
                </span>
                <span>01</span>
              </div>
            </motion.div>

            <motion.div className="stage-item stage-b" style={{ y: reduce ? 0 : stageB }}>
              <img className="stage-shot" src="/media/shots/mingqingke-chat.webp" alt="明青柯网页版对话界面" width="720" height="1558" />
              <div className="stage-cap">
                <span>
                  <b>明青柯</b> 网页
                </span>
                <span>02</span>
              </div>
            </motion.div>

            <motion.div className="stage-item stage-c" style={{ y: reduce ? 0 : stageC }}>
              <img className="stage-shot" src="/media/shots/blackhole.webp" alt="事件视界 参考渲染" width="1200" height="750" />
              <div className="stage-cap">
                <span>
                  <b>事件视界</b> 史瓦西黑洞
                </span>
                <span>03</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- 横向作品轨 ---------------- */}
      <section
        className="rail"
        ref={railRef}
        style={{ height: `${railItems.length * 78}vh` }}
        aria-label="精选作品"
      >
        <div className="rail-sticky">
          <div className="rail-head">
            <h2>精选</h2>
            <span className="micro">Selected — 06 / 17 · 横向滚动</span>
          </div>

          <motion.div className="rail-track" ref={trackRef} style={{ x: reduce ? 0 : railXSpring }}>
            {railItems.map((p, i) => {
              const shot = p.shots?.[0];
              const tall = shot && !shot.wide;
              return (
                <a
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="panel"
                  onClick={open(p.slug)}
                  data-cursor="打开"
                >
                  <div className="panel-top">
                    <span>{String(i + 1).padStart(2, "0")} — {categories.find((x) => x.id === p.category)?.name}</span>
                    <span style={{ color: p.status === "released" ? "var(--red)" : undefined }}>
                      {statusLabel[p.status]}
                    </span>
                  </div>
                  <div style={{ position: "relative" }}>
                    <span className="panel-index" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={`panel-name${isLatin(p.name) ? "" : " serif"}`}>
                      {p.name}
                    </h3>
                    <p className="panel-tag">{p.tagline}</p>
                  </div>

                  {shot ? (
                    <div className={`panel-media ${tall ? "panel-media--tall" : "panel-media--wide"}`}>
                      <img src={shot.src} alt={shot.alt} loading={i < 2 ? "eager" : "lazy"} />
                    </div>
                  ) : (
                    <div className="panel-media panel-media--plate" style={{ background: "var(--mist)" }}>
                      <div
                        style={{
                          padding: "26px 22px",
                          minHeight: "clamp(220px,24vw,320px)",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>
                          {p.facts[0]?.value ?? p.platform}
                        </span>
                        {p.icon ? (
                          <img
                            src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                            alt=""
                            aria-hidden="true"
                            style={{ width: 64, height: 64, borderRadius: "24%", alignSelf: "flex-end" }}
                          />
                        ) : null}
                      </div>
                    </div>
                  )}
                </a>
              );
            })}
          </motion.div>

          <div className="rail-foot">
            <span className="rail-hint">Scroll</span>
            <span className="rail-bar">
              <motion.i style={{ scaleX: reduce ? 1 : barScale }} />
            </span>
            <span className="rail-hint">{railItems.length} / {counts.total}</span>
          </div>
        </div>
      </section>

      {/* ---------------- 剧场 ---------------- */}
      <section className="theatre" ref={thRef} style={{ height: "230vh" }} aria-label="事件视界">
        <div className="theatre-sticky">
          <motion.div className="theatre-frame" style={{ scale: reduce ? 1 : thScale, y: reduce ? 0 : thY }}>
            <img src="/media/shots/blackhole.webp" alt="事件视界 的参考渲染画面" loading="lazy" />
          </motion.div>
          <div className="theatre-copy">
            <span className="micro">Theatre — 03</span>
            <h2>每一帧都在算光线</h2>
            <p>
              不是贴图 每个像素沿零测地线积分 引力透镜 光子环 多普勒集束 都在着色器里发生
            </p>
            <Link className="tlink" to="/products/event-horizon" data-cursor="进入" style={{ color: "var(--ivory)", marginTop: 14 }}>
              进入这件作品 <IconArrow width={13} height={13} />
            </Link>
          </div>
          <div className="theatre-meta">
            <div>Event horizon</div>
            <div>WebGL · 2026</div>
            <div>可在站内运行</div>
          </div>
        </div>
      </section>

      {/* ---------------- 宣言 ---------------- */}
      <section className="manifesto" ref={mfRef}>
        <div className="shell">
          <div className="manifesto-head" style={{ marginBottom: 30 }}>
            <span className="micro">Method — 04</span>
          </div>
          <p>
            {words.map((w, i) => {
              const start = i / words.length;
              const end = (i + 1) / words.length;
              return (
                <Word key={`${w}-${i}`} range={[start, Math.min(1, end + 0.08)]} progress={mp}>
                  {w}
                </Word>
              );
            })}
          </p>

          <div className="manifesto-foot">
            {philosophy.map((p) => (
              <div key={p.title} style={{ maxWidth: "30ch" }}>
                <div className="micro" style={{ marginBottom: 6 }}>
                  {p.title}
                </div>
                <div className="small">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 索引 ---------------- */}
      <section className="sec" id="index" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="sec-head">
            <h2 className="h2">索引</h2>
            <div className="aside">
              <span className="micro">Index — {counts.total}</span>
              <p>其余 {rest.length} 件 按发布时间排</p>
            </div>
          </div>

          <div className="index" style={{ marginTop: 0 }}>
            {rest.map((p, i) => (
              <a key={p.slug} href={`/products/${p.slug}`} className="index-row" onClick={open(p.slug)} data-cursor="打开">
                <span className="idx-num">{String(i + 7).padStart(2, "0")}</span>
                <span className="idx-name">
                  {p.icon ? (
                    <img
                      src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                    />
                  ) : null}
                  {p.name}
                  <span className="idx-tag">{p.tagline}</span>
                </span>
                <span className="idx-cat">{categories.find((x) => x.id === p.category)?.name}</span>
                <span className="idx-ver">{p.version ? `v${p.version}` : "—"}</span>
                <span className="idx-st" data-s={p.status}>
                  {statusLabel[p.status]}
                </span>
                <IconArrowUpRight className="idx-go" width={14} height={14} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 记录 ---------------- */}
      <section className="sec" id="records">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h2">记录</h2>
            <div className="aside">
              <span className="micro">Records — from changelog</span>
              <p>日期就是文件日期 版本就是构建产物里的版本</p>
            </div>
          </div>

          <div className="ticker" aria-hidden="true">
            <div className="ticker-inner" style={{ animation: "ticker 34s linear infinite" }}>
              {[...ticker, ...ticker].map((t, i) => (
                <span key={i}>
                  <b>●</b> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="records" style={{ paddingTop: 26 }}>
            <div className="rec-aside">
              <div className="sticky">
                <span className="micro">Latest</span>
                <p>只记录发生过的事 没有计划中的功能 也没有估算中的进度</p>
                <Link to="/updates" className="tlink" style={{ marginTop: 14 }}>
                  全部记录 <IconArrow width={13} height={13} />
                </Link>
              </div>
            </div>
            <div className="rec-list">
              {updates.slice(0, 6).map((u, i) => (
                <RevealRec key={`${u.slug}-${u.version}-${i}`} delay={i * 0.03}>
                  <Link to={`/products/${u.slug}`} className="rec">
                    <span className="rec-date">{u.date}</span>
                    <div>
                      <div className="rec-title">
                        {u.project}
                        <span>v{u.version}</span>
                      </div>
                      <ul className="rec-notes">
                        {u.notes.slice(0, 2).map((n, j) => (
                          <li key={j}>{n}</li>
                        ))}
                      </ul>
                    </div>
                    <span className="rec-art">{u.artifact ?? ""}</span>
                  </Link>
                </RevealRec>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 工作室 ---------------- */}
      <section className="sec" id="studio">
        <div className="shell">
          <div className="sec-head">
            <h2 className="h2">工作室</h2>
            <div className="aside">
              <span className="micro">Studio — one person</span>
            </div>
          </div>

          <div className="studio" style={{ paddingTop: 26 }}>
            <div className="studio-lead">
              十七件东西
              <br />
              一个人做完
            </div>
            <div className="studio-note">
              <p>
                软件可以安静一点 不必每个界面都在喊 我做的是系统不给的小功能 和一些需要耐心的界面
              </p>
              <div style={{ display: "grid", gap: 8 }}>
                <a className="contact-row" href={c.github} target="_blank" rel="noreferrer noopener">
                  <IconGithub width={13} height={13} />
                  <b>Mingqingke</b>
                </a>
                <span className="contact-row">
                  <IconWeChat width={13} height={13} />
                  <b>{c.wechat}</b>
                </span>
                <span className="contact-row">
                  <IconQQ width={13} height={13} />
                  <b>{c.qq}</b>
                </span>
                <span className="contact-row">
                  <IconDouyin width={13} height={13} />
                  <b>{c.douyin}</b>
                </span>
                <a className="contact-row" href={`mailto:${c.mail}`}>
                  <IconMail width={13} height={13} />
                  <b>{c.mail}</b>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* 轻量的进场包装，避免每次都用 whileInView 的默认参数 */
import { Reveal as R } from "../components/Reveal";
function RevealRec({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <R delay={delay} y={10}>
      {children}
    </R>
  );
}
