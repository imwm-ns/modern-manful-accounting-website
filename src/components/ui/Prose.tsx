import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Long-form content wrapper — styles headings, lists, links, quotes for MDX. */
export function Prose({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("prose max-w-none", className)}>{children}</div>;
}
