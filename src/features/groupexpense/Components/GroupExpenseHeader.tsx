import { Link } from "react-router-dom";
import { LoadingSkeleton, Skeleton } from "../../../Components/Skeleton";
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
        {isLoading ? (
          <LoadingSkeleton label="Loading group name…">
            <Skeleton className="skeleton-group-title" />
          </LoadingSkeleton>
        ) : (
          <h1>{group?.user_group_name || "Group"}</h1>
        )}
        <p>
          {isLoading ? (
            <Skeleton className="skeleton-member-count inline-skeleton" />
          ) : (
            `${group?.user_group_email?.length ?? 0} members`
          )}{" "}
          <span aria-hidden="true">·</span> Every shared moment, accounted for.
        </p>
      </header>
    </>
  );
}
