import * as React from "react";

interface SplitSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function SplitSection({ children, className }: SplitSectionProps) {
  return (
    <div className={["wrap split", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
