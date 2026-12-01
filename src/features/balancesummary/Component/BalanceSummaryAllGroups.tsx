import SectionHeading from "../../../Components/SectionHeading";
import { BalanceGroupsSkeleton } from "../../../Components/Skeleton";
import { useCalculateAllBalanceSummary } from "../hooks/useCalculateAllBalanceSummary";
import type { BalanceSummary } from "../../../types";
import BalanceGroup from "./BalanceGroup";

function BalanceSummaryAllGroups({ overview = false }: { overview?: boolean }) {
  const { allBalanceSummary, balanceErrors, pendingGroups, groupsLoading } =
    useCalculateAllBalanceSummary();
  const isLoading = groupsLoading || pendingGroups.length > 0;
  const grouped = allBalanceSummary.reduce<Record<string, BalanceSummary[]>>(
    (groups, balance) => {
      const key =
        balance.sourceGroupId || balance.groupName || "Shared balances";
      (groups[key] ??= []).push(balance);
      return groups;
    },
    {},
  );

  return (
    <div
      className={
        overview ? "balance-overview mb-10 max-[767px]:mb-7" : "balance-groups"
      }
    >
      <section className="net-balance-card max-[767px]:mb-7">
        <SectionHeading>
          <h2>Your Balance</h2>
        </SectionHeading>
        <p className="balance-breakdown-description mt-[-10px] text-[var(--muted)] text-[12px]">
          By group &amp; friend
        </p>
        <div className="balance-breakdown-list flex flex-col gap-7 mt-6">
          {isLoading ? (
            <BalanceGroupsSkeleton />
          ) : (
            <>
              {Object.entries(grouped).map(([id, balances]) => (
                <BalanceGroup
                  key={id}
                  name={balances[0].groupName || "Shared balances"}
                  balances={balances}
                />
              ))}
              {Object.entries(balanceErrors).map(([id, error]) => (
                <p key={id} role="alert">
                  {error}
                </p>
              ))}
              {!allBalanceSummary.length &&
                !Object.keys(balanceErrors).length && (
                  <p className="balance-neutral text-[var(--muted)]">
                    No shared balances yet.
                  </p>
                )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
export default BalanceSummaryAllGroups;
