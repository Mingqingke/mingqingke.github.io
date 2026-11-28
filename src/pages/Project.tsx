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
import { Reveal, Mask } from "../components/Reveal";
import { NotFound } from "./NotFound";
import { IconArrow, IconArrowUpRight, IconPlay } from "../components/Icons";
import { useTransitionNavigate } from "../lib/navigate";

const sections = [
  { id: "about", label: "关于" },
  { id: "features", label: "能力" },
  { id: "visual", label: "界面" },
  { id: "tech", label: "技术" },
  { id: "release", label: "版本" },
  { id: "access", label: "入口" },
  { id: "related", label: "相关" },
];

const isLatinName = (name: string) => /^[\x00-\x7F]/.test(name);

/** 交互类产品没有可公开截图时，用它们真实的形状语言做一段形变示意 */
function CapsuleDemo({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setOpen((v) => !v), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="cap-demo">
      <motion.div
        className="cap"
        animate={{
          width: open ? 300 : 132,
          height: open ? 176 : 40,
          borderRadius: open ? 24 : 20,
        }}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <span className="cap-dot" />
        <motion.span className="cap-txt" animate={{ opacity: open ? 1 : 0 }}>
          {label}
        </motion.span>
      </motion.div>
      <p className="cap-note">胶囊到卡片的形变示意 取自 ARC 与 Lumen 的真实交互 不是截图</p>
    </div>
  );
}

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
        top: 63,
        height: 1,
        transformOrigin: "0%",
        scaleX: mounted && !reduce ? scaleX : 0,
        background: "var(--red)",
        zIndex: 59,
        opacity: 0.6,
      }}
    />
  );
}

