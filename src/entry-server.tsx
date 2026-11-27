import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { MotionConfig } from "motion/react";
import { App } from "./App";

export function render(url: string) {
  return renderToString(
    <MotionConfig reducedMotion="user">
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </MotionConfig>,
  );
}

export { allRoutes, seoFor, SITE_URL, canonicalUrl } from "./lib/seo";
