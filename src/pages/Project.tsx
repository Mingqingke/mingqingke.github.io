import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import {
  projectBySlug,
  projects,
  statusLabel,
  categories,
  type Project as P,
} from "../data/projects";
import { Mark } from "../components/Mark";
import { Reveal } from "../components/Reveal";
import { NotFound } from "./NotFound";
import {
  IconGithub,
  IconArrowUpRight,
  IconDownload,
  IconPlay,
  IconArrow,
} from "../components/Icons";
import { useTransitionNavigate } from "../lib/navigate";

const sections = [
  { id: "overview", label: "介绍" },
  { id: "features", label: "能力" },
  { id: "visual", label: "界面" },
  { id: "tech", label: "技术" },
  { id: "releases", label: "版本" },
  { id: "access", label: "访问" },
  { id: "related", label: "相关" },
];

function ScrollLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        top: 61,
        height: 1,
        transformOrigin: "0%",
        scaleX: mounted && !reduce ? scaleX : 0,
        background: "linear-gradient(90deg, var(--celadon), rgba(159,223,206,0.15))",
        zIndex: 59,
      }}
    />
  );
}

function RelatedCard({ p }: { p: P }) {
  const go = useTransitionNavigate();
  return (
    <a
      href={`/products/${p.slug}`}
      className="mini-card"
      style={{ ["--accent" as string]: p.accent }}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(`/products/${p.slug}`);
      }}
    >
      <div className="mini-head">
        {p.icon ? (
          <img
            className="mini-icon"
            src={p.icon.endsWith(".png") ? `/media/icons/${p.icon}` : `/media/icons/${p.icon}.svg`}
            alt=""
            width={38}
            height={38}
            aria-hidden="true"
          />
        ) : null}
        <div>
          <div className="mini-name">{p.name}</div>
          <div className="mini-sub">{statusLabel[p.status]}</div>
        </div>
      </div>
      <p className="mini-tag">{p.tagline}</p>
    </a>
  );
}

