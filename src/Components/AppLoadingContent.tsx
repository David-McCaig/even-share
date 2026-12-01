import RecentActivityLayout from "./RecentActivityLayout";
import GroupExpenseLayout from "./GroupExpenseLayout";
import DashboardLayout from "./DashboardLayout";
import GroupsLayout from "./GroupsLayout";
import {
  GroupCardsSkeleton,
  RowsSkeleton,
  LoadingSkeleton,
  BalanceGroupsSkeleton,
} from "./Skeleton";
import { Skeleton } from "./ui/skeleton";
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
      <DashboardLayout
        balance={
          <div className="balance-overview">
            <BalanceSummarySkeleton />
          </div>
        }
        groups={<GroupCardsSkeleton showBalanceLabel={false} />}
        activity={<RowsSkeleton />}
      />
    );
  } else if (pathname === "/groups") {
    page = (
      <GroupsLayout
        createGroup={
          <button type="button" className="create-group-trigger" disabled>
            + <span>New Group</span>
          </button>
        }
        groups={<GroupCardsSkeleton />}
        balance={<BalanceSummarySkeleton />}
      />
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
              <Skeleton className="mt-1 h-10 w-full" />
            </LoadingSkeleton>
          </div>
          <div className="mt-4">
            <p className="text-left text-lg">Email</p>
            <LoadingSkeleton label="Loading email…">
              <Skeleton className="mt-1 h-10 w-full" />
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
      <GroupExpenseLayout
        header={<GroupExpenseHeader isLoading />}
        contributions={
          <GroupContributionsCard
            groupName="Group contributions"
            contributions={[]}
            isLoading
          />
        }
        balance={<BalanceSummarySkeleton group />}
        expenses={
          <div className="expense-list">
            <RowsSkeleton />
          </div>
        }
      />
    );
  } else {
    page = (
      <RecentActivityLayout
        expenses={
          <div className="expense-list">
            <RowsSkeleton />
          </div>
        }
        balance={<BalanceSummarySkeleton />}
      />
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
