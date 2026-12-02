import React from "react";

interface Step {
  num: string | number;
  title: React.ReactNode;
  description: React.ReactNode;
}

interface StepsProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  steps: Step[];
}

export function Steps({ eyebrow, title, subtitle, steps }: StepsProps) {
  return (
    <div className="wrap">
      <div className="section-head mb-[32px]">
        {eyebrow && <span className="eyebrow block mb-[8px] text-[0.8125rem] font-semibold tracking-wider uppercase text-teal">{eyebrow}</span>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <ol className="steps list-none m-0 p-0 grid gap-[20px]">
        {steps.map((step) => (
          <li key={String(step.num)} className="flex gap-[14px] items-start">
            <span className="step-num inline-flex items-center justify-center min-w-[40px] h-[40px] rounded-full bg-amber-400 text-teal-dark font-bold text-[0.9375rem] shrink-0" aria-hidden="true">{step.num}</span>
            <div>
              <h3 className="mb-[0.2em] text-[1.125rem] font-semibold">{step.title}</h3>
              <p className="m-0 text-[0.9375rem] text-ink-soft">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
