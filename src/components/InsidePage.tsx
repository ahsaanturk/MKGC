import type { ReactNode, CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "@/app/interior.css";

export default function InsidePage({ kind, children, style }: {
  kind: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return <div className={"mk-interior mk-" + kind} style={style}>{children}</div>;
}

export function PageLink({ href, children, secondary = false }: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return <Link className={secondary ? "mk-action mk-action-secondary" : "mk-action"} href={href}>
    {children}<ArrowUpRight size={16} aria-hidden="true" />
  </Link>;
}

export function inquiryLink(division: string, subject: string) {
  return "/contact?" + new URLSearchParams({ division, subject }).toString();
}
