import * as React from "react";

interface CardGridProps {
  children: React.ReactNode;
  className?: string;
  cols?: "2" | "3";
}

export function CardGrid({ children, className, cols = "3" }: CardGridProps) {
  return (
    <div
      className={[
        "grid",
        cols === "3" ? "grid-3" : "grid-2",
        className,
      ].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}