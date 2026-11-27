import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { site, foundations, philosophy, aboutParagraphs } from "../data/site";
import { featured, counts, updates, projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal, Lines, EASE } from "../components/Reveal";
import { Mark } from "../components/Mark";
import { IconArrow, IconArrowUpRight, IconGithub } from "../components/Icons";

const heroIcons = ["friendsim", "arc", "serein", "aven", "qclear", "aurio", "sentinel", "echovoice", "scope"];

const slots = [
  { x: 2, y: 2, s: 0.92, r: -7, d: 0.9 },
  { x: 34, y: 0, s: 0.8, r: 4, d: 0.5 },
  { x: 64, y: 4, s: 0.88, r: 6, d: 0.7 },
  { x: 4, y: 34, s: 0.74, r: 5, d: 0.4 },
  { x: 30, y: 30, s: 1.02, r: -3, d: 1 },
  { x: 68, y: 36, s: 0.78, r: -6, d: 0.6 },
  { x: 12, y: 66, s: 0.86, r: 6, d: 0.8 },
  { x: 42, y: 64, s: 0.94, r: -4, d: 0.9 },
  { x: 72, y: 68, s: 0.7, r: 7, d: 0.35 },
];

function HeroIcon({ slug, slot, progress }: { slug: string; slot: (typeof slots)[number]; progress: any }) {
  const project = projects.find((p) => p.slug === slug)!;
  const y = useTransform(progress, [0, 1], [0, -46 * slot.d]);
  const rot = useTransform(progress, [0, 1], [slot.r, slot.r * 1.6]);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const live = mounted && !reduce;
  return (
    <motion.div
      className="stack-item"
      style={{
        left: `${slot.x}%`,
        top: `${slot.y}%`,
        width: `${21 * slot.s}%`,
        y: live ? y : 0,
        rotate: rot,
      }}
      initial={{ opacity: 0, scale: 0.86, filter: "blur(8px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay: 0.14 + slot.d * 0.16, ease: EASE }}
    >
      <Mark project={project} className="" />
    </motion.div>
  );
}

export function Home() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 85%", "end 10%"],
  });

  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p
                className="hero-kicker"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <i />
                独立数字产品工作室 · {site.since}
              </motion.p>

              <h1 className="hero-title">
                <Lines lines={[site.heroLines[0], site.heroLines[1]]} delay={0.18} />
              </h1>

              <motion.p
                className="hero-lede"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
              >
                {site.intro}
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
              >
                <Link className="btn btn-solid" to="/products">
                  浏览全部产品
                  <IconArrow width={15} height={15} />
                </Link>
                <a className="btn btn-ghost" href={site.github} target="_blank" rel="noreferrer noopener">
                  <IconGithub width={15} height={15} />
                  GitHub
                </a>
              </motion.div>

              <motion.div
                className="hero-meta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.78 }}
              >
                <span>
                  <b>{counts.total}</b> 个项目
                </span>
                <span>
                  <b>{counts.released}</b> 已发布
                </span>
                <span>
                  <b>{counts.developing}</b> 开发中
                </span>
                <span>Android · Web</span>
              </motion.div>
            </div>

            <div className="hero-stack" ref={stackRef} aria-hidden="true">
              <div className="stack-ring" />
              <div className="stack-ring ring-2" />
              {heroIcons.map((slug, i) => (
                <HeroIcon key={slug} slug={slug} slot={slots[i]} progress={scrollYProgress} />
              ))}
            </div>
          </div>

          <div className="hero-foot">
            <span>
              {site.name} · {site.latin} — Independent Digital Product Studio
            </span>
            <span className="scroll-cue">
              向下
              <span />
            </span>
          </div>
        </div>
      </section>

      <section className="section" id="selected">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Reveal>
                <p className="eyebrow">Selected Work</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="section-title">六件正在用的东西</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div>
                <p className="section-sub">
                  从清理、权限、档案，到对话与相机。每张卡片都指向一个可以读、可以装、可以自己编译的项目。
                </p>
                <Link to="/products" className="link-arrow" style={{ marginTop: 14 }}>
                  全部 {counts.total} 个项目
                  <IconArrow width={14} height={14} />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="bento">
            {featured.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                size={i === 0 ? "lg" : i < 3 ? "md" : "sm"}
                delay={i * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="base">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Reveal>
                <p className="eyebrow">Shared Base</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="section-title">这些产品共用的三件事</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-sub">
                不是品牌手册里的口号，是仓库里真实共用的依赖、权限模型与数据原则。
              </p>
            </Reveal>
          </div>

          <div className="foundations">
            {foundations.map((f, i) => (
              <Reveal className="found" key={f.index} delay={i * 0.06}>
                <div className="n">{f.index}</div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                <span className="fact">{f.fact}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="updates">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Reveal>
                <p className="eyebrow">Changelog</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="section-title">最近的版本</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <div>
                <p className="section-sub">
                  条目来自各项目的 CHANGELOG 与构建产物；日期就是文件日期。
                </p>
                <Link to="/updates" className="link-arrow" style={{ marginTop: 14 }}>
                  全部动态
                  <IconArrow width={14} height={14} />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="updates">
            {updates.slice(0, 5).map((u, i) => (
              <Reveal key={`${u.slug}-${u.version}-${i}`} delay={i * 0.04}>
                <Link
                  to={`/products/${u.slug}`}
                  className="update-row"
                  style={{ ["--accent" as string]: u.accent }}
                >
                  <span className="update-date">{u.date}</span>
                  <div className="update-main">
                    <h3>
                      <span className="update-dot" />
                      {u.project}
                      <span className="update-ver">v{u.version}</span>
                    </h3>
                    <ul className="update-notes">
                      {u.notes.slice(0, 2).map((n, j) => (
                        <li key={j}>{n}</li>
                      ))}
                    </ul>
                  </div>
                  <IconArrowUpRight className="update-go" width={16} height={16} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="creed">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Reveal>
                <p className="eyebrow">Design Philosophy</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="section-title">三条不变的判断</h2>
              </Reveal>
            </div>
          </div>

          <div className="creed">
            {philosophy.map((p, i) => (
              <Reveal className="creed-item" key={p.title} delay={i * 0.05}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Reveal>
                <p className="eyebrow">Studio</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="section-title">一个人的工作室</h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-sub">{aboutParagraphs[0]}</p>
            </Reveal>
          </div>
          <Reveal>
            <Link to="/about" className="link-arrow">
              关于青器
              <IconArrow width={14} height={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
