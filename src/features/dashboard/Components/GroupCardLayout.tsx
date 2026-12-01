import type { ReactNode } from "react";

export default function GroupCardLayout({
  title,
  icon,
  subtitle,
  total,
  personalBalance,
  compact = false,
  titleClassName,
  children,
}: {
  title: ReactNode;
  icon: ReactNode;
  subtitle?: ReactNode;
  total?: ReactNode;
  personalBalance?: ReactNode;
  compact?: boolean;
  titleClassName?: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={`contribution-card${compact ? " contribution-card-compact" : ""}`}
    >
      <div className="contribution-heading">
        <h3 className={titleClassName}>{title}</h3>
        <span aria-hidden="true">{icon}</span>
      </div>
      {subtitle && <p className="group-member-count">{subtitle}</p>}
      {!compact && (
        <div className="contribution-total">
          <span>Unsettled spend</span>
          <strong>{total}</strong>
        </div>
      )}
      {children}
      {personalBalance}
      {!compact && (
        <span className="group-card-footer">
          View group <span aria-hidden="true">→</span>
        </span>
      )}
    </figure>
  );
}
