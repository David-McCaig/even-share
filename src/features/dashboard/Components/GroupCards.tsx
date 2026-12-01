import { PersonalBalanceSkeleton } from "../../../Components/Skeleton";
import { Link } from "react-router-dom";
import { useCreateDataStructureForUserTotals } from "../hooks/useCreateDataStructureForUserTotals";
import GroupContributionsCard from "./GroupContributionsCard";
import { useCalculateBalanceSummary } from "../../balancesummary/hooks/useCalculateBalanceSummary";
import { useFetchExpensesForBalanceSummaryGroupQuery } from "../../balancesummary/balanceSummarySlice";
import { getPersonalBalance } from "../../../utils/utils";
import type { UserGroup } from "../../../types";
import BalanceTotals from "../../balancesummary/Component/BalanceTotals";

function GroupCards({
  groups,
  compact = false,
  showBalanceLabel = true,
}: {
  groups: UserGroup[];
  compact?: boolean;
  showBalanceLabel?: boolean;
}) {
  const { totalUserExpensesData } = useCreateDataStructureForUserTotals();
  return (
    <div className="group-card-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-3.5 max-[767px]:[grid-template-columns:1fr] max-[767px]:gap-3">
      {groups.map((group) => {
        const contributions = totalUserExpensesData.find(
          (data) => data.id === group.id,
        );
        return (
          <Link
            key={group.id}
            to={`/group/${group.id}`}
            className="group-card-link block rounded-[14px] [&:hover_.contribution-card]:[box-shadow:0_4px_20px_-2px_rgb(15_23_42_/_7%)]"
          >
            <GroupContributionsCard
              isLoading={contributions?.isLoading ?? true}
              compact={compact}
              personalBalance={
                <PersonalBalance
                  groupId={group.id}
                  showLabel={showBalanceLabel}
                />
              }
              subtitle={`${group.user_group_email?.length ?? 0} members`}
              groupName={group.user_group_name}
              contributions={
                contributions?.user_group_totals.map((data) => ({
                  name: data.user_expense_name,
                  amount: data.user_expense_amount,
                })) ?? []
              }
            />
          </Link>
        );
      })}
    </div>
  );
}
function PersonalBalance({
  groupId,
  showLabel,
}: {
  groupId: string;
  showLabel: boolean;
}) {
  const { balanceArray, balanceError, isLoading } =
    useCalculateBalanceSummary(groupId);
  const { isError } = useFetchExpensesForBalanceSummaryGroupQuery(groupId);
  const { owed, owing } = getPersonalBalance(balanceArray);
  return (
    <div className="group-personal-balance flex flex-col gap-2.5 p-3 mt-4 rounded-[8px] bg-[#f7f8fa] text-[12px] [&_>_span]:text-[var(--muted)]">
      {showLabel && <span>Your Balance</span>}
      {balanceError || isError ? (
        <span role="alert">{balanceError || "Unavailable"}</span>
      ) : isLoading ? (
        <PersonalBalanceSkeleton />
      ) : (
        <BalanceTotals owed={owed} owing={owing} />
      )}
    </div>
  );
}
export default GroupCards;
