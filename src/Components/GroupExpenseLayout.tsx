import SectionHeading from "./SectionHeading";
import type { ReactNode } from "react";

export default function GroupExpenseLayout({
  header,
  contributions,
  balance,
  expenses,
}: {
  header: ReactNode;
  contributions: ReactNode;
  balance: ReactNode;
  expenses: ReactNode;
}) {
  return (
    <article className="w-full group-expenses-page [&_>_.page-topbar]:mb-4">
      {header}
      {contributions && (
        <div className="group-contributions mb-8 [&_.group-card-footer]:hidden [&_.contribution-heading_>_span]:hidden">
          {contributions}
        </div>
      )}
      <div className="mobile-balance-summary hidden max-[1024px]:block max-[1024px]:mb-7 max-[1024px]:[&_.balance-list]:[grid-template-columns:1fr]">
        {balance}
      </div>
      <section className="expense-list-section">
        <SectionHeading>
          <h2>Expenses</h2>
        </SectionHeading>
        {expenses}
      </section>
    </article>
  );
}
