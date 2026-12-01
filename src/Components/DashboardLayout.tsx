import SectionHeading from "./SectionHeading";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PageHeader from "./PageHeader";

export default function DashboardLayout({
  balance,
  groups,
  activity,
  groupCount,
}: {
  balance: ReactNode;
  groups: ReactNode;
  activity: ReactNode;
  groupCount?: number;
}) {
  return (
    <main className="w-full bg-primary">
      <PageHeader currentPage="Dashboard" />
      <div className="dashboard-content pt-3 min-[768px]:max-[1439px]:[&_.group-card-grid]:[grid-template-columns:1fr] max-[767px]:pt-0 min-[1024px]:flex-1 min-[1024px]:grid min-[1024px]:[grid-template-columns:minmax(0,_1fr)_var(--balance-column-width)] min-[1024px]:gap-[var(--app-column-gap)] min-[1024px]:[align-items:start] min-[1024px]:[&_>_.dashboard-columns]:contents min-[1024px]:[&_>_.balance-overview]:[grid-column:2] min-[1024px]:[&_>_.balance-overview]:[grid-row:1_/_span_2] min-[1024px]:[&_>_.balance-overview]:self-stretch min-[1024px]:[&_>_.balance-overview]:[border-left:1px_solid_transparent] min-[1024px]:[&_>_.balance-overview]:[padding:0_0_64px_24px] min-[1024px]:[&_>_.balance-overview]:mb-[-64px] min-[1024px]:[&_.net-balance-card]:sticky min-[1024px]:[&_.net-balance-card]:top-[100px] min-[1024px]:[&_.net-balance-card]:mb-0 min-[1024px]:[&_.dashboard-groups]:[grid-column:1] min-[1024px]:[&_.dashboard-groups]:[grid-row:1] min-[1024px]:[&_.dashboard-activity]:[grid-column:1] min-[1024px]:[&_.dashboard-activity]:[grid-row:2]">
        {balance}
        <div className="dashboard-columns grid [grid-template-columns:minmax(0,_1.2fr)_minmax(0,_1fr)] gap-8 [align-items:start] max-[1279px]:[grid-template-columns:1fr] max-[767px]:gap-7">
          <section id="active-groups" className="dashboard-groups">
            <SectionHeading>
              <h2>
                Active Groups{" "}
                {groupCount !== undefined && <span>{groupCount}</span>}
              </h2>
              <Link to="/groups">View all</Link>
            </SectionHeading>
            {groups}
          </section>
          <section className="dashboard-activity">
            <SectionHeading>
              <h2>Recent Activity</h2>
              <Link to="/recentactivity">View all</Link>
            </SectionHeading>
            <div className="activity-card bg-white rounded-[14px] py-2 px-3">
              {activity}
              <Link
                className="all-transactions-link flex items-center justify-center gap-2 p-2.5 [margin:8px_0_4px] rounded-[8px] text-[12px] text-[var(--accent)] bg-[#f7f8fa] [&:hover]:bg-[#edf5f1]"
                to="/recentactivity"
              >
                See all transactions <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
