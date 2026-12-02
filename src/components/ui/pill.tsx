import * as React from "react";
import { cn } from "@/lib/utils";

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function Pill({ className, children, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-block mb-4 px-3 py-1 rounded-lg bg-amber/10 border border-amber/55 text-amber text-xs font-medium",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
