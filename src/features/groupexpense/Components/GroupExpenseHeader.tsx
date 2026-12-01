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
      <div className="page-topbar">
        <Link to="/groups" className="back-to-groups">
          <span aria-hidden="true">←</span> Groups
        </Link>
      </div>
      <header className="group-page-heading">
        <p className="eyebrow">Shared expenses</p>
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
