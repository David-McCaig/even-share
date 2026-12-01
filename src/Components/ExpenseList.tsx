import type { ReactNode } from "react";
import { RowsSkeleton } from "./Skeleton";
import { useAppSelector } from "../hooks/reduxTypeScriptHooks";
import { selectUser } from "../features/authentication/userSlice";
import {
  useDeleteExpenseGroupMutation,
  useFetchUserGroupsQuery,
} from "../features/groupexpense/groupexpenseTableSlice";
import ExpenseRow from "../features/groupexpense/Components/ExpenseRow";
import type { UserGroup } from "../types";

interface ExpenseListProps {
  expenses: UserGroup[];
  groupId?: string;
  showGroupName?: boolean;
  isLoading?: boolean;
  emptyMessage: string;
  className?: string;
  pagination?: ReactNode;
}

export default function ExpenseList({
  expenses,
  groupId,
  showGroupName = false,
  isLoading = false,
  emptyMessage,
  pagination,
  className = "expense-list bg-white rounded-[14px] py-2 px-3",
}: ExpenseListProps) {
  const user = useAppSelector(selectUser);
  const { data: groups } = useFetchUserGroupsQuery(user.email);
  const [deleteExpense, { isLoading: isDeleting }] =
    useDeleteExpenseGroupMutation();

  return (
    <div
      className={`shared-expense-list grid [grid-template-columns:max-content_minmax(0,_1fr)_max-content_max-content] gap-x-3 [&_>_.expense-row]:grid [&_>_.expense-row]:[grid-template-columns:subgrid] [&_>_.expense-row]:[grid-column:1_/_-1] [&_>_.empty-state]:[grid-column:1_/_-1] [&_>_[role='status']]:[grid-column:1_/_-1] ${className}`}
    >
      {expenses.map((expense) => {
        const sourceGroupId = groupId ?? expense.user_group_id;
        const group = groups?.find((group) => group.id === sourceGroupId);
        const paidByYou = expense.user_expense_email
          ? expense.user_expense_email.trim().toLowerCase() ===
            user.email.trim().toLowerCase()
          : expense.user_expense_name === user.displayName;
        return (
          <ExpenseRow
            key={`${sourceGroupId}-${expense.id}`}
            expense={expense}
            groupName={
              showGroupName
                ? group?.user_group_name ||
                  expense.user_group_name ||
                  "Group unavailable"
                : undefined
            }
            paidBy={
              paidByYou ? "You paid" : `${expense.user_expense_name} paid`
            }
            isDeleting={isDeleting}
            onDelete={
              group && expense.settled_up === false
                ? () => {
                    void deleteExpense({
                      groupId: group.id,
                      expenseId: expense.id,
                      expenseGroupsArray: group.user_group_email,
                    });
                  }
                : undefined
            }
          />
        );
      })}
      {isLoading ? (
        <RowsSkeleton />
      ) : (
        !expenses.length && (
          <p
            className="empty-state py-7 px-4 text-[13px] text-[var(--muted)] [&_h3]:text-[var(--ink)] [&_h3]:font-medium [&_h3]:text-[16px] [&_h3]:mb-1.5 [&_.create-group-trigger]:mt-3"
            role="status"
          >
            {emptyMessage}
          </p>
        )
      )}
      {pagination && (
        <div className="expense-list-pagination [grid-column:1_/_-1]">
          {pagination}
        </div>
      )}
    </div>
  );
}
