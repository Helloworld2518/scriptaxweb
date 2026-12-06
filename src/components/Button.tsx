import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

interface Props {
  href?: string;
  variant?: "solid" | "outline" | "light";
  type?: "button" | "submit";
  children: ReactNode;
}

export default function Button({ href, variant = "solid", type = "button", children }: Props) {
  const cls = `btn btn--${variant}`;
  return href ? (
    <SmartLink className={cls} href={href}>{children}</SmartLink>
  ) : (
    <button className={cls} type={type}>{children}</button>
  );
}
