import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  History,
  LayoutDashboard,
  Plus,
  User,
  Users,
  X,
} from "lucide-react";
import EvenShareLogo from "../../Components/EvenShareLogo";

type Preview = "group" | "expense" | "settle";

function Field({
  label,
  value,
  select = false,
}: {
  label: string;
  value: string;
  select?: boolean;
}) {
  return (
    <div className="lp-preview-field">
      <strong>{label}</strong>
      <div>
        {value}
        {select && <ChevronDown />}
      </div>
    </div>
  );
}

export default function TabletPreview({ view }: { view: Preview }) {
  const isGroup = view === "group";
  const isExpense = view === "expense";
  const title = isGroup
    ? "Create a new group"
    : isExpense
      ? "Add Expense"
      : "Settle Up";
  const Icon = isGroup ? Users : isExpense ? Plus : CheckCircle2;

  return (
    <div className="lp-ipad-stage">
      <div className="lp-ipad">
        <span className="lp-ipad-camera" aria-hidden="true" />
        <div
          className="lp-tablet-screen"
          role="img"
          aria-label={`Illustrative EvenShare ${title} screen with example details`}
        >
          <div aria-hidden="true" className="lp-preview-content">
            <div className="lp-preview-header">
              <EvenShareLogo />
              <div className="lp-preview-actions">
                <span>
                  <Plus /> Add Expense
                </span>
                <span>
                  <CheckCircle2 /> Settle Up
                </span>
              </div>
            </div>
            <div className="lp-preview-dashboard">
              <div className="lp-preview-welcome">
                <Users />
                <strong>Lisbon weekend</strong>
                <span>A place for every shared expense.</span>
              </div>
              <strong>Your Balances</strong>
              <small>By group & friend</small>
              {[
                ["Jamie", "€84.50"],
                ["Alex", "−€32.00"],
                ["Mia", "−€28.50"],
              ].map(([name, amount]) => (
                <div className="lp-preview-balance" key={name}>
                  <i>{name[0]}</i>
                  <span>{name}</span>
                  <b>{amount}</b>
                </div>
              ))}
            </div>
            <div className="lp-preview-nav">
              {[
                [LayoutDashboard, "Dashboard"],
                [History, "Activity"],
                [Users, "Groups"],
                [User, "Profile"],
              ].map(([NavIcon, label]) => {
                const ItemIcon = NavIcon as typeof Users;
                return (
                  <span key={String(label)}>
                    <ItemIcon />
                    {String(label)}
                  </span>
                );
              })}
            </div>
            <div className="lp-preview-shade" />
            <div className={`lp-preview-dialog lp-preview-dialog-${view}`}>
              <X className="lp-preview-close" />
              <div className="lp-preview-title">
                <strong>{title}</strong>
                <span>
                  <Icon />
                </span>
              </div>
              <p>
                {isGroup
                  ? "A shared space for trips, home, and everyday expenses."
                  : isExpense
                    ? "Add a shared expense. We’ll work out who owes what."
                    : "Already paid outside EvenShare? Record the payments below to settle this group’s expenses."}
              </p>
              <div className="lp-preview-fields">
                {isGroup ? (
                  <>
                    <Field label="Group name" value="Lisbon weekend" />
                    <div className="lp-preview-invite">
                      <strong>Invite members</strong>
                      <small>
                        You’re automatically included in this group.
                      </small>
                      <div className="lp-preview-member">
                        <span>alex@example.com</span>
                        <X />
                      </div>
                      <span className="lp-preview-add">
                        <Plus /> Add another member
                      </span>
                    </div>
                  </>
                ) : isExpense ? (
                  <>
                    <Field label="Description" value="Dinner by the water" />
                    <Field label="Amount" value="€86.00" />
                    <Field label="Group" value="Lisbon weekend" select />
                    <Field label="Paid by" value="You" select />
                  </>
                ) : (
                  <>
                    {[
                      ["Alex", "€32.00"],
                      ["Mia", "€28.50"],
                    ].map(([name, amount]) => (
                      <div className="lp-preview-payment" key={name}>
                        <div>
                          <i>{name[0]}</i>
                          <ArrowRight />
                          <i>J</i>
                        </div>
                        <span>{name} pays Jamie</span>
                        <b>{amount}</b>
                      </div>
                    ))}
                  </>
                )}
              </div>
              <div className="lp-preview-footer">
                <span>Cancel</span>
                <span>
                  {isGroup
                    ? "Create Group"
                    : isExpense
                      ? "Add Expense"
                      : "Record settlement"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
