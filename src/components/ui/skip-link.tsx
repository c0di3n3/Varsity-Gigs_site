import * as React from "react";

export function SkipLink() {
  return (
    <a
      className="skip-link absolute left-[12px] top-[-60px] z-100 bg-amber-400 text-teal-dark font-semibold px-[10px] py-[10px] rounded-[8px] text-decoration-none focus:top-[12px]"
      href="#main"
    >
      Skip to content
    </a>
  );
}