export function Project() {
  const { slug } = useParams();
  const project = slug ? projectBySlug(slug) : undefined;
  const [active, setActive] = useState("about");
  const go = useTransitionNavigate();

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
      { rootMargin: "-18% 0px -64% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [project]);

  if (!project) return <NotFound />;

  const cat = categories.find((c) => c.id === project.category)!;
  const links = project.links;
  const shots = project.shots ?? [];
  const tall = shots.filter((s) => !s.wide);
  const wide = shots.filter((s) => s.wide);
  const related = project.related
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is P => Boolean(p));

  const iconSrc = project.icon
    ? project.icon.endsWith(".png")
      ? `/media/icons/${project.icon}`
      : `/media/icons/${project.icon}.svg`
    : null;

  return (
    <article>
      <ScrollLine />

      <div className="p-hero shell">
        <Link to="/products" className="p-back">
          <span style={{ transform: "rotate(180deg)", display: "inline-flex" }}>
            <IconArrow width={12} height={12} />
          </span>
          全部作品
        </Link>

        <div className="p-head">
          <div className="p-name">
            <span className="lat">
              {project.latin} · {cat.name}
            </span>
            <h1 className={isLatinName(project.name) ? "lat-name" : undefined}>
              {project.name}
            </h1>
            <p className="tag">{project.tagline}</p>
          </div>

          <div className="p-side">
            <div className="kv">
              <span className="k">状态</span>
              <span className="v" style={{ color: project.status === "released" ? "var(--red)" : undefined }}>
                {statusLabel[project.status]} {project.version ? `· v${project.version}` : ""}
              </span>
            </div>
            <div className="kv">
              <span className="k">平台</span>
              <span className="v">{project.platform}</span>
            </div>
            {project.facts.slice(0, 3).map((f) => (
              <div className="kv" key={f.label}>
                <span className="k">{f.label}</span>
                <span className="v">{f.value}</span>
              </div>
            ))}

            <div className="p-links">
              {links.repo && (
                <a className="tlink" href={links.repo} target="_blank" rel="noreferrer noopener">
                  源码 <IconArrowUpRight width={12} height={12} />
                </a>
              )}
              {links.site && (
                <a className="tlink" href={links.site} target="_blank" rel="noreferrer noopener">
                  产品页 <IconArrowUpRight width={12} height={12} />
                </a>
              )}
              {links.demo && (
                <a className="tlink tlink--red" href={links.demo} target="_blank" rel="noreferrer noopener">
                  <IconPlay width={12} height={12} />
                  在线运行
                </a>
              )}
              {!links.repo && !links.site && !links.demo && (
                <a
                  className="tlink"
                  href="https://github.com/Mingqingke"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  公开仓库 <IconArrowUpRight width={12} height={12} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="p-visual">
          {shots.length > 0 ? (
            <>
              {tall.length > 0 && (
                <Mask>
                  <div className="gallery">
                    {tall.map((s2) => (
                      <a className="shot" key={s2.src} href={s2.src} target="_blank" rel="noreferrer noopener">
                        <img
                          src={s2.src}
                          alt={s2.alt}
                          style={{ viewTransitionName: `mark-${project.slug}` }}
                        />
                      </a>
                    ))}
                  </div>
                </Mask>
              )}
              {wide.length > 0 && (
                <Mask delay={0.06}>
                  <div className="gallery gallery--wide" style={{ marginTop: tall.length ? "var(--gap)" : 0 }}>
                    {wide.map((s2) => (
                      <a className="shot" key={s2.src} href={s2.src} target="_blank" rel="noreferrer noopener">
                        <img src={s2.src} alt={s2.alt} />
                      </a>
                    ))}
                  </div>
                </Mask>
              )}
              <div className="note">
                <span>截图取自真实运行画面 未作界面重绘</span>
                <span>点击查看原图</span>
              </div>
            </>
          ) : project.category === "interaction" ? (
            <>
              <Mask>
                <CapsuleDemo label={project.tagline} />
              </Mask>
              <div className="note">
                <span>没有可公开的截图 这里演示的是它在系统层上的形状语言</span>
                <span>不是截图</span>
              </div>
            </>
          ) : (
            <>
              <Mask>
                <div className="p-poster">
                  <div className="p-poster-mark">
                    {iconSrc ? (
                      <img
                        src={iconSrc}
                        alt={`${project.name} 图标`}
                        style={{ viewTransitionName: `mark-${project.slug}` }}
                      />
                    ) : (
                      <span className="wordmark">{project.latin}</span>
                    )}
                  </div>
                  <div className="p-poster-text">
                    <p className="h3">{project.tagline}</p>
                    <div className="poster-facts">
                      {project.facts.slice(0, 3).map((f) => (
                        <div key={f.label}>
                          <span>{f.label}</span>
                          <b>{f.value}</b>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Mask>
              <div className="note">
                <span>这个项目还没有可公开的界面截图</span>
                <span>不合成假界面</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="shell p-body">
        <nav className="p-nav" aria-label="页内导航">
          <div className="sticky">
            {sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} data-active={active === s.id}>
                {s.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="p-sections">
          <section className="p-sec" id="about">
            <div className="p-sec-head">
              <h2>关于</h2>
              </div>
            <div className="prose">
              {project.intro.map((p, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="p-sec" id="features">
            <div className="p-sec-head">
              <h2>能力</h2>
              </div>
            <div className="feature-list">
              {project.features.map((f, i) => (
                <Reveal className="feature" key={f.title} delay={i * 0.03}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="p-sec" id="visual">
            <div className="p-sec-head">
              <h2>界面</h2>
              </div>
            {shots.length > 0 ? (
              <>
                <div className="sheet">
                  {shots.map((s) => (
                    <a className="shot" key={s.src} href={s.src} target="_blank" rel="noreferrer noopener">
                      <img src={s.src} alt={s.alt} loading="lazy" />
                    </a>
                  ))}
                </div>
                <p className="small" style={{ marginTop: 14 }}>
                  同一套界面在真实设备上的样子 没有重画
                </p>
              </>
            ) : (
              <p className="body" style={{ maxWidth: "56ch" }}>
                没有可公开的截图 所以这一节只放它自己的图标与主题色 图标由仓库里的自适应图标资源
                直接转成矢量 不是另配的一套
              </p>
            )}
          </section>

          <section className="p-sec" id="tech">
            <div className="p-sec-head">
              <h2>技术</h2>
              </div>
            <div className="tech-row">
              {project.tech.map((t) => (
                <span className="tech" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </section>

          <section className="p-sec" id="release">
            <div className="p-sec-head">
              <h2>版本</h2>
              </div>
            <div className="rel-list">
              {project.releases.map((r, i) => (
                <Reveal className="rel" key={`${r.version}-${i}`} delay={i * 0.03}>
                  <span className="ver">v{r.version}</span>
                  <div>
                    <span className="date">{r.date}</span>
                    <ul>
                      {r.notes.map((n, j) => (
                        <li key={j}>{n}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="art">{r.artifact ?? ""}</span>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="p-sec" id="access">
            <div className="p-sec-head">
              <h2>入口</h2>
              </div>
            <div className="link-list">
              {links.repo && (
                <a className="link-row" href={links.repo} target="_blank" rel="noreferrer noopener">
                  <span className="k">源代码</span>
                  <span className="v">{links.repo.replace("https://github.com/", "github.com/")}</span>
                  <IconArrowUpRight width={14} height={14} />
                </a>
              )}
              {links.site && (
                <a className="link-row" href={links.site} target="_blank" rel="noreferrer noopener">
                  <span className="k">产品页</span>
                  <span className="v">{links.site.replace("https://", "")}</span>
                  <IconArrowUpRight width={14} height={14} />
                </a>
              )}
              {links.demo && (
                <a className="link-row" href={links.demo} target="_blank" rel="noreferrer noopener">
                  <span className="k">在线运行</span>
                  <span className="v">media/demo/event-horizon.html</span>
                  <IconPlay width={14} height={14} />
                </a>
              )}
              {!links.repo && !links.site && !links.demo && (
                <p className="small" style={{ padding: "14px 0" }}>
                  这个项目目前没有公开的仓库或下载入口 所以这里不放假链接
                  想跟进可以看 GitHub 上已经公开的几个
                </p>
              )}
            </div>
          </section>

          <section className="p-sec" id="related">
            <div className="p-sec-head">
              <h2>相关</h2>
              </div>
            <div className="link-list">
              {related.map((p) => (
                <a
                  key={p.slug}
                  className="link-row"
                  href={`/products/${p.slug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    go(`/products/${p.slug}`);
                  }}
                >
                  <span className="k">{p.name}</span>
                  <span className="v">{p.tagline}</span>
                  <IconArrowUpRight width={14} height={14} />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
