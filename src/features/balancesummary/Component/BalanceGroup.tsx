import type { BalanceSummary } from "../../../types";
import { getPersonalBalance } from "../../../utils/utils";
import BalanceSummaryCard from "./BalanceSummaryCard";

function BalanceGroup({
  name,
  balances,
}: {
  name: string;
  balances: BalanceSummary[];
}) {
  const { net } = getPersonalBalance(balances);
  const outstanding = balances.filter(
    (balance) =>
      balance.userNumber > 0 &&
      (balance.userString.startsWith("You owe ") ||
        balance.userString.endsWith(" owes You")),
  );
  return (
    <section className="balance-breakdown-group [&_.balance-row]:gap-3 [&_.balance-row]:p-4 [&_.balance-row]:bg-white [&_.balance-row]:[border:1px_solid_#d8e1ea] [&_.balance-row]:rounded-[12px] [&_.balance-row]:[box-shadow:0_2px_3px_rgb(15_23_42_/_3%)] [&_.balance-row_+_.balance-row]:mt-3 [&_.balance-avatar]:w-9 [&_.balance-avatar]:h-9 [&_.balance-avatar]:text-[12px] [&_.balance-person]:flex [&_.balance-person]:flex-col [&_.balance-person]:gap-[3px] [&_.balance-person]:text-[13px] [&_.balance-person]:font-medium [&_.balance-person_small]:text-[11px] [&_.balance-person_small]:font-medium [&_.balance-row_>_strong]:text-[18px] [&_.balance-row_>_strong]:tracking-[-0.03em]">
      <div className="balance-breakdown-heading flex items-baseline justify-between gap-3 mb-3 [&_h3]:[font-family:'DM_Sans',_sans-serif] [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:tracking-[0] [&_h3]:[overflow-wrap:anywhere] [&_>_span]:shrink-0 [&_>_span]:text-[12px] [&_>_span]:font-medium">
        <h3>{name}</h3>
        <span
          className={
            net > 0
              ? "balance-positive text-[var(--positive)]"
              : net < 0
                ? "balance-negative text-[var(--negative)]"
                : "balance-neutral text-[var(--muted)]"
          }
        >
          {!outstanding.length
            ? "Settled up"
            : `${net > 0 ? "+" : net < 0 ? "−" : ""}$${Math.abs(net).toFixed(2)}`}
        </span>
      </div>
      {outstanding.map((balance, index) => (
        <BalanceSummaryCard
          key={`${balance.userString}-${index}`}
          userName={balance.userString}
          userAmount={balance.userNumber}
        />
      ))}
    </section>
  );
}

export default BalanceGroup;
