import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header" | "figure" | "tr";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px -6% 0px" }}
      transition={{ duration: 0.62, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** 图片遮罩揭示：像舞台上拉开幕布，而不是整体淡入 */
export function Mask({
  children,
  delay = 0,
  className,
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left";
}) {
  const from = direction === "up" ? "inset(0% 0% 100% 0%)" : "inset(0% 100% 0% 0%)";
  return (
    <motion.div
      className={className}
      initial={{ clipPath: from }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-8% 0px -4% 0px" }}
      transition={{ duration: 1.05, delay, ease: EASE }}
      style={{ willChange: "clip-path" }}
    >
      {children}
    </motion.div>
  );
}

/** 逐行遮罩揭示，用于大标题 */
export function Lines({
  lines,
  className,
  delay = 0,
  stagger = 0.1,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <motion.span
            initial={{ y: "108%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.05, delay: delay + i * stagger, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export { EASE };
