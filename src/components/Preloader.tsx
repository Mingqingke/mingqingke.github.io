import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

/** 开场：黑场计数，然后整块抬起。只在一次会话里放一次，可点击跳过 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  const done = useRef(false);

  useEffect(() => {
    if (reduce) {
      onDone();
      return;
    }
    const total = 1150;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else if (!done.current) {
        done.current = true;
        setTimeout(onDone, 180);
      }
    };
    raf = requestAnimationFrame(tick);
    const skip = () => {
      if (!done.current) {
        done.current = true;
        cancelAnimationFrame(raf);
        onDone();
      }
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="preload"
      initial={{ y: 0 }}
      exit={{ y: "-101%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="preload-top">
        <span>Independent product studio</span>
        <span>Android × Web — est 2026</span>
      </div>

      <div>
        <div className="preload-mid">
          <span className="preload-word">OFFSET</span>
          <span className="preload-count">{String(n).padStart(3, "0")}</span>
        </div>
        <div
          className="preload-rule"
          style={{ transform: `scaleX(${n / 100})`, transition: "transform .18s linear" }}
        />
      </div>
    </motion.div>
  );
}
