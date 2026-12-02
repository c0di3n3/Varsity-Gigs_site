import * as React from "react";

interface SectionHeadProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
}

export function SectionHead({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadProps) {
  return (
    <div className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {id && eyebrow ? (
        <h2 id={id}>{title}</h2>
      ) : (
        <h2>{title}</h2>
      )}
      {description && <p>{description}</p>}
    </div>
  );
}
