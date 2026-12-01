import { BarChart3 } from "lucide-react";

/** The same icon, typography, and colours as the app navigation. */
export default function EvenShareLogo() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        color: "inherit",
        fontFamily: '"Manrope", sans-serif',
        fontSize: "inherit",
        fontWeight: 600,
        letterSpacing: "-0.06em",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <BarChart3
        size="1.125em"
        strokeWidth={1.7}
        style={{ color: "#6b9f8e", flexShrink: 0 }}
        aria-hidden="true"
      />
      <span>evenshare</span>
    </span>
  );
}
