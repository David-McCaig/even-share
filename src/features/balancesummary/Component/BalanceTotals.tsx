function BalanceTotals({
  owed,
  owing,
  showZeroBalances = false,
}: {
  owed: number;
  owing: number;
  showZeroBalances?: boolean;
}) {
  if (owed === 0 && owing === 0)
    return <p className="balance-neutral text-[var(--muted)]">Settled up</p>;

  return (
    <dl className="balance-totals flex flex-col gap-3 w-full [&_>_div]:flex [&_>_div]:items-baseline [&_>_div]:justify-between [&_>_div]:flex-wrap [&_>_div]:gap-[4px_12px] [&_dt]:text-[#52615e] [&_dt]:text-[13px] [&_dd]:text-[18px] [&_dd]:font-semibold [&_dd]:tracking-[-0.03em]">
      {(owed > 0 || showZeroBalances) && (
        <div>
          <dt>You’re owed</dt>
          <dd
            className={
              owed > 0
                ? "balance-positive text-[var(--positive)]"
                : "balance-neutral text-[var(--muted)]"
            }
          >
            ${owed.toFixed(2)}
          </dd>
        </div>
      )}
      {(owing > 0 || showZeroBalances) && (
        <div>
          <dt>You owe</dt>
          <dd
            className={
              owing > 0
                ? "balance-negative text-[var(--negative)]"
                : "balance-neutral text-[var(--muted)]"
            }
          >
            ${owing.toFixed(2)}
          </dd>
        </div>
      )}
    </dl>
  );
}

export default BalanceTotals;