export function Project() {
  const { slug } = useParams();
  const project = slug ? projectBySlug(slug) : undefined;
  const [active, setActive] = useState("overview");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [project]);

  if (!project) return <NotFound />;

  const cat = categories.find((c) => c.id === project.category)!;
  const links = project.links;
  const related = project.related
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is P => Boolean(p));

  return (
    <article style={{ ["--accent" as string]: project.accent }}>
      <ScrollLine />

      <div className="detail-hero">
        <div className="detail-wash" aria-hidden="true" />
        <div className="wrap">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/products" className="link-arrow" style={{ marginBottom: 26 }}>
              <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
                <IconArrow width={14} height={14} />
              </span>
              全部项目
            </Link>
          </motion.div>

          <div className="detail-top">
            <div className="detail-lead">
              {project.icon && (
                <img
                  className="detail-mark"
                  src={project.icon.endsWith(".png") ? `/media/icons/${project.icon}` : `/media/icons/${project.icon}.svg`}
                  alt={`${project.name} 图标`}
                  style={{ viewTransitionName: `mark-${project.slug}` }}
                />
              )}
              <p className="detail-latin">{project.latin}</p>
              <h1 className="detail-name">{project.name}</h1>
              <p className="detail-tagline">{project.tagline}</p>

              <div className="detail-actions">
                {links.demo && (
                  <a className="btn btn-solid" href={links.demo} target="_blank" rel="noreferrer noopener">
                    <IconPlay width={15} height={15} />
                    在线体验
                  </a>
                )}
                {links.repo && (
                  <a className="btn btn-solid" href={links.repo} target="_blank" rel="noreferrer noopener">
                    <IconGithub width={15} height={15} />
                    源码
                  </a>
                )}
                {links.site && (
                  <a className="btn btn-ghost" href={links.site} target="_blank" rel="noreferrer noopener">
                    <IconArrowUpRight width={14} height={14} />
                    产品官网
                  </a>
                )}
                {!links.repo && !links.demo && !links.site && (
                  <a className="btn btn-ghost" href="https://github.com/Mingqingke" target="_blank" rel="noreferrer noopener">
                    <IconGithub width={15} height={15} />
                    公开仓库
                  </a>
                )}
                <span className="detail-status" data-s={project.status}>
                  <i />
                  {statusLabel[project.status]}
                  {project.version ? ` · v${project.version}` : ""}
                </span>
              </div>
            </div>

            <div className="detail-visual">
              <span className="detail-halo" aria-hidden="true" />
              {project.shots ? (
                <div className={`detail-frame${project.shots[0].wide ? " detail-frame--wide" : ""}`}>
                  <img src={project.shots[0].src} alt={project.shots[0].alt} loading="eager" />
                </div>
              ) : (
                <div className="detail-wordwrap">
                  <span className="detail-wordmark">{project.latin}</span>
                  <span className="detail-wordmeta">
                    {project.version ? `v${project.version}` : ""} {project.platform}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="detail-facts">
            {project.facts.map((f) => (
              <div className="fact-cell" key={f.label}>
                <div className="k">{f.label}</div>
                <div className="v">{f.value}</div>
              </div>
            ))}
            <div className="fact-cell">
              <div className="k">分类</div>
              <div className="v">{cat.name}</div>
            </div>
            <div className="fact-cell">
              <div className="k">平台</div>
              <div className="v">{project.platform}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="detail-body">
          <nav className="detail-nav" aria-label="页内导航">
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                data-active={active === s.id}
              >
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                {s.label}
              </a>
            ))}
          </nav>

          <div className="detail-sections">
            <section className="detail-section" id="overview">
              <span className="eyebrow">01 · Introduction</span>
              <h2>它是什么</h2>
              <div className="prose">
                {project.intro.map((p, i) => (
                  <Reveal key={i} delay={i * 0.04}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="detail-section" id="features">
              <span className="eyebrow">02 · Core Features</span>
              <h2>做出来的能力</h2>
              <div className="feature-grid">
                {project.features.map((f, i) => (
                  <Reveal className="feature" key={f.title} delay={i * 0.04}>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="detail-section" id="visual">
              <span className="eyebrow">03 · Visual Experience</span>
              <h2>{project.shots ? "真实界面" : "界面材料"}</h2>
              {project.shots ? (
                <>
                  {(() => {
                    const tall = project.shots!.filter((s) => !s.wide);
                    const wide = project.shots!.filter((s) => s.wide);
                    return (
                      <>
                        {tall.length > 0 && (
                          <div className="shot-grid" style={{ columns: Math.min(tall.length, 4) }}>
                            {tall.map((s, i) => (
                              <Reveal className="shot" key={s.src} delay={i * 0.04}>
                                <a href={s.src} target="_blank" rel="noreferrer noopener">
                                  <img src={s.src} alt={s.alt} loading="lazy" />
                                </a>
                              </Reveal>
                            ))}
                          </div>
                        )}
                        {wide.length > 0 && (
                          <div className="shot-grid--wide" style={{ marginTop: tall.length ? 12 : 0 }}>
                            {wide.map((s, i) => (
                              <Reveal className="shot" key={s.src} delay={i * 0.04}>
                                <a href={s.src} target="_blank" rel="noreferrer noopener">
                                  <img src={s.src} alt={s.alt} loading="lazy" />
                                </a>
                              </Reveal>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}
                  <p className="shot-note">
                    截图取自真实运行画面，未作界面重绘；点击可查看原图。
                  </p>
                </>
              ) : (
                <div className="prose">
                  <p>
                    这个项目还没有可以公开的界面截图。为了不拿概念图冒充产品，这里只放它自己的图标、主题色与图标来源。
                  </p>
                  <p>
                    图标由仓库里的自适应图标资源（<code>mipmap-anydpi-v26</code> 与
                    <code> drawable</code>）直接转成矢量，主题色取自项目里的颜色定义，不是另配的一套品牌色。
                  </p>
                </div>
              )}
            </section>

            <section className="detail-section" id="tech">
              <span className="eyebrow">04 · Technical</span>
              <h2>技术构成</h2>
              <div className="tech-row">
                {project.tech.map((t) => (
                  <span className="tech" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </section>

            <section className="detail-section" id="releases">
              <span className="eyebrow">05 · Releases</span>
              <h2>版本记录</h2>
              <div className="timeline">
                {project.releases.map((r, i) => (
                  <Reveal className="rel" key={`${r.version}-${i}`} delay={i * 0.04}>
                    <div className="rel-head">
                      <span className="rel-ver">v{r.version}</span>
                      <span className="rel-date">{r.date}</span>
                      {r.artifact && <span className="rel-art">{r.artifact}</span>}
                    </div>
                    <ul className="rel-notes">
                      {r.notes.map((n, j) => (
                        <li key={j}>{n}</li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="detail-section" id="access">
              <span className="eyebrow">06 · Access</span>
              <h2>在哪里拿到它</h2>
              <div className="access-list">
                {links.repo && (
                  <a className="access" href={links.repo} target="_blank" rel="noreferrer noopener">
                    <span className="k">源代码</span>
                    <span className="v">{links.repo.replace("https://github.com/", "github.com/")}</span>
                    <IconArrowUpRight width={15} height={15} />
                  </a>
                )}
                {links.site && (
                  <a className="access" href={links.site} target="_blank" rel="noreferrer noopener">
                    <span className="k">产品页</span>
                    <span className="v">{links.site.replace("https://", "")}</span>
                    <IconArrowUpRight width={15} height={15} />
                  </a>
                )}
                {links.demo && (
                  <a className="access" href={links.demo} target="_blank" rel="noreferrer noopener">
                    <span className="k">在线运行</span>
                    <span className="v">media/demo/event-horizon.html</span>
                    <IconPlay width={15} height={15} />
                  </a>
                )}
                {links.download && (
                  <a className="access" href={links.download}>
                    <span className="k">安装包</span>
                    <span className="v">直接下载</span>
                    <IconDownload width={15} height={15} />
                  </a>
                )}
                {!links.repo && !links.site && !links.demo && !links.download && (
                  <p className="access-note">
                    这个项目目前没有公开的仓库地址或下载链接，所以这里不放假入口。想跟进的话，可以在 GitHub
                    上看到其它已经公开的项目。
                  </p>
                )}
              </div>
            </section>

            <section className="detail-section" id="related">
              <span className="eyebrow">07 · Related</span>
              <h2>同一个工作室里的其它东西</h2>
              <div className="related">
                {related.map((p) => (
                  <RelatedCard key={p.slug} p={p} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
