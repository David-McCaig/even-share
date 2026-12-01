import type { ReactNode } from "react";

export default function RecentActivityLayout({
  expenses,
  balance,
}: {
  expenses: ReactNode;
  balance: ReactNode;
}) {
  return (
    <section className="w-full recent-activity-page">
      <header className="activity-page-heading">
        <h1>Recent Activity</h1>
        <p>A clear view of what’s been shared.</p>
      </header>
      {expenses}
      <div className="mobile-balance-summary mt-7">{balance}</div>
      <div className="h-4" />
    </section>
  );
}
