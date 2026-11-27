import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { site, philosophy } from "../data/site";
import { projects, counts, updates, categories, statusLabel } from "../data/projects";
import { Reveal, Mask, Lines } from "../components/Reveal";
import { useTransitionNavigate } from "../lib/navigate";
import { IconArrow, IconArrowUpRight, IconGithub, IconWeChat, IconQQ, IconDouyin, IconMail } from "../components/Icons";

const P = (slug: string) => projects.find((p) => p.slug === slug)!;

const isLatinName = (name: string) => /^[\x00-\x7F]/.test(name);

function WorkHead({ p, n }: { p: ReturnType<typeof P>; n: string }) {
  return (
    <div className="work-head">
      <span className="micro">
        {n} — {p.category === "system" ? "SYSTEM" : p.category === "ai" ? "AI" : p.category === "interaction" ? "INTERACTION" : "WEB"}
      </span>
      <span className="work-status" data-s={p.status}>
        {statusLabel[p.status]}
      </span>
    </div>
  );
}

export function Home() {
  const go = useTransitionNavigate();
  const reduce = useReducedMotion();
  const c = site.contacts;
  const mosaic = ["friendsim", "mingqingke", "event-horizon", "scope", "qiansixi", "vela", "aven"].map(P);
  const rest = projects
    .filter((p) => !mosaic.some((m) => m.slug === p.slug))
    .sort((a, b) => a.order - b.order);

  const open = (slug: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(`/products/${slug}`);
  };

  return (
    <>
      {/* ---------- 首屏 ---------- */}
      <section className="hero">
        <div className="shell">
          <div className="hero-top">
            <span className="micro">Independent product studio</span>
            <span className="micro">Android × Web · est {site.since}</span>
          </div>

          <div className="hero-main">
            <h1 className="display hero-title">
              <Lines lines={site.heroLines} delay={0.12} />
            </h1>
            <div className="hero-aside">
              <p>{site.heroNote}</p>
              <div className="links">
                <Link className="tlink" to="/products">
                  看全部作品 <IconArrow width={13} height={13} />
                </Link>
                <Link className="tlink tlink--red" to="/about">
                  工作室
                </Link>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hv-phones">
              <div className="hv-phones-inner">
                <motion.figure
                  className="phone phone--a"
                  initial={{ opacity: 0, y: 26, rotate: -5 }}
                  animate={{ opacity: 1, y: 0, rotate: -2.4 }}
                  transition={{ duration: 1.1, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src="/media/shots/friendsim-hello.webp" alt="FriendSim 首次对话界面" width="560" height="896" />
                </motion.figure>
                <motion.figure
                  className="phone phone--b"
                  initial={{ opacity: 0, y: 34, rotate: 5 }}
                  animate={{ opacity: 1, y: 0, rotate: 1.8 }}
                  transition={{ duration: 1.1, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src="/media/shots/mingqingke-chat.webp" alt="明青柯网页版对话界面" width="720" height="1558" />
                </motion.figure>
              </div>
              <div className="cap">
                <span>
                  <b>FriendSim</b> 与 <b>明青柯</b> 的真实对话界面
                </span>
                <span>2026</span>
              </div>
            </div>

            <div className="hv-wide">
              <Mask delay={0.3}>
                <img
                  className="shot-wide"
                  src="/media/shots/blackhole.webp"
                  alt="事件视界 的参考渲染画面"
                  width="1200"
                  height="750"
                />
              </Mask>
              <div className="cap">
                <span>
                  <b>事件视界</b> 逐像素积分的史瓦西黑洞
                </span>
                <span>WebGL</span>
              </div>
            </div>
          </div>

          <div className="stats">
            <div className="stat">
              <b>{counts.total}</b>
              <span>件作品</span>
            </div>
            <div className="stat">
              <b>{counts.released}</b>
              <span>已发布</span>
            </div>
            <div className="stat">
              <b>{categories.length}</b>
              <span>个方向</span>
            </div>
            <div className="stat">
              <b>1</b>
              <span>名作者</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 作品 ---------- */}
      <section className="sec" id="works">
        <div className="shell">
          <div className="sec-head">
            <Reveal>
              <h2 className="h2">作品</h2>
            </Reveal>
            <Reveal className="aside" delay={0.08}>
              <span className="micro">Selected work — {counts.total}</span>
              <p>
                系统与工具 AI 与对话 交互与影像 网页与实验
                <br />
                每一件都能装 或者能直接打开
              </p>
            </Reveal>
          </div>

          <div className="works">
            {/* 01 FriendSim：三张界面叠在一张台上 */}
            <a href="/products/friendsim" className="work w-7" onClick={open("friendsim")}>
              <WorkHead p={P("friendsim")} n="01" />
              <h3 className={`work-name ${isLatinName(P("friendsim").name) ? "lat" : ""}`}>
                {P("friendsim").name}
              </h3>
              <p className="work-tag">{P("friendsim").tagline}</p>
              <Mask delay={0.04}>
                <div className="plate plate--fan">
                  <figure className="phone">
                    <img src="/media/shots/friendsim-hear.webp" alt="FriendSim 引导页" loading="lazy" />
                  </figure>
                  <figure className="phone">
                    <img src="/media/shots/friendsim-hello.webp" alt="FriendSim 对话界面" loading="lazy" />
                  </figure>
                </div>
              </Mask>
            </a>

            {/* 02 明青柯：单张竖屏 */}
            <a href="/products/mingqingke" className="work w-5" onClick={open("mingqingke")}>
              <WorkHead p={P("mingqingke")} n="02" />
              <h3 className="work-name">{P("mingqingke").name}</h3>
              <p className="work-tag">{P("mingqingke").tagline}</p>
              <Mask delay={0.08}>
                <div className="plate plate--tall">
                  <img
                    src="/media/shots/mingqingke-chat.webp"
                    alt="明青柯网页版对话界面"
                    loading="lazy"
                  />
                </div>
              </Mask>
            </a>

            {/* 03 事件视界：真实渲染的深色画面 */}
            <a href="/products/event-horizon" className="work w-7" onClick={open("event-horizon")}>
              <WorkHead p={P("event-horizon")} n="03" />
              <h3 className="work-name">{P("event-horizon").name}</h3>
              <Mask delay={0.04}>
                <div className="plate plate--wide">
                  <img src="/media/shots/blackhole.webp" alt="事件视界 的参考渲染画面" loading="lazy" />
                </div>
              </Mask>
              <div className="cap">
                <span>
                  <b>逐像素积分</b> 零测地线 · 引力透镜 · 多普勒集束
                </span>
                <span>可在站内运行</span>
              </div>
            </a>

            {/* 04 牵丝戏 */}
            <a href="/products/qiansixi" className="work w-5" onClick={open("qiansixi")}>
              <WorkHead p={P("qiansixi")} n="04" />
              <h3 className="work-name">{P("qiansixi").name}</h3>
              <Mask delay={0.04}>
                <div className="plate plate--wide">
                  <img src="/media/shots/qiansixi-10s.webp" alt="牵丝戏 渲染画面" loading="lazy" />
                </div>
              </Mask>
            </a>

            {/* 05 SCOPE：字排 */}
            <a href="/products/scope" className="work w-4" onClick={open("scope")}>
              <WorkHead p={P("scope")} n="05" />
              <Mask delay={0.08}>
                <div className="typeplate">
                  <div>
                    <div className="big">SCOPE</div>
                    <div className="spec">
                      <span>com.scope.app</span>
                      <span>v1.2.2 · Apache-2.0</span>
                    </div>
                  </div>
                  <div className="row">
                    <span className="small">三种身份 同一套系统操作</span>
                    <img className="icon" src="/media/icons/scope.png" alt="" aria-hidden="true" />
                  </div>
                </div>
              </Mask>
            </a>

            {/* 06 Vela：字排 + 图标 */}
            <a href="/products/vela" className="work w-4" onClick={open("vela")}>
              <WorkHead p={P("vela")} n="06" />
              <Mask delay={0.08}>
                <div className="typeplate">
                  <div>
                    <div className="big">VELA</div>
                    <div className="spec">
                      <span>com.vela.camera</span>
                      <span>v1.2.0 · AGSL</span>
                    </div>
                  </div>
                  <div className="row">
                    <span className="small">取景框上的一层玻璃</span>
                  </div>
                </div>
              </Mask>
            </a>

            {/* 07 Aven */}
            <a href="/products/aven" className="work w-4" onClick={open("aven")}>
              <WorkHead p={P("aven")} n="07" />
              <Mask delay={0.12}>
                <div className="typeplate typeplate--sm">
                  <div>
                    <div className="big">AVEN</div>
                    <div className="spec">
                      <span>v1.1.2</span>
                    </div>
                  </div>
                  <div className="row">
                    <img className="icon" src="/media/icons/aven.svg" alt="" aria-hidden="true" />
                  </div>
                </div>
              </Mask>
            </a>
          </div>

          {/* 其余按索引排 */}
          <div className="index">
            {rest.map((p, i) => (
              <a
                key={p.slug}
                href={`/products/${p.slug}`}
                className="index-row"
                onClick={open(p.slug)}
              >
                <span className="idx-num">{String(i + 8).padStart(2, "0")}</span>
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
                </span>
                <span className="idx-cat">
                  {categories.find((c2) => c2.id === p.category)?.name}
                </span>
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

      {/* ---------- 记录 ---------- */}
      <section className="sec" id="records">
        <div className="shell">
          <div className="sec-head">
            <Reveal>
              <h2 className="h2">记录</h2>
            </Reveal>
            <Reveal className="aside" delay={0.08}>
              <span className="micro">Records — from changelog</span>
              <p>日期就是文件日期 版本就是构建产物里的版本</p>
            </Reveal>
          </div>

          <div className="records">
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
                <Reveal key={`${u.slug}-${u.version}-${i}`} delay={i * 0.04}>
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
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 方法 ---------- */}
      <section className="sec" id="method">
        <div className="shell">
          <div className="sec-head">
            <Reveal>
              <h2 className="h2">方法</h2>
            </Reveal>
            <Reveal className="aside" delay={0.08}>
              <span className="micro">Method — 三条判断</span>
            </Reveal>
          </div>

          <div className="method">
            {philosophy.map((p, i) => (
              <Reveal className="method-item" key={p.title} delay={i * 0.05}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 工作室 ---------- */}
      <section className="sec" id="studio">
        <div className="shell">
          <div className="sec-head">
            <Reveal>
              <h2 className="h2">工作室</h2>
            </Reveal>
            <Reveal className="aside" delay={0.08}>
              <span className="micro">Studio — one person</span>
            </Reveal>
          </div>

          <div className="studio">
            <Reveal className="studio-lead">
              {site.name}
              <span className="red"> ·</span> 一个人 一间屋子 一堆真机
            </Reveal>
            <div className="studio-note">
              <Reveal delay={0.06}>
                <p>
                  软件可以安静一点 不必每个界面都在喊 我做的多是系统不给的小功能 和一些需要耐心的界面
                </p>
              </Reveal>
              <Reveal delay={0.1}>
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
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
