import type { MouseEvent } from "react";
import { motion } from "motion/react";
import type { Project } from "../data/projects";
import { statusLabel } from "../data/projects";
import { Mark } from "./Mark";
import { IconArrow } from "./Icons";
import { useTransitionNavigate } from "../lib/navigate";

const sizeClass: Record<string, string> = {
  lg: "card--lg",
  md: "card--md",
  sm: "card--sm",
  tall: "card--tall",
};

export function ProjectCard({
  project,
  size = "md",
  delay = 0,
}: {
  project: Project;
  size?: "lg" | "md" | "sm" | "tall";
  delay?: number;
}) {
  const go = useTransitionNavigate();

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.a
      href={`/products/${project.slug}`}
      className={`card ${sizeClass[size]}`}
      style={{ ["--accent" as string]: project.accent }}
      onMouseMove={onMove}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(`/products/${project.slug}`);
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="card-top">
        <div>
          <h3 className="card-name">{project.name}</h3>
          <p className="card-tagline">{project.tagline}</p>
          {size === "lg" && (
            <ul className="card-list">
              {project.features.slice(0, 3).map((f) => (
                <li key={f.title}>{f.title}</li>
              ))}
            </ul>
          )}
        </div>
        <span className="card-status" data-s={project.status}>
          <i />
          {statusLabel[project.status]}
        </span>
      </div>

      <div className="card-visual">
        <span className="card-halo" aria-hidden="true" />
        <span className="card-word">{project.latin}</span>
        <Mark project={project} showWord={false} style={{ viewTransitionName: `mark-${project.slug}` }} />
      </div>

      <div className="card-foot">
        <span>
          {project.version ? `v${project.version}` : "—"} · {project.platform}
        </span>
        <IconArrow width={15} height={15} />
      </div>
    </motion.a>
  );
}
