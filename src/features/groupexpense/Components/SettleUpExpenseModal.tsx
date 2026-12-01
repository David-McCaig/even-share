import { RowsSkeleton } from "../../../Components/Skeleton";
import { Link } from "react-router-dom";
import { selectUser } from "../../authentication/userSlice";
import { useFetchUserGroupsQuery } from "../groupexpenseTableSlice";
import { CheckCircle2, ArrowRight, Users } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router";
import { useSettleGroupExpensesMutation } from "../groupexpenseTableSlice";
import { useAppSelector } from "../../../hooks/reduxTypeScriptHooks";
import { useCalculateBalanceSummary } from "../../balancesummary/hooks/useCalculateBalanceSummary";
import { toast } from "react-hot-toast";
import { formatSettlementStatement } from "../../../utils/utils";
import { Avatar, AvatarFallback } from "../../../Components/ui/avatar";
import { Button } from "../../../Components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "../../../Components/ui/dialog";

function SettleUpExpenseModal() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const user = useAppSelector(selectUser);
  const {
    data: groups,
    isLoading: groupsLoading,
    isError: groupsError,
  } = useFetchUserGroupsQuery(user.email);

  const { groupId } = useAppSelector((state) => state.groupId.groupId);
  const [settleGroup, { isLoading: isSettling }] =
    useSettleGroupExpensesMutation();

  const { balanceArray, balanceError, isLoading, isFetching } =
    useCalculateBalanceSummary(groupId);

  const settleUpClick = async () => {
    const group = groups?.find((group) => group.id === groupId);
    if (balanceError || isLoading || isFetching || isSettling || !group) return;
    const loadingToast = toast.loading("Settling up expenses");
    try {
      await settleGroup({
        groupId,
        memberEmails: group.user_group_email,
      }).unwrap();
      toast.success("Expenses settled up");
      setOpen(false);
    } catch {
      toast.error("Unable to settle expenses. Please try again.");
    } finally {
      toast.dismiss(loadingToast);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="settle-expense-trigger bg-white !border-[#b8cbc5] text-[var(--ink)] [&_svg]:text-[var(--accent)]"
        >
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>Settle Up</span>
        </Button>
      </DialogTrigger>
      {location.pathname == `/group/${groupId}` ? (
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <span className="modal-icon [order:1] shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-[#edf7f3] text-[#00796f]">
              <CheckCircle2 size={22} aria-hidden="true" />
            </span>
            <DialogTitle>Settle Up</DialogTitle>
            <DialogDescription>
              Already paid outside EvenShare? Record the payments below to
              settle this group’s expenses.
            </DialogDescription>
          </DialogHeader>
          <div className="settlement-payments flex flex-col gap-2.5">
            {balanceError ? (
              <p role="alert">{balanceError}</p>
            ) : isLoading ? (
              <RowsSkeleton label="Loading balances…" count={2} />
            ) : balanceArray[0]?.userString !== "All people are settled up" ? (
              balanceArray?.map((statement, i) => (
                <div
                  key={i}
                  className="settlement-payment flex items-center gap-3 flex-wrap p-4 bg-[#f7f8fa] rounded-[12px] text-[14px] [&_>_strong]:ml-auto [&_>_strong]:tabular-nums"
                >
                  <div
                    className="settlement-avatars flex items-center gap-1.5 text-[#00796f]"
                    aria-hidden="true"
                  >
                    <Avatar className="w-9 h-9">
                      <AvatarFallback>
                        {statement?.userString?.split(" ")[0]?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <ArrowRight size={16} />
                    <Avatar className="w-9 h-9">
                      <AvatarFallback>
                        {statement.userString.split(/ owes? /)[1]?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <span className="settlement-payment-name flex-1 min-w-[100px]">
                    {formatSettlementStatement(statement.userString)}
                  </span>
                  <strong>${statement.userNumber.toFixed(2)}</strong>
                </div>
              ))
            ) : (
              <div className="settlement-empty flex flex-col items-center gap-3 p-6 text-[#00796f] text-center bg-[#edf7f3] rounded-[12px]">
                <CheckCircle2 size={28} aria-hidden="true" />
                <p>{balanceArray[0]?.userString}</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              className="modal-primary text-[white] bg-[#00796f] [&:hover]:bg-[#00665d]"
              disabled={!!balanceError || isLoading || isFetching || isSettling}
              onClick={settleUpClick}
            >
              {isSettling ? "Saving…" : "Record settlement"}
            </Button>
          </DialogFooter>
        </DialogContent>
      ) : (
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <span className="modal-icon [order:1] shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-[14px] bg-[#edf7f3] text-[#00796f]">
              <CheckCircle2 size={22} aria-hidden="true" />
            </span>
            <DialogTitle>Settle Up</DialogTitle>
            <DialogDescription>
              Choose a group to review its balances before recording a
              settlement.
            </DialogDescription>
          </DialogHeader>
          <div className="settlement-group-list flex flex-col gap-2.5">
            {groupsLoading ? (
              <RowsSkeleton label="Loading your groups…" count={3} />
            ) : groupsError ? (
              <p role="alert">
                Unable to load your groups. Please try again later.
              </p>
            ) : !groups?.length ? (
              <p>Create a group and add shared expenses to get started.</p>
            ) : (
              groups.map((group) => (
                <Link
                  className="settlement-group-option flex items-center justify-between gap-4 p-4 [border:1px_solid_#e4e9e7] rounded-[12px] text-[#0f172a] [&:hover]:bg-[#edf7f3] [&:hover]:[border-color:#b9d8ce] [&:focus-visible]:[outline:2px_solid_#00796f] [&:focus-visible]:[outline-offset:2px] [&_small]:block [&_small]:text-[#65736f] [&_small]:text-[12px] [&_small]:mt-1 [&_>_svg]:text-[#00796f] [&_>_svg]:shrink-0 [&_>_span]:flex-1 [&_>_span]:text-[14px] [&_>_span]:font-medium"
                  key={group.id}
                  to={`/group/${group.id}`}
                >
                  <Users size={20} aria-hidden="true" />
                  <span>
                    {group.user_group_name}
                    <small>{group.user_group_email?.length ?? 0} members</small>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ))
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  );
}

export default SettleUpExpenseModal;
