import { Link } from "react-router-dom";
import { site } from "../data/site";
import { IconMark } from "./Icons";

export function Brand({ asLink = true }: { asLink?: boolean }) {
  const inner = (
    <>
      <IconMark className="brand-mark" width={20} height={20} />
      <span className="brand-cn">{site.name}</span>
      <span className="brand-lat">{site.latin}</span>
    </>
  );
  if (!asLink) return <div className="brand">{inner}</div>;
  return (
    <Link to="/" className="brand" aria-label={`${site.name} 首页`}>
      {inner}
    </Link>
  );
}
