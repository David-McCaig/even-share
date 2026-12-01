import type { ReactNode } from "react";

export default function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="section-heading flex items-center justify-between gap-3 mb-[18px] [&_h2]:flex [&_h2]:items-center [&_h2]:gap-2 [&_h2]:text-[18px] [&_h2]:font-semibold [&_h2_>_span]:[font-family:'DM_Sans',_sans-serif] [&_h2_>_span]:bg-[#e8ebef] [&_h2_>_span]:rounded-full [&_h2_>_span]:py-0 [&_h2_>_span]:px-1.5 [&_h2_>_span]:text-[#52615e] [&_h2_>_span]:text-[11px] [&_h2_>_span]:tracking-[0] [&_h2_>_span]:font-normal [&_>_:is(a,_span)]:text-[var(--accent)] [&_>_:is(a,_span)]:text-[12px] [&_>_span]:text-[var(--muted)] max-[767px]:mb-3.5 max-[767px]:[&_h2]:text-[20px] max-[767px]:[&_>_span]:text-[10px]">
      {children}
    </div>
  );
}
