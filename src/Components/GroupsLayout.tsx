import type { ReactNode } from "react";

export default function GroupsLayout({
  groups,
  balance,
  createGroup,
  description = "Your shared groups",
}: {
  groups: ReactNode;
  balance: ReactNode;
  createGroup: ReactNode;
  description?: string;
}) {
  return (
    <main className="groups-overview-page">
      <header className="groups-page-heading">
        <div>
          <h1>Groups</h1>
          <p>{description}</p>
        </div>
        {createGroup}
      </header>
      {groups}
      <section className="new-group-card">
        <h3>A place for every shared expense</h3>
        <p>Trips, rent, dinners, and everything in between.</p>
        {createGroup}
      </section>
      <div className="mobile-balance-summary mt-7">{balance}</div>
    </main>
  );
}
