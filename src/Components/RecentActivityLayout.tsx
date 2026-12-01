import type { ReactNode } from "react";

export default function RecentActivityLayout({
  expenses,
  balance,
}: {
  expenses: ReactNode;
  balance: ReactNode;
}) {
  return (
    <section className="w-full recent-activity-page max-[767px]:[:is(&,_.dashboard-activity)_.expense-group-meta]:hidden max-[767px]:[:is(&,_.dashboard-activity)_.expense-description_p]:whitespace-nowrap max-[767px]:[:is(&,_.dashboard-activity)_.expense-description_p]:overflow-hidden max-[767px]:[:is(&,_.dashboard-activity)_.expense-description_p]:text-ellipsis">
      <header className="activity-page-heading [margin:0_0_32px] [&_h1]:text-[32px] [&_h1]:leading-[1.25] [&_h1]:font-semibold [&_h1]:m-0 [&_>_p:last-child]:mt-2 [&_>_p:last-child]:text-[var(--muted)] [&_>_p:last-child]:text-[13px] max-[767px]:[&_h1]:text-[28px]">
        <h1>Recent Activity</h1>
        <p>A clear view of what’s been shared.</p>
      </header>
      {expenses}
      <div className="mobile-balance-summary hidden max-[1024px]:block max-[1024px]:mb-7 max-[1024px]:[&_.balance-list]:[grid-template-columns:1fr] mt-7">
        {balance}
      </div>
      <div className="h-4" />
    </section>
  );
}
