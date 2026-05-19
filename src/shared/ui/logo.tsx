type LogoProps = {
  size?: number;
  dark?: boolean;
  withTag?: boolean;
};

export function Logo({ size = 22, dark = false, withTag = true }: LogoProps) {
  const color = dark ? "#faf8f3" : "#1a1612";
  return (
    <div
      style={{ display: "flex", alignItems: "baseline", gap: 10, color, lineHeight: 1 }}
    >
      <span
        className="font-serif italic"
        style={{ fontSize: size, letterSpacing: "0.06em" }}
      >
        Skywood
      </span>
      {withTag && (
        <span
          className="font-mono uppercase opacity-60"
          style={{ fontSize: size * 0.42, letterSpacing: "0.22em" }}
        >
          · woodcraft
        </span>
      )}
    </div>
  );
}
