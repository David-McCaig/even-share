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
    <main className="groups-overview-page [&_.group-card-grid]:gap-5">
      <header className="groups-page-heading flex justify-between items-center gap-4 [margin:0_0_32px] [&_h1]:text-[32px] [&_h1]:leading-[1.25] [&_h1]:font-semibold [&_h1]:m-0 [&_p]:text-[var(--muted)] [&_p]:text-[13px] [&_p]:mt-2 [&_>_.create-group-trigger]:text-[white] [&_>_.create-group-trigger]:bg-[var(--accent)] [&_>_.create-group-trigger]:rounded-[12px] [&_>_.create-group-trigger]:py-2.5 [&_>_.create-group-trigger]:px-4 [&_>_.create-group-trigger]:whitespace-nowrap max-[767px]:[&_h1]:text-[28px]">
        <div>
          <h1>Groups</h1>
          <p>{description}</p>
        </div>
        {createGroup}
      </header>
      {groups}
      <section className="new-group-card text-center [border:1px_dashed_#d8e0dd] rounded-[14px] mt-6 py-9 px-5 [&_h3]:text-[20px] [&_h3]:font-medium [&_p]:text-[var(--muted)] [&_p]:[margin:6px_0_12px] [&_p]:text-[13px]">
        <h3>A place for every shared expense</h3>
        <p>Trips, rent, dinners, and everything in between.</p>
        {createGroup}
      </section>
      <div className="mobile-balance-summary hidden max-[1024px]:block max-[1024px]:mb-7 max-[1024px]:[&_.balance-list]:[grid-template-columns:1fr] mt-7">
        {balance}
      </div>
    </main>
  );
}
