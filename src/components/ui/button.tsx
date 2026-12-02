"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "default" | "small";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary: "bg-amber text-teal-dark border-transparent hover:bg-amber-dark",
      ghost:
        "border-white/55 text-white border-transparent hover:border-white hover:bg-white/8",
      outline: "border-teal text-teal hover:bg-teal hover:text-white",
    };

    const sizes = {
      default: "min-h-[48px] px-6 py-3 text-base",
      small: "min-h-[42px] px-4 py-2 text-sm",
    };

    const buttonClass = cn(
      "inline-flex items-center justify-center gap-2 border-2 border rounded-full font-semibold line-height-1.2 text-center cursor-pointer transition-all duration-150 ease-out hover:-translate-y-1",
      variants[variant],
      sizes[size],
      className,
    );

    if (asChild) {
      const child = React.Children.only(children);

      if (!React.isValidElement(child)) {
        throw new Error("Button with asChild requires a valid React element.");
      }

      return React.cloneElement(child as React.ReactElement<any>, {
        ...props,
        ...child.props,
        className: cn(buttonClass, child.props.className),
        ref,
      });
    }

    return (
      <button ref={ref} type="button" className={buttonClass} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
