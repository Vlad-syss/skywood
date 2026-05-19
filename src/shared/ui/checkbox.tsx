"use client";

type CheckboxProps = {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  label?: React.ReactNode;
};

export function Checkbox({ checked = false, onChange, label }: CheckboxProps) {
  return (
    <label
      className="flex items-start gap-2.5 cursor-pointer"
      style={{ fontSize: 13, color: "var(--ink-2)" }}
    >
      <button
        type="button"
        onClick={() => onChange?.(!checked)}
        style={{
          width: 14,
          height: 14,
          marginTop: 3,
          flexShrink: 0,
          border: "1.4px solid var(--ink)",
          background: checked ? "var(--ink)" : "transparent",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        }}
        aria-checked={checked}
        role="checkbox"
      >
        {checked && (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="var(--bg)" strokeWidth="1.5">
            <path d="M1.5 4l2 2 3-4" />
          </svg>
        )}
      </button>
      {label && <span>{label}</span>}
    </label>
  );
}
