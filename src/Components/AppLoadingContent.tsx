import SectionHeading from "./SectionHeading";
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
    <section className="net-balance-card max-[767px]:mb-7">
      <SectionHeading>
        <h2>Your Balance</h2>
      </SectionHeading>
      {!group && (
        <p className="balance-breakdown-description mt-[-10px] text-[var(--muted)] text-[12px]">
          By group &amp; friend
        </p>
      )}
      <div className="balance-breakdown-list flex flex-col gap-7 mt-6">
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
          <div className="balance-overview mb-10 max-[767px]:mb-7">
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
          <button
            type="button"
            className="create-group-trigger inline-flex items-center justify-center gap-1.5 text-[var(--accent)] font-medium text-[12px] py-2 px-2.5 rounded-[8px] [&:hover]:bg-[#eaf5f1]"
            disabled
          >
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
        <h1 className="profile-page-title text-[32px] leading-[1.25] font-semibold m-0 mb-8 max-[767px]:text-[28px]">
          Profile
        </h1>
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
          <div className="expense-list bg-white rounded-[14px] py-2 px-3">
            <RowsSkeleton />
          </div>
        }
      />
    );
  } else {
    page = (
      <RecentActivityLayout
        expenses={
          <div className="expense-list bg-white rounded-[14px] py-2 px-3">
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
