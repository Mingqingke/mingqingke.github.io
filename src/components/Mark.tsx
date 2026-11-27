import type { Project } from "../data/projects";

/**
 * 产品标记：有真实图标就用图标；没有图标的产品不画假 logo，
 * 改用该项目自己的拉丁名与主题色做一块字排。
 */
export function Mark({
  project,
  className = "",
  style,
  wordClass = "",
  showWord = true,
}: {
  project: Project;
  className?: string;
  style?: React.CSSProperties;
  wordClass?: string;
  showWord?: boolean;
}) {
  if (project.icon) {
    const src = project.icon.endsWith(".png")
      ? `/media/icons/${project.icon}`
      : `/media/icons/${project.icon}.svg`;
    return <img className={`${className} card-icon`} src={src} alt={`${project.name} 图标`} style={style} />;
  }
  if (!showWord) return null;
  return (
    <div className={`${className} ${wordClass}`} style={style} aria-hidden="true">
      {project.latin.split(" ")[0]}
    </div>
  );
}
