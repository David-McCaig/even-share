import { Link } from "react-router-dom";
import { BarChart3, Plus, CheckCircle2 } from "lucide-react";
import AddExpenseModal from "../../groupexpense/Components/AddExpenseModal";
import SettleUpExpenseModal from "../../groupexpense/Components/SettleUpExpenseModal";

export default function AppHeader({
  isInitializing = false,
}: {
  isInitializing?: boolean;
}) {
  return (
    <header className="app-topnav sticky top-0 z-[30] bg-[var(--canvas)] [border-bottom:1px_solid_rgb(15_23_42_/_5%)] h-[72px] ml-[248px] py-0 px-10 flex items-center justify-end gap-4 min-[1280px]:pr-[max(40px,_calc(100vw_-_248px_-_1440px_+_40px))] max-[1279px]:pr-7 max-[1279px]:pl-7 max-[767px]:ml-0 max-[767px]:py-4 max-[767px]:px-5 max-[767px]:h-auto max-[767px]:flex-wrap max-[767px]:gap-4">
      <div className="topnav-brand hidden max-[767px]:flex max-[767px]:items-center max-[767px]:gap-2.5 max-[767px]:w-full">
        <Link
          to="/dashboard"
          className="app-brand flex items-center gap-2 text-[#1e5f52] text-[24px] font-semibold tracking-[-0.06em] [&_svg]:text-[#6b9f8e] max-[767px]:text-[22px]"
        >
          <BarChart3 size={25} />
          <span>evenshare</span>
        </Link>
      </div>
      <div className="page-actions flex items-center gap-2 shrink-0 [&_button]:inline-flex [&_button]:items-center [&_button]:justify-center [&_button]:gap-[7px] [&_button]:box-border [&_button]:w-[140px] [&_button]:[flex:0_0_140px] [&_button]:h-10 [&_button]:py-0 [&_button]:px-4 [&_button]:[border:1px_solid_transparent] [&_button]:rounded-full [&_button]:shadow-none [&_button]:text-[12px] [&_button]:leading-[16px] [&_button_>_svg]:block [&_button_>_svg]:shrink-0 [&_button_>_span]:block [&_button_>_span]:leading-[16px] max-[767px]:w-full max-[767px]:[&_button]:[flex:1_1_0] max-[767px]:[&_button]:w-0 max-[767px]:[&_button]:min-w-0 max-[767px]:[&_button]:h-11 max-[767px]:[&_button]:rounded-[12px] max-[767px]:[&_button]:py-0 max-[767px]:[&_button]:px-2.5 max-[767px]:[&_button]:text-[12px]">
        {isInitializing ? (
          <>
            <button
              type="button"
              className="add-expense-trigger bg-[#006f65] text-[white] [&:hover]:bg-[#00594f]"
              disabled
            >
              <Plus size={16} aria-hidden="true" />
              <span>Add Expense</span>
            </button>
            <button
              type="button"
              className="settle-expense-trigger bg-white !border-[#b8cbc5] text-[var(--ink)] [&_svg]:text-[var(--accent)]"
              disabled
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Settle Up</span>
            </button>
          </>
        ) : (
          <>
            <AddExpenseModal />
            <SettleUpExpenseModal />
          </>
        )}
      </div>
    </header>
  );
}
