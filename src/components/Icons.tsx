import type { SVGProps } from "react";

const base = (p: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 16,
  height: 16,
  "aria-hidden": true,
  ...p,
});

export const IconSearch = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.4" />
    <path d="m15.8 15.8 4.2 4.2" />
  </svg>
);

export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M4 12h15" />
    <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
  </svg>
);

export const IconArrowUpRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7" />
    <path d="M8.5 7H17v8.5" />
  </svg>
);

export const IconClose = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M3 8h18M3 16h18" />
  </svg>
);

export const IconGithub = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M9 19c-4 1.2-4-2.2-5.6-2.8M15 21v-3.4c0-1 .1-1.4-.5-2 3-.4 4.6-1.6 4.6-5a4.4 4.4 0 0 0-1.2-3 4 4 0 0 0-.1-3s-1.3-.4-4 1.6a10.4 10.4 0 0 0-5.4 0C5.7 3.2 4.4 3.6 4.4 3.6a4 4 0 0 0-.1 3A4.4 4.4 0 0 0 3 9.6c0 3.4 1.7 4.6 4.6 5-.5.5-.5 1-.5 2V21" />
  </svg>
);

export const IconMail = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <rect x="2.6" y="5" width="18.8" height="14" rx="1.4" />
    <path d="m3.4 6.2 8.6 6.4 8.6-6.4" />
  </svg>
);

/** 微信：两个相扣的气泡（自绘，不是官方标识） */
export const IconWeChat = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M9.4 3.6c3.6 0 6.4 2.2 6.4 5s-2.8 5-6.4 5c-.7 0-1.4-.1-2-.3L4 15l.9-2.4C3.7 11.6 3 10.2 3 8.6c0-2.8 2.8-5 6.4-5Z" />
    <path d="M13.6 10.4c3 0 5.4 1.9 5.4 4.2 0 1.3-.7 2.5-1.8 3.2l.7 1.9-2.7-1.2c-.5.1-1.1.2-1.6.2-3 0-5.4-1.9-5.4-4.1" />
  </svg>
);

/** QQ：圆环里的一枚小点（自绘，不是官方标识） */
export const IconQQ = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.4" />
    <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
  </svg>
);

/** 抖音：一条错位的音符线（自绘，不是官方标识） */
export const IconDouyin = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M14.5 3v9.6a3.4 3.4 0 1 1-3.4-3.4c.3 0 .6 0 .9.1" />
    <path d="M14.5 6.2c.7 2 2.4 3.4 4.6 3.6" />
  </svg>
);

export const IconPlay = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M10.6 8.8 15.2 12l-4.6 3.2z" fill="currentColor" stroke="none" />
  </svg>
);

/** 品牌标记：两个错开一格的方块 */
export const IconMark = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path d="M2 12h6.4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="3.4" fill="currentColor" />
    <path d="M15.6 12H22" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);
