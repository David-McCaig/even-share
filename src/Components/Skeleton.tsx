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
      <div className="contribution-bar">
        <Skeleton className="h-full w-full" />
      </div>
      <div className="contribution-legend">
        {[0, 1, 2].map((index) => (
          <span key={index}>
            <i>
              <Skeleton className="h-full w-full rounded-full" />
            </i>
            <span
              className={
                compact
                  ? "contribution-member [&>span]:[clip-path:inset(20%_0_round_3px)]"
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
      <dl className="balance-totals">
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
      <div className="group-card-grid">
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
              <div className="group-personal-balance">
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
          <section className="balance-breakdown-group" key={index}>
            <div className="balance-breakdown-heading">
              <Skeleton className="h-5 w-[120px] max-w-[55%]" />
              <Skeleton className="h-5 w-14" />
            </div>
            {[0, 1].map((row) => (
              <article className="balance-row" key={row}>
                <Skeleton className="balance-avatar !rounded-full" />
                <span className="balance-person">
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
