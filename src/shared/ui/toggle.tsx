"use client";

type ToggleProps = {
  on: boolean;
  onChange?: (next: boolean) => void;
  label: string;
};

export function Toggle({ on, onChange, label }: ToggleProps) {
  return (
    <div
      className="flex justify-between items-center"
      style={{ fontSize: 14 }}
    >
      <span>{label}</span>
      <button
        type="button"
        onClick={() => onChange?.(!on)}
        style={{
          width: 32,
          height: 18,
          borderRadius: 12,
          background: on ? "var(--ink)" : "var(--line)",
          position: "relative",
          transition: "background .15s",
          border: 0,
          padding: 0,
        }}
        aria-pressed={on}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: on ? 16 : 2,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: "var(--bg)",
            transition: "left .15s",
          }}
        />
      </button>
    </div>
  );
}
