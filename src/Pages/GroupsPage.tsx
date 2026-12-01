import GroupsLayout from "../Components/GroupsLayout";
import { GroupCardsSkeleton } from "../Components/Skeleton";
import { useAppSelector } from "../hooks/reduxTypeScriptHooks";
import { selectUser } from "../features/authentication/userSlice";
import { useFetchUserGroupsQuery } from "../features/groupexpense/groupexpenseTableSlice";
import GroupCards from "../features/dashboard/Components/GroupCards";
import CreateGroupModal from "../features/Navigation/Components/CreateGroupModal";
import BalanceSummary from "../features/balancesummary";

function GroupsPage() {
  const user = useAppSelector(selectUser);
  const {
    data: groups,
    isLoading,
    isError,
  } = useFetchUserGroupsQuery(user.email);
  return (
    <GroupsLayout
      description={
        isLoading
          ? "Your shared groups"
          : `You are part of ${groups?.length ?? 0} groups`
      }
      createGroup={<CreateGroupModal />}
      balance={<BalanceSummary />}
      groups={
        isLoading ? (
          <GroupCardsSkeleton />
        ) : isError ? (
          <p
            className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3"
            role="alert"
          >
            Unable to load your groups. Please try again later.
          </p>
        ) : groups?.length ? (
          <GroupCards groups={groups} compact />
        ) : (
          <div className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3">
            Create your first group to start sharing expenses.
          </div>
        )
      }
    />
  );
}
export default GroupsPage;
