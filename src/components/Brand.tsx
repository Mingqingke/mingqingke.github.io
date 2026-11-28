import { Link } from "react-router-dom";
import { site } from "../data/site";
import { IconMark } from "./Icons";

export function Brand({ asLink = true }: { asLink?: boolean }) {
  const inner = (
    <>
      <IconMark className="brand-mark" width={15} height={15} />
      <span className="brand-word">{site.name}</span>
    </>
  );
  if (!asLink) return <div className="brand">{inner}</div>;
  return (
    <Link to="/" className="brand" aria-label={`${site.name} 首页`}>
      {inner}
    </Link>
  );
}
