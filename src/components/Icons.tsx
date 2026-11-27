import type { SVGProps } from "react";

const base = (p: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 16,
  height: 16,
  "aria-hidden": true,
  ...p,
});

export const IconSearch = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconArrowUpRight = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const IconClose = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const IconGithub = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M9 19c-4 1.2-4-2.2-5.6-2.8M15 21v-3.4c0-1 .1-1.4-.5-2 3-.4 4.6-1.6 4.6-5a4.4 4.4 0 0 0-1.2-3 4 4 0 0 0-.1-3s-1.3-.4-4 1.6a10.4 10.4 0 0 0-5.4 0C5.7 3.2 4.4 3.6 4.4 3.6a4 4 0 0 0-.1 3A4.4 4.4 0 0 0 3 9.6c0 3.4 1.7 4.6 4.6 5-.5.5-.5 1-.5 2V21" />
  </svg>
);

export const IconDownload = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <path d="M12 3v12" />
    <path d="m7 11 5 5 5-5" />
    <path d="M4 20h16" />
  </svg>
);

export const IconPlay = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M10.4 8.8 15.2 12l-4.8 3.2z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconMark = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" stroke="currentColor" strokeWidth="1.4" />
    <rect x="8.3" y="8.3" width="7.4" height="7.4" rx="2.2" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);
