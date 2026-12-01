import { MoreHorizontal, Trash2 } from "lucide-react";
import { Button } from "../../../Components/ui/button";
import { getFormattedDate } from "../../../utils/utils";
import { selectExpenseIcon } from "../../../utils/selectExpenseIcon";
import type { UserGroup } from "../../../types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../Components/ui/dropdown-menu";

interface ExpenseRowProps {
  expense: UserGroup;
  groupName?: string;
  paidBy: string;
  onDelete?: () => void;
  isDeleting: boolean;
}

function ExpenseRow({
  expense,
  groupName,
  paidBy,
  onDelete,
  isDeleting,
}: ExpenseRowProps) {
  const formattedDate = getFormattedDate(
    expense.created_at.seconds,
    expense.created_at.nanoseconds,
  );

  return (
    <article className="expense-row flex items-center gap-3 py-[18px] px-2 max-[767px]:gap-2.5 max-[767px]:py-4 max-[767px]:px-1">
      <span
        className="expense-icon w-[38px] h-[38px] rounded-[11px] bg-[var(--soft)] shrink-0 inline-flex items-center justify-center [&_:is(img,_svg)]:h-5 [&_:is(img,_svg)]:w-5 [&_:is(img,_svg)]:object-contain"
        aria-hidden="true"
      >
        {selectExpenseIcon(expense.user_expense_description)}
      </span>
      <div className="expense-description min-w-0 flex-1">
        <h3 className="text-[13px] font-medium ![font-family:'DM_Sans',sans-serif] !tracking-[-0.01em] [overflow-wrap:anywhere]">
          {expense.user_expense_description}
        </h3>
        <p className="mt-[3px] text-[12px] text-[var(--muted)]">
          {groupName && (
            <span className="expense-group-meta px-0.5">
              <span className="expense-group-name font-medium">
                {groupName}
              </span>{" "}
              <span aria-hidden="true">·</span>{" "}
            </span>
          )}
          {paidBy}{" "}
          <span className="px-0.5" aria-hidden="true">
            ·
          </span>{" "}
          {formattedDate}
          {expense.settled_up && (
            <span className="expense-settled-pill inline-flex items-center ml-1.5 py-0.5 px-2 rounded-full bg-[var(--soft)] text-[var(--positive)] text-[11px] font-medium whitespace-nowrap">
              Settled
            </span>
          )}
        </p>
      </div>
      <strong className="expense-amount text-[14px] font-semibold whitespace-nowrap text-left max-[767px]:text-[14px]">
        ${expense.user_expense_amount.toFixed(2)}
      </strong>
      <div className="expense-actions w-8 shrink-0">
        {expense.settled_up === false && onDelete && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-8 w-8 p-0"
                disabled={isDeleting}
              >
                <span className="sr-only">
                  Actions for {expense.user_expense_description}
                </span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem disabled={isDeleting} onSelect={onDelete}>
                <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </article>
  );
}

export default ExpenseRow;
