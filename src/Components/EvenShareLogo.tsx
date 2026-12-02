import { BarChart3 } from "lucide-react";

/** The same icon, typography, and colours as the app navigation. */
export default function EvenShareLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-inherit font-['Manrope',sans-serif] text-[inherit] font-semibold tracking-[-0.06em] leading-none whitespace-nowrap">
      <BarChart3
        size="1.125em"
        strokeWidth={1.7}
        className="text-[#6b9f8e] shrink-0"
        aria-hidden="true"
      />
      <span>evenshare</span>
    </span>
  );
}
