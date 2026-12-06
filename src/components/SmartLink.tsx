import type { AnchorHTMLAttributes } from "react";
import { Link } from "react-router-dom";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

/** "/path" → router link, "http…" → tab baru, "#id" / lainnya → anchor biasa. */
export default function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) return <Link to={href} {...rest}>{children}</Link>;
  const external = /^https?:/.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...rest}>{children}</a>
  );
}
