import { GroupCardsSkeleton } from "../../Components/Skeleton";
import DashboardLayout from "../../Components/DashboardLayout";
import GroupCards from "./Components/GroupCards";
import { useAppSelector } from "../../hooks/reduxTypeScriptHooks";
import { selectUser } from "../authentication/userSlice";
import { useFetchUserGroupsQuery } from "../groupexpense/groupexpenseTableSlice";
import { useFetchRecentActivityQuery } from "../recentactivity/recentActivitySlice";
import BalanceSummaryAllGroups from "../balancesummary/Component/BalanceSummaryAllGroups";
import ExpenseList from "../../Components/ExpenseList";
import CreateGroupModal from "../Navigation/Components/CreateGroupModal";

function DashBoard() {
  const user = useAppSelector(selectUser);
  const {
    data: groups,
    isLoading,
    isError,
  } = useFetchUserGroupsQuery(user.email);
  const {
    data: activity,
    isLoading: activityLoading,
    isError: activityError,
  } = useFetchRecentActivityQuery(user.email);
  return (
    <DashboardLayout
      balance={<BalanceSummaryAllGroups overview />}
      groupCount={groups?.length}
      groups={
        isLoading ? (
          <GroupCardsSkeleton showBalanceLabel={false} />
        ) : isError ? (
          <p
            className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3"
            role="alert"
          >
            Unable to load your groups. Please try again later.
          </p>
        ) : !groups?.length ? (
          <div className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3">
            <h3>A fresh start for shared expenses</h3>
            <p>Create a group to split a trip, a home, or the everyday.</p>
            <CreateGroupModal />
          </div>
        ) : (
          <GroupCards groups={groups} compact showBalanceLabel={false} />
        )
      }
      activity={
        activityError && groups?.length ? (
          <p
            className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3"
            role="alert"
          >
            Unable to load activity. Please try again later.
          </p>
        ) : (
          <ExpenseList
            expenses={activity?.slice(0, 4) ?? []}
            showGroupName
            isLoading={activityLoading}
            emptyMessage="Your shared expenses will appear here."
            className=""
          />
        )
      }
    />
  );
}
export default DashBoard;
