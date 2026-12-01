import RecentActivityLayout from "../Components/RecentActivityLayout";
import { RowsSkeleton } from "../Components/Skeleton";
import { useAppSelector } from "../hooks/reduxTypeScriptHooks";
import { selectUser } from "../features/authentication/userSlice";
import { useFetchUserGroupsQuery } from "../features/groupexpense/groupexpenseTableSlice";
import { useFetchRecentActivityQuery } from "../features/recentactivity/recentActivitySlice";
import { useLazyFetchRecentActivityPaginationQuery } from "../features/recentactivity/recentActivitySlice";
import { usePagination } from "../hooks/usePagination";
import ExpenseList from "../Components/ExpenseList";
import BalanceSummary from "../features/balancesummary/index";
import { Button } from "../Components/ui/button";

function RecentActivityPage() {
  const { email } = useAppSelector(selectUser);
  const { data: expenseGroup } = useFetchUserGroupsQuery(email);

  const {
    currentData: recentActivity,
    fulfilledTimeStamp,
    isFetching: firstPageFetching,
    isError: recentActivityisError,
    error: recentActivityError,
  } = useFetchRecentActivityQuery(email);

  const [fetchNextPage] = useLazyFetchRecentActivityPaginationQuery();
  const {
    expenses: expensesArray,
    hasMore,
    isFetching,
    error: pageError,
    showMore,
  } = usePagination(
    email,
    recentActivity,
    (request) => fetchNextPage(request).unwrap(),
    fulfilledTimeStamp,
  );

  //error handling
  if (recentActivityisError && expenseGroup?.length !== 0) {
    console.error(recentActivityError);
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="text-red-500 text-2xl">
          <p>"Server Error, Please try again later"</p>
        </div>
      </div>
    );
  }

  return (
    <RecentActivityLayout
      expenses={
        <ExpenseList
          expenses={expensesArray}
          showGroupName
          isLoading={firstPageFetching && !recentActivity}
          emptyMessage="Your shared expenses will appear here."
          pagination={
            <>
              <div className="pagination-skeleton [&:empty]:hidden">
                {isFetching && (
                  <RowsSkeleton count={2} label="Loading more expenses…" />
                )}
              </div>
              {pageError && (
                <p role="alert">
                  Unable to load more activity. Please try again.
                </p>
              )}
              {hasMore && (
                <div className="pagination-actions flex justify-center py-5 px-0 [&_button]:text-[var(--accent)] [&_button]:text-[12px]">
                  <Button
                    variant="ghost"
                    onClick={showMore}
                    disabled={isFetching}
                  >
                    {isFetching ? "Loading..." : "Show more"}
                  </Button>
                </div>
              )}
            </>
          }
        />
      }
      balance={<BalanceSummary />}
    />
  );
}

export default RecentActivityPage;
