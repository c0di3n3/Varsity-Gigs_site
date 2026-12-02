import * as React from "react";

interface PromiseItemProps {
  label: string;
  description: React.ReactNode;
}

export function PromiseItem({ label, description }: PromiseItemProps) {
  return (
    <li>
      <strong>{label}.</strong> {description}
    </li>
  );
}
