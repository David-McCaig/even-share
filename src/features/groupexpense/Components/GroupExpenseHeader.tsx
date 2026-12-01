import { Link } from "react-router-dom";
import { Skeleton } from "../../../Components/ui/skeleton";
import type { UserGroup } from "../../../types";

export default function GroupExpenseHeader({
  group,
  isLoading = false,
}: {
  group?: UserGroup;
  isLoading?: boolean;
}) {
  return (
    <>
      <div className="page-topbar flex items-center justify-between gap-4 mb-8 [&_h1]:text-[32px] [&_h1]:leading-[1.25] [&_h1]:font-semibold [&_h1]:m-0 max-[1279px]:flex-wrap max-[767px]:[&_h1]:text-[28px]">
        <Link
          to="/groups"
          className="back-to-groups text-[var(--muted)] text-[13px] [&:hover]:text-[var(--accent)]"
        >
          <span aria-hidden="true">←</span> Groups
        </Link>
      </div>
      <header className="group-page-heading [margin:0_0_32px] [&_h1]:text-[32px] [&_h1]:leading-[1.25] [&_h1]:font-semibold [&_h1]:m-0 [&_>_p:last-child]:mt-2 [&_>_p:last-child]:text-[var(--muted)] [&_>_p:last-child]:text-[13px] [&_>_p_>_span]:my-0 [&_>_p_>_span]:mx-1.5 max-[767px]:[&_h1]:text-[28px] max-[767px]:[&_>_p:last-child]:text-[12px]">
        <p className="eyebrow flex items-center gap-2 text-[11px] text-[var(--muted)] tracking-[0.07em] uppercase font-medium">
          Shared expenses
        </p>
        <h1
          aria-busy={isLoading || undefined}
          className={isLoading ? "flex min-h-[1.25em] items-center" : undefined}
        >
          {isLoading ? (
            <>
              <span className="sr-only">Loading group name…</span>
              <Skeleton className="h-[0.85em] w-[12ch] max-w-full" />
            </>
          ) : (
            group?.user_group_name || "Group"
          )}
        </h1>
        <p>
          {isLoading ? (
            <Skeleton className="!mx-0 inline-block h-[0.8em] w-[9ch] align-baseline" />
          ) : (
            `${group?.user_group_email?.length ?? 0} members`
          )}{" "}
          <span aria-hidden="true">·</span> Every shared moment, accounted for.
        </p>
      </header>
    </>
  );
}
