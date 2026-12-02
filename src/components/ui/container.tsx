import * as React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div className={["w-full max-w-[1120px] mx-auto px-5", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}