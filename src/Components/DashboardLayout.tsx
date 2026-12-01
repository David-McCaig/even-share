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
      <div className="dashboard-content">
        {balance}
        <div className="dashboard-columns">
          <section id="active-groups" className="dashboard-groups">
            <div className="section-heading">
              <h2>
                Active Groups{" "}
                {groupCount !== undefined && <span>{groupCount}</span>}
              </h2>
              <Link to="/groups">View all</Link>
            </div>
            {groups}
          </section>
          <section className="dashboard-activity">
            <div className="section-heading">
              <h2>Recent Activity</h2>
              <Link to="/recentactivity">View all</Link>
            </div>
            <div className="activity-card">
              {activity}
              <Link className="all-transactions-link" to="/recentactivity">
                See all transactions <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
