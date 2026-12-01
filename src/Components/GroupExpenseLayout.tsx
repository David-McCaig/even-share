import type { ReactNode } from "react";

export default function GroupExpenseLayout({
  header,
  contributions,
  balance,
  expenses,
  pagination,
}: {
  header: ReactNode;
  contributions: ReactNode;
  balance: ReactNode;
  expenses: ReactNode;
  pagination?: ReactNode;
}) {
  return (
    <article className="w-full group-expenses-page">
      {header}
      {contributions && (
        <div className="group-contributions">{contributions}</div>
      )}
      <div className="mobile-balance-summary">{balance}</div>
      <section className="expense-list-section">
        <div className="section-heading">
          <h2>Expenses</h2>
        </div>
        {expenses}
      </section>
      {pagination}
    </article>
  );
}
