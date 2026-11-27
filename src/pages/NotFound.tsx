import { Link } from "react-router-dom";
import { IconArrow } from "../components/Icons";

export function NotFound() {
  return (
    <div className="shell">
      <div className="nf">
        <span className="micro">404 — Not found</span>
        <span className="big">404</span>
        <p className="body" style={{ maxWidth: "36ch" }}>
          这个地址不存在 或者那一页已经改过名字
        </p>
        <div style={{ display: "flex", gap: 20, marginTop: 6 }}>
          <Link className="tlink" to="/products">
            全部作品 <IconArrow width={13} height={13} />
          </Link>
          <Link className="tlink" to="/">
            回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
