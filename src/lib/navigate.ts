import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "motion/react";

type DocWithVT = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

/**
 * 路由跳转：支持 View Transitions 的浏览器里，卡片与详情页之间是同一块
 * 元素在原地生长（同名 view-transition-name），不支持的浏览器直接切换。
 */
export function useTransitionNavigate() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  return useCallback(
    (to: string, opts?: { replace?: boolean }) => {
      const doc = typeof document !== "undefined" ? (document as DocWithVT) : null;
      if (!reduce && doc?.startViewTransition) {
        doc.startViewTransition(() => {
          flushSync(() => navigate(to, { replace: opts?.replace }));
          window.scrollTo(0, 0);
        });
        return;
      }
      navigate(to, { replace: opts?.replace });
      window.scrollTo(0, 0);
    },
    [navigate, reduce],
  );
}
