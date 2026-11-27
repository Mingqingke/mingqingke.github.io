import { Link } from "react-router-dom";
import { IconArrow } from "../components/Icons";

export function NotFound() {
  return (
    <div className="wrap">
      <div className="notfound">
        <span className="big">404</span>
        <h1 className="page-title" style={{ marginTop: 0, fontSize: "clamp(26px,4vw,44px)" }}>
          这个页面不存在
        </h1>
        <p style={{ color: "var(--ink-2)", maxWidth: "40ch" }}>
          链接可能已经改过，或者这个项目还没有详情页。
        </p>
        <Link className="btn btn-solid" to="/products" style={{ marginTop: 8 }}>
          回到全部项目
          <IconArrow width={15} height={15} />
        </Link>
      </div>
    </div>
  );
}
