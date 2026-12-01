interface BalanceSummaryProps {
  userName: string;
  userAmount: number;
}

function BalanceSummaryCard({ userName, userAmount }: BalanceSummaryProps) {
  const youOwe = userName?.startsWith("You owe ");
  const settled = userAmount === 0;
  const person = youOwe
    ? userName.slice(8)
    : userName.endsWith(" owes You")
      ? userName.slice(0, -9)
      : userName;
  const initials = person
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("");
  return (
    <article className="balance-row flex items-center gap-3 py-3.5 px-0 [&_>_strong]:text-[15px] [&_>_strong]:font-semibold [&_>_strong]:whitespace-nowrap max-[767px]:py-3 max-[767px]:px-0">
      <span
        className={`balance-avatar inline-flex items-center justify-center shrink-0 w-9 h-9 rounded-full bg-[#e9eee9] text-[#2f6657] font-medium uppercase [&.warm]:bg-[#fae9e0] [&.warm]:text-[#924628] ${youOwe ? "warm" : ""}`}
        aria-hidden="true"
      >
        {settled ? "✓" : initials}
      </span>
      <span className="balance-person flex-1 min-w-0 text-[13px] [overflow-wrap:anywhere]">
        <span>{settled ? "Settled up" : person}</span>
        {!settled && (
          <small
            className={
              youOwe
                ? "balance-negative text-[var(--negative)]"
                : "balance-positive text-[var(--positive)]"
            }
          >
            {youOwe ? "you owe" : "owes you"}
          </small>
        )}
      </span>
      {!settled && (
        <strong
          className={
            youOwe
              ? "balance-negative text-[var(--negative)]"
              : "balance-positive text-[var(--positive)]"
          }
        >
          {youOwe ? "−" : "+"}${userAmount.toFixed(2)}
        </strong>
      )}
    </article>
  );
}
export default BalanceSummaryCard;
