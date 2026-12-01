import {
  ContributionDetailsSkeleton,
  LoadingSkeleton,
} from "../../../Components/Skeleton";
import { Skeleton } from "../../../Components/ui/skeleton";
import type { ReactNode } from "react";
import GroupCardLayout from "./GroupCardLayout";
import { Plane, Home, Users } from "lucide-react";

function GroupContributionsCard({
  contributions,
  groupName,
  subtitle,
  personalBalance,
  compact = false,
  isLoading = false,
}: {
  contributions: { name: string; amount: number }[];
  groupName: string;
  subtitle?: string;
  personalBalance?: ReactNode;
  compact?: boolean;
  isLoading?: boolean;
}) {
  const amounts = contributions.map((contribution) => contribution.amount);
  const total = amounts.reduce((sum, amount) => sum + amount, 0);
  const colors = ["#008578", "#b65f40", "#8295b6", "#059669", "#b69c61"];
  const GroupIcon = /travel|trip|holiday|vacation/i.test(groupName)
    ? Plane
    : /home|house|living|rent/i.test(groupName)
      ? Home
      : Users;
  return (
    <GroupCardLayout
      compact={compact}
      title={groupName}
      icon={compact ? <GroupIcon size={18} strokeWidth={1.75} /> : "↗"}
      subtitle={subtitle}
      total={
        isLoading ? (
          <Skeleton className="h-[1.55em] w-20" />
        ) : (
          `$${total.toFixed(2)}`
        )
      }
      personalBalance={personalBalance}
    >
      {isLoading ? (
        <LoadingSkeleton
          label="Loading group contributions…"
          className="contents [&>div]:contents"
        >
          <ContributionDetailsSkeleton compact={compact} />
        </LoadingSkeleton>
      ) : (
        <>
          <div className="contribution-bar" aria-hidden="true">
            {amounts.map((amount, index) => (
              <span
                key={index}
                style={{
                  width: `${total > 0 ? (amount / total) * 100 : 0}%`,
                  backgroundColor: colors[index % colors.length],
                }}
              />
            ))}
          </div>
          <figcaption className="contribution-legend">
            {contributions.map(({ name, amount }, index) => (
              <span key={`${name}-${index}`}>
                <i style={{ backgroundColor: colors[index % colors.length] }} />
                {compact ? (
                  <span className="contribution-member">
                    <span>{name}</span>
                    <span>${amount.toFixed(2)}</span>
                  </span>
                ) : (
                  `${name} $${amount.toFixed(2)}`
                )}
              </span>
            ))}
          </figcaption>
        </>
      )}
    </GroupCardLayout>
  );
}
export default GroupContributionsCard;
