import * as React from "react";

interface NoticeProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  marginBottom?: number;
}

export function Notice({
  title,
  children,
  className,
  marginBottom,
}: NoticeProps) {
  return (
    <div
      className={[
        "notice p-[20px] border border-line border-l-[5px] border-l-amber-400 rounded-[14px] bg-[#FFF6E5]",
        className,
        marginBottom ? `mb-${marginBottom * 4}` : undefined,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {title && <h2 className="mb-[0.35em] text-[1.125rem]">{title}</h2>}
      {children}
    </div>
  );
}
