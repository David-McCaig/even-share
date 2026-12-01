import SectionHeading from "../../../Components/SectionHeading";
import { BalanceGroupsSkeleton } from "../../../Components/Skeleton";
import { useCalculateBalanceSummary } from "../hooks/useCalculateBalanceSummary";
import { useAppSelector } from "../../../hooks/reduxTypeScriptHooks";
import BalanceGroup from "./BalanceGroup";
import { selectUser } from "../../authentication/userSlice";
import { useFetchUserGroupsQuery } from "../../groupexpense/groupexpenseTableSlice";
import { useFetchExpensesForBalanceSummaryGroupQuery } from "../balanceSummarySlice";

function BalanceSummaryGroup() {
  const { groupId } = useAppSelector((state) => state.groupId.groupId);
  const { balanceArray, balanceError, isLoading } =
    useCalculateBalanceSummary(groupId);
  const { isError } = useFetchExpensesForBalanceSummaryGroupQuery(groupId);
  const user = useAppSelector(selectUser);
  const { data: groups } = useFetchUserGroupsQuery(user.email);
  const name =
    groups?.find((group) => group.id === groupId)?.user_group_name ||
    "This group";

  return (
    <article className="group-balance-summary">
      <SectionHeading>
        <h2>Your Balance</h2>
      </SectionHeading>
      <div className="balance-breakdown-list flex flex-col gap-7 mt-6">
        {balanceError || isError ? (
          <p role="alert">{balanceError || "Unavailable"}</p>
        ) : isLoading ? (
          <BalanceGroupsSkeleton groupCount={1} />
        ) : (
          <BalanceGroup name={name} balances={balanceArray} />
        )}
      </div>
    </article>
  );
}

export default BalanceSummaryGroup;
