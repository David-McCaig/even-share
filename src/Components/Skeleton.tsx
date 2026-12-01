import type { ReactNode } from "react";
import { Skeleton } from "./ui/skeleton";
import GroupCardLayout from "../features/dashboard/Components/GroupCardLayout";

export function LoadingSkeleton({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

export function RowsSkeleton({
  label = "Loading expenses…",
  count = 4,
}: {
  label?: string;
  count?: number;
}) {
  return (
    <LoadingSkeleton label={label}>
      {Array.from({ length: count }, (_, index) => (
        <div
          className="flex min-h-[82px] items-center gap-3 px-2 py-[18px]"
          key={index}
        >
          <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1">
            <Skeleton className="h-[18px] w-[65%] max-w-[220px]" />
            <Skeleton className="mt-2.5 h-3 w-[45%] max-w-[150px]" />
          </div>
          <Skeleton className="h-5 w-14 shrink-0" />
        </div>
      ))}
    </LoadingSkeleton>
  );
}

export function ContributionDetailsSkeleton({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <>
      <div className="contribution-bar flex gap-0.5 h-[5px] rounded-[99px] overflow-hidden bg-[#e2e5e9] [&_>_span]:min-w-0">
        <Skeleton className="h-full w-full" />
      </div>
      <div className="contribution-legend flex flex-wrap gap-[5px_12px] mt-2.5 text-[12px] text-[#52615e] [&_>_span]:inline-flex [&_>_span]:items-center [&_>_span]:gap-1 [&_>_span]:[overflow-wrap:anywhere] [&_i]:h-1.5 [&_i]:w-1.5 [&_i]:rounded-full [&_i]:shrink-0 max-[767px]:text-[11px]">
        {[0, 1, 2].map((index) => (
          <span key={index}>
            <i>
              <Skeleton className="h-full w-full rounded-full" />
            </i>
            <span
              className={
                compact
                  ? "contribution-member flex min-w-0 flex-col leading-[1.4] [&>span]:[clip-path:inset(20%_0_round_3px)]"
                  : "inline-flex min-h-[1.5em] items-center gap-1 [&>span]:h-3 [&>span:first-child]:w-8 [&>span:last-child]:w-10"
              }
            >
              <Skeleton
                className={`h-[1.4em] w-[42px] max-w-full ${compact ? ["", "md:w-[34px]", "md:w-[38px]"][index] : ""}`}
              />
              <Skeleton className="h-[1.4em] w-12 max-w-full" />
            </span>
          </span>
        ))}
      </div>
    </>
  );
}

export function PersonalBalanceSkeleton() {
  return (
    <LoadingSkeleton label="Loading your balance…">
      <dl className="balance-totals flex flex-col gap-3 w-full [&_>_div]:flex [&_>_div]:items-baseline [&_>_div]:justify-between [&_>_div]:flex-wrap [&_>_div]:gap-[4px_12px] [&_dt]:text-[#52615e] [&_dt]:text-[13px] [&_dd]:text-[18px] [&_dd]:font-semibold [&_dd]:tracking-[-0.03em]">
        <div>
          <dt>
            <Skeleton className="h-[1.5em] w-[72px] [clip-path:inset(20%_0_round_3px)]" />
          </dt>
          <dd>
            <Skeleton className="h-[1.5em] w-[72px] [clip-path:inset(20%_0_round_3px)]" />
          </dd>
        </div>
      </dl>
    </LoadingSkeleton>
  );
}

export function GroupCardsSkeleton({
  showBalanceLabel = true,
}: {
  showBalanceLabel?: boolean;
}) {
  return (
    <LoadingSkeleton label="Loading your groups…">
      <div className="group-card-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-3.5 max-[767px]:[grid-template-columns:1fr] max-[767px]:gap-3">
        {[0, 1].map((index) => (
          <GroupCardLayout
            key={index}
            compact
            titleClassName="flex h-[1.5em] w-3/5 items-center md:max-w-[180px]"
            title={<Skeleton className="h-[18px] w-full" />}
            icon={<Skeleton className="h-[18px] w-[18px] shrink-0" />}
            subtitle={
              <Skeleton className="h-[1.5em] w-[70px] [clip-path:inset(20%_0_round_3px)]" />
            }
            personalBalance={
              <div className="group-personal-balance flex flex-col gap-2.5 p-3 mt-4 rounded-[8px] bg-[#f7f8fa] text-[12px] [&_>_span]:text-[var(--muted)]">
                {showBalanceLabel && <span>Your Balance</span>}
                <PersonalBalanceSkeleton />
              </div>
            }
          >
            <ContributionDetailsSkeleton compact />
          </GroupCardLayout>
        ))}
      </div>
    </LoadingSkeleton>
  );
}

export function BalanceGroupsSkeleton({
  groupCount = 2,
}: {
  groupCount?: number;
}) {
  return (
    <LoadingSkeleton label="Loading your balances…">
      <div className="flex flex-col gap-7">
        {Array.from({ length: groupCount }, (_, index) => (
          <section
            className="balance-breakdown-group [&_.balance-row]:gap-3 [&_.balance-row]:p-4 [&_.balance-row]:bg-white [&_.balance-row]:[border:1px_solid_#d8e1ea] [&_.balance-row]:rounded-[12px] [&_.balance-row]:[box-shadow:0_2px_3px_rgb(15_23_42_/_3%)] [&_.balance-row_+_.balance-row]:mt-3 [&_.balance-avatar]:w-9 [&_.balance-avatar]:h-9 [&_.balance-avatar]:text-[12px] [&_.balance-person]:flex [&_.balance-person]:flex-col [&_.balance-person]:gap-[3px] [&_.balance-person]:text-[13px] [&_.balance-person]:font-medium [&_.balance-person_small]:text-[11px] [&_.balance-person_small]:font-medium [&_.balance-row_>_strong]:text-[18px] [&_.balance-row_>_strong]:tracking-[-0.03em]"
            key={index}
          >
            <div className="balance-breakdown-heading flex items-baseline justify-between gap-3 mb-3 [&_h3]:[font-family:'DM_Sans',_sans-serif] [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:tracking-[0] [&_h3]:[overflow-wrap:anywhere] [&_>_span]:shrink-0 [&_>_span]:text-[12px] [&_>_span]:font-medium">
              <Skeleton className="h-5 w-[120px] max-w-[55%]" />
              <Skeleton className="h-5 w-14" />
            </div>
            {[0, 1].map((row) => (
              <article
                className="balance-row flex items-center gap-3 py-3.5 px-0 [&_>_strong]:text-[15px] [&_>_strong]:font-semibold [&_>_strong]:whitespace-nowrap max-[767px]:py-3 max-[767px]:px-0"
                key={row}
              >
                <Skeleton className="balance-avatar h-9 w-9 !rounded-full" />
                <span className="balance-person flex-1 min-w-0 text-[13px] [overflow-wrap:anywhere]">
                  <Skeleton className="h-5 w-20 max-w-full" />
                  <Skeleton className="h-[17px] w-12 max-w-full" />
                </span>
                <strong>
                  <Skeleton className="h-7 w-[72px]" />
                </strong>
              </article>
            ))}
          </section>
        ))}
      </div>
    </LoadingSkeleton>
  );
}
