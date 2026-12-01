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
      className={`contribution-card h-full bg-white p-5 rounded-[14px] [transition:box-shadow_0.15s]${compact ? " contribution-card-compact flex flex-col p-[22px] [&_.contribution-heading_h3]:text-[19px] [&_.contribution-heading_>_span]:text-[#71817c] [&_.contribution-heading_>_span]:pt-0.5 [&_.group-member-count]:mt-0.5 [&_.contribution-bar]:mt-[22px] [&_.contribution-bar]:h-1.5 [&_.contribution-bar]:rounded-[2px] [&_.contribution-legend]:grid [&_.contribution-legend]:[grid-template-columns:repeat(auto-fit,_minmax(62px,_1fr))] [&_.contribution-legend]:gap-3 [&_.contribution-legend]:mt-3 [&_.contribution-legend_>_span]:items-start [&_.contribution-legend_>_span]:gap-[5px] [&_.contribution-legend_i]:mt-[5px] [&_.group-personal-balance]:mt-auto [&_.group-personal-balance]:[padding:24px_0_0] [&_.group-personal-balance]:bg-transparent [&_.group-personal-balance]:rounded-[0]" : ""}`}
    >
      <div className="contribution-heading flex items-start justify-between gap-2.5 [&_h3]:text-[17px] [&_h3]:font-semibold [&_h3]:[overflow-wrap:anywhere] [&_>_span]:text-[var(--accent)]">
        <h3 className={titleClassName}>{title}</h3>
        <span aria-hidden="true">{icon}</span>
      </div>
      {subtitle && (
        <p className="group-member-count mt-[3px] text-[var(--muted)] text-[12px]">
          {subtitle}
        </p>
      )}
      {!compact && (
        <div className="contribution-total flex flex-col gap-0.5 my-4 mx-0 [&_>_span]:text-[12px] [&_>_span]:text-[var(--muted)] [&_>_strong]:text-[22px] [&_>_strong]:font-semibold [&_>_strong]:tracking-[-0.03em] max-[767px]:flex-row max-[767px]:justify-between max-[767px]:items-center max-[767px]:[margin:12px_0_18px] max-[767px]:[&_>_strong]:text-[20px]">
          <span>Unsettled spend</span>
          <strong>{total}</strong>
        </div>
      )}
      {children}
      {personalBalance}
      {!compact && (
        <span className="group-card-footer flex justify-between items-center mt-5 text-[11px] text-[var(--accent)]">
          View group <span aria-hidden="true">→</span>
        </span>
      )}
    </figure>
  );
}
