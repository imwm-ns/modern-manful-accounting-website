import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Big number + caption. Used in hero panel, about page, pricing. */
export function Stat({
  value,
  label,
  className,
}: {
  value: ReactNode;
  label: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl bg-ink-50 p-4", className)}>
      <p className="text-2xl font-bold text-brand-700 sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs leading-snug text-ink-500">{label}</p>
    </div>
  );
}
