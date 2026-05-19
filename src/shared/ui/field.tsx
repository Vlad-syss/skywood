"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, error, ...rest },
  ref,
) {
  return (
    <label className="flex flex-col gap-1.5">
      <span
        className="mono uppercase"
        style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}
      >
        {label}
      </span>
      <input ref={ref} className="field-underline" {...rest} />
      {error && (
        <span style={{ color: "var(--warn)", fontSize: 11 }}>{error}</span>
      )}
    </label>
  );
});
