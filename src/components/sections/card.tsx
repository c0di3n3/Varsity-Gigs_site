import * as React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  stepNum?: string | number;
}

export function Card({
  children,
  className,
  stepNum,
}: CardProps) {
  return (
    <div className={["card", className].filter(Boolean).join(" ")}>
      {stepNum && (
        <span className="step-num" aria-hidden="true">
          {stepNum}
        </span>
      )}
      {children}
    </div>
  );
}
