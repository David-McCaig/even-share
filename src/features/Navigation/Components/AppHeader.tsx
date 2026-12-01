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
    <header className="app-topnav">
      <div className="topnav-brand">
        <Link to="/dashboard" className="app-brand">
          <BarChart3 size={25} />
          <span>evenshare</span>
        </Link>
      </div>
      <div className="page-actions">
        {isInitializing ? (
          <>
            <button type="button" className="add-expense-trigger" disabled>
              <Plus size={16} aria-hidden="true" />
              <span>Add Expense</span>
            </button>
            <button type="button" className="settle-expense-trigger" disabled>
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
