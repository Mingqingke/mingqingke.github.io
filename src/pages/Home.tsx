import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { site, manifesto } from "../data/site";
import { projects, counts, statusLabel, categories } from "../data/projects";
import { useTransitionNavigate } from "../lib/navigate";
import { IconGithub, IconMail, IconWeChat, IconQQ, IconDouyin } from "../components/Icons";

const P = (slug: string) => projects.find((p) => p.slug === slug)!;

/** 舞台里轮换的四件作品 */
const scenes = [
  {
    slug: "friendsim",
    kind: "phones" as const,
    images: ["/media/shots/friendsim-hear.webp", "/media/shots/friendsim-hello.webp"],
  },
  {
    slug: "mingqingke",
    kind: "phone" as const,
    images: ["/media/shots/mingqingke-chat.webp"],
  },
  {
    slug: "event-horizon",
    kind: "wide" as const,
    images: ["/media/shots/blackhole.webp"],
  },
  {
    slug: "qiansixi",
    kind: "pair" as const,
    images: ["/media/shots/qiansixi-10s.webp", "/media/shots/qiansixi-210s.webp"],
  },
];

/** 每件作品只做一次的遮罩揭示：图片自己长出来 跟着滚动轻微缩放 */
function Work({
  slug,
  layout,
  media,
  children,
}: {
  slug: string;
  layout: "text-left" | "text-right" | "full" | "pair";
  media: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.42"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0% 0% 96% 0%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);

  return (
    <article className={`n-work n-work--${layout}`} ref={ref}>
      <motion.div
        className="n-work-media"
        style={reduce ? undefined : { clipPath: clip }}
      >
        <motion.div style={reduce ? undefined : { scale }}>{media}</motion.div>
      </motion.div>
      <div className="n-work-copy">{children}</div>
    </article>
  );
}

export function Home() {
  const go = useTransitionNavigate();
  const reduce = useReducedMotion();
  const c = site.contacts;
  const [i, setI] = useState(0);
  const active = P(scenes[i].slug);

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: stageRef, offset: ["start start", "end end"] });
  const winScale = useTransform(sp, [0, 1], [1, 1.05]);
  const railFade = useTransform(sp, [0.45, 0.85], [1, 0.15]);

  useMotionValueEvent(sp, "change", (v) => {
    if (reduce) return;
    const idx = Math.min(scenes.length - 1, Math.max(0, Math.floor(v * scenes.length + 0.0001)));
    setI(idx);
  });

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
      <section className="n-hero">
        <div className="shell">
          <div className="n-hero-top">
            <span>独立软件工作室</span>
            <span>ANDROID × WEB</span>
          </div>

          <h1 className="n-title">
            把复杂收进去
            <span>把简单留给你</span>
          </h1>

          <div className="n-sub">
            <span>{site.heroNote}</span>
            <Link to="/products">全部作品</Link>
            <Link to="/about">工作室</Link>
          </div>
        </div>

        {/* 舞台：滚动换场景 */}
        <div className="n-stage" ref={stageRef} style={{ height: `${scenes.length * 88}vh` }}>
          <div className="n-stage-sticky">
            <div className="shell">
              <motion.div className="win" style={{ scale: reduce ? 1 : winScale }}>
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
                  <motion.aside className="win-rail" style={{ opacity: reduce ? 1 : railFade }}>
                    {scenes.map((sc, idx) => {
                      const p = P(sc.slug);
                      return (
                        <button
                          key={sc.slug}
                          className="rail-item"
                          data-on={idx === i}
                          onClick={() => setI(idx)}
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
                          <span>{p.name}</span>
                        </button>
                      );
                    })}
                  </motion.aside>

                  <div className="win-screen">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={active.slug}
                        initial={{ opacity: 0, filter: "blur(14px)", scale: 1.01 }}
                        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                        exit={{ opacity: 0, filter: "blur(14px)", scale: 0.995 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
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

                  <motion.aside className="win-side" style={{ opacity: reduce ? 1 : railFade }}>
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
                    <a className="side-open" href={`/products/${active.slug}`} onClick={open(active.slug)}>
                      打开作品
                    </a>
                  </motion.aside>
                </div>
              </motion.div>

              <div className="n-caption">
                <div>
                  <h2>{active.tagline}</h2>
                  <p>{active.intro[0].slice(0, 62)}…</p>
                  <div className="n-dots">
                    {scenes.map((s, idx) => (
                      <i key={s.slug} data-on={idx === i} />
                    ))}
                  </div>
                </div>
                <a className="go" href={`/products/${active.slug}`} onClick={open(active.slug)}>
                  进入这件作品
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 作品：四件各有自己的构图 */}
      <section className="shell n-works">
        <div className="n-sec-head">
          <h2>作品</h2>
          <span>四件主视觉 十三件在档案里</span>
        </div>

        <Work
          slug="friendsim"
          layout="text-left"
          media={
            <div className="phones-row">
              <div className="ph">
                <img src="/media/shots/friendsim-hear.webp" alt="FriendSim 引导页" loading="lazy" />
              </div>
              <div className="ph">
                <img src="/media/shots/friendsim-hello.webp" alt="FriendSim 对话界面" loading="lazy" />
              </div>
            </div>
          }
        >
          <h3 className="n-work-name">{P("friendsim").name}</h3>
          <p className="n-work-line">{P("friendsim").tagline}</p>
          <div className="n-work-meta" data-s={P("friendsim").status}>
            <i />
            {statusLabel[P("friendsim").status]} · v{P("friendsim").version}
          </div>
          <a className="n-work-link" href="/products/friendsim" onClick={open("friendsim")}>
            打开作品
          </a>
        </Work>

        <Work
          slug="event-horizon"
          layout="full"
          media={
            <img
              src="/media/shots/blackhole.webp"
              alt="事件视界 的参考渲染画面"
              loading="lazy"
              style={{ aspectRatio: "21 / 9", objectFit: "cover" }}
            />
          }
        >
          <div>
            <h3 className="n-work-name">{P("event-horizon").name}</h3>
            <p className="n-work-line">{P("event-horizon").tagline}</p>
          </div>
          <a className="n-work-link" href="/products/event-horizon" onClick={open("event-horizon")}>
            进入这件作品
          </a>
        </Work>

        <Work
          slug="mingqingke"
          layout="text-right"
          media={
            <div className="phone-solo">
              <div className="ph">
                <img src="/media/shots/mingqingke-chat.webp" alt="明青柯网页版对话界面" loading="lazy" />
              </div>
            </div>
          }
        >
          <h3 className="n-work-name">{P("mingqingke").name}</h3>
          <p className="n-work-line">{P("mingqingke").tagline}</p>
          <div className="n-work-meta" data-s={P("mingqingke").status}>
            <i />
            {statusLabel[P("mingqingke").status]}
          </div>
          <a className="n-work-link" href="/products/mingqingke" onClick={open("mingqingke")}>
            打开作品
          </a>
        </Work>

        <Work
          slug="qiansixi"
          layout="pair"
          media={
            <>
              <img src="/media/shots/qiansixi-10s.webp" alt="牵丝戏 第 10 秒" loading="lazy" />
              <img src="/media/shots/qiansixi-210s.webp" alt="牵丝戏 第 210 秒" loading="lazy" />
            </>
          }
        >
          <div>
            <h3 className="n-work-name">{P("qiansixi").name}</h3>
            <p className="n-work-line">{P("qiansixi").tagline}</p>
          </div>
          <a className="n-work-link" href="/products/qiansixi" onClick={open("qiansixi")}>
            打开作品
          </a>
        </Work>
      </section>

      {/* 档案：其余作品 */}
      <section className="shell n-archive">
        <div className="n-sec-head">
          <h2>档案</h2>
          <Link to="/products">全部 {counts.total} 件</Link>
        </div>

        <div>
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

      {/* 收束 */}
      <section className="shell n-end">
        <h2>
          软件可以安静一点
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
    </>
  );
}
