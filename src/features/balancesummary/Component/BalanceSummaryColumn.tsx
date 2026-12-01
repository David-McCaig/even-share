import { ReactNode } from "react";
function BalanceSummaryColumn({ children }: { children: ReactNode }) {
  return (
    <aside className="balance-summary-column w-[var(--balance-column-width)] shrink-0 self-stretch relative [padding:92px_0_64px_24px] mb-[-64px] [border-left:1px_solid_#e2e5e9] [&_>_section]:sticky [&_>_section]:top-[100px] [&_.balance-list]:flex [&_.balance-list]:flex-col [&_.balance-groups_.friends-balances_>_.balance-list]:gap-4 max-[1024px]:hidden">
      {children}
    </aside>
  );
}
export default BalanceSummaryColumn;
