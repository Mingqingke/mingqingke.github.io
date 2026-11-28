import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const WORD = "OFFSET".split("");

/**
 * 开场：一道光掠过标记，标记的两个方块对齐成形状，字从下面升上来，然后整块抬起。
 * 一次会话只放一次，点击或按键可跳过，减少动态时直接跳过。
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const done = useRef(false);

  useEffect(() => {
    if (reduce) {
      onDone();
      return;
    }
    const total = 1750;
    const t = setTimeout(() => {
      if (!done.current) {
        done.current = true;
        onDone();
      }
    }, total);
    const skip = () => {
      if (!done.current) {
        done.current = true;
        onDone();
      }
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="pre2"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <motion.span
        className="pre2-orb"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      />

      <div className="pre2-center">
        <div className="pre2-mark">
          <motion.i
            className="pre2-sq pre2-sq--out"
            initial={{ x: -18, y: -18, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.12 }}
          />
          <motion.i
            className="pre2-sq pre2-sq--fill"
            initial={{ x: 18, y: 18, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.22 }}
          />
          <motion.span
            className="pre2-sweep"
            initial={{ x: "-140%" }}
            animate={{ x: "150%" }}
            transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1], delay: 0.62 }}
          />
        </div>

        <div className="pre2-word">
          {WORD.map((ch, i) => (
            <span className="pre2-ch" key={i}>
              <motion.span
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.5 + i * 0.04 }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>

        <motion.div
          className="pre2-rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.45 }}
        />

        <motion.span
          className="pre2-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.15 }}
        >
          独立产品工作室
        </motion.span>
      </div>

      <span className="pre2-hint">点击跳过</span>
    </motion.div>
  );
}
