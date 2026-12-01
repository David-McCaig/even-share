import type { ReactNode } from "react";
import GroupCardLayout from "../features/dashboard/Components/GroupCardLayout";

export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton ${className}`} />;
}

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
        <div className="skeleton-row" key={index}>
          <Skeleton className="skeleton-avatar" />
          <div className="skeleton-copy">
            <Skeleton className="skeleton-title" />
            <Skeleton className="skeleton-detail" />
          </div>
          <Skeleton className="skeleton-amount" />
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
        <Skeleton className="skeleton-contribution-bar" />
      </div>
      <div className="contribution-legend">
        {[0, 1, 2].map((index) => (
          <span key={index}>
            <i className="skeleton" />
            <span
              className={
                compact ? "contribution-member" : "skeleton-contribution-inline"
              }
            >
              <Skeleton className="skeleton-member-name" />
              <Skeleton className="skeleton-member-amount" />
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
            <Skeleton className="skeleton-balance-label" />
          </dt>
          <dd>
            <Skeleton className="skeleton-balance-amount" />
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
            titleClassName="skeleton-group-heading"
            title={<Skeleton className="skeleton-group-title" />}
            icon={<Skeleton className="skeleton-group-icon" />}
            subtitle={<Skeleton className="skeleton-member-count" />}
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
      <div className="skeleton-balance-groups">
        {Array.from({ length: groupCount }, (_, index) => (
          <section className="balance-breakdown-group" key={index}>
            <div className="balance-breakdown-heading">
              <Skeleton className="skeleton-balance-group-name" />
              <Skeleton className="skeleton-balance-group-total" />
            </div>
            {[0, 1].map((row) => (
              <article className="balance-row" key={row}>
                <Skeleton className="balance-avatar" />
                <span className="balance-person">
                  <Skeleton className="skeleton-balance-person-name" />
                  <Skeleton className="skeleton-balance-person-detail" />
                </span>
                <strong>
                  <Skeleton className="skeleton-balance-person-amount" />
                </strong>
              </article>
            ))}
          </section>
        ))}
      </div>
    </LoadingSkeleton>
  );
}
