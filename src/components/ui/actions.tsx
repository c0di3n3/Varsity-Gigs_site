import * as React from "react";
import { cn } from "@/lib/utils";

export interface ActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  mt?: number;
}

export function Actions({ className, children, mt = 6, ...props }: ActionsProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-3 mt-6", className)}
      style={{ marginTop: mt * 4 }}
      {...props}
    >
      {children}
    </div>
  );
}