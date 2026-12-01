import { Link } from "react-router-dom";
import PageHeader from "./PageHeader";
import {
  GroupCardsSkeleton,
  RowsSkeleton,
  LoadingSkeleton,
  Skeleton,
  BalanceGroupsSkeleton,
} from "./Skeleton";
import { Button } from "./ui/button";
import BalanceSummaryColumn from "../features/balancesummary/Component/BalanceSummaryColumn";
import GroupExpenseHeader from "../features/groupexpense/Components/GroupExpenseHeader";
import GroupContributionsCard from "../features/dashboard/Components/GroupContributionsCard";

function BalanceSummarySkeleton({ group = false }: { group?: boolean }) {
  return (
    <section className="net-balance-card">
      <div className="section-heading">
        <h2>Your Balance</h2>
      </div>
      {!group && (
        <p className="balance-breakdown-description">By group &amp; friend</p>
      )}
      <div className="balance-breakdown-list">
        <BalanceGroupsSkeleton groupCount={group ? 1 : 2} />
      </div>
    </section>
  );
}

export default function AppLoadingContent({ pathname }: { pathname: string }) {
  const dashboard = pathname === "/" || pathname === "/dashboard";
  const group = pathname.startsWith("/group/");
  let page;

  if (dashboard) {
    page = (
      <main className="w-full">
        <PageHeader currentPage="Dashboard" />
        <div className="dashboard-content">
          <div className="balance-overview">
            <BalanceSummarySkeleton />
          </div>
          <div className="dashboard-columns">
            <section className="dashboard-groups">
              <div className="section-heading">
                <h2>Active Groups</h2>
                <Link to="/groups">View all</Link>
              </div>
              <GroupCardsSkeleton showBalanceLabel={false} />
            </section>
            <section className="dashboard-activity">
              <div className="section-heading">
                <h2>Recent Activity</h2>
                <Link to="/recentactivity">View all</Link>
              </div>
              <div className="activity-card">
                <RowsSkeleton />
                <Link className="all-transactions-link" to="/recentactivity">
                  See all transactions <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  } else if (pathname === "/groups") {
    page = (
      <main className="groups-overview-page">
        <header className="groups-page-heading">
          <div>
            <h1>Groups</h1>
            <p>Your shared groups</p>
          </div>
          <button type="button" className="create-group-trigger" disabled>
            + <span>New Group</span>
          </button>
        </header>
        <GroupCardsSkeleton />
        <section className="new-group-card">
          <h3>A place for every shared expense</h3>
          <p>Trips, rent, dinners, and everything in between.</p>
          <button type="button" className="create-group-trigger" disabled>
            + <span>New Group</span>
          </button>
        </section>
        <div className="mobile-balance-summary mt-7">
          <BalanceSummarySkeleton />
        </div>
      </main>
    );
  } else if (pathname === "/profile") {
    page = (
      <section className="w-full">
        <h1 className="profile-page-title">Profile</h1>
        <form className="px-16">
          <p className="mt-4 font-medium">
            You can update your profile info here
          </p>
          <div className="mt-6">
            <p className="text-left text-lg">Username</p>
            <LoadingSkeleton label="Loading username…">
              <Skeleton className="skeleton-profile-input" />
            </LoadingSkeleton>
          </div>
          <div className="mt-4">
            <p className="text-left text-lg">Email</p>
            <LoadingSkeleton label="Loading email…">
              <Skeleton className="skeleton-profile-input" />
            </LoadingSkeleton>
          </div>
          <Button className="w-full mt-8" type="button" disabled>
            Save
          </Button>
        </form>
      </section>
    );
  } else if (group) {
    page = (
      <main className="group-expenses-page">
        <GroupExpenseHeader isLoading />
        <div className="group-contributions">
          <GroupContributionsCard
            groupName="Group contributions"
            contributions={[]}
            isLoading
          />
        </div>
        <div className="mobile-balance-summary">
          <BalanceSummarySkeleton group />
        </div>
        <section className="expense-list-section">
          <div className="section-heading">
            <h2>Expenses</h2>
          </div>
          <div className="expense-list">
            <RowsSkeleton />
          </div>
        </section>
      </main>
    );
  } else {
    page = (
      <main className="recent-activity-page">
        <header className="activity-page-heading">
          <h1>Recent Activity</h1>
          <p>A clear view of what’s been shared.</p>
        </header>
        <div className="expense-list">
          <RowsSkeleton />
        </div>
        <div className="mobile-balance-summary mt-7">
          <BalanceSummarySkeleton />
        </div>
      </main>
    );
  }

  return (
    <>
      <span role="status" className="sr-only">
        Loading your session…
      </span>
      {page}
      {!dashboard && (
        <BalanceSummaryColumn>
          <BalanceSummarySkeleton group={group} />
        </BalanceSummaryColumn>
      )}
    </>
  );
}
