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
    <div>
      <strong className="block font-medium mb-[1.5cqw]">{label}</strong>
      <div className="flex items-center justify-between bg-[#fafbfc] border border-solid border-[#dce3e1] rounded-[2cqw] p-[2.5cqw] min-h-[9cqw]">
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
    <div className="min-w-[0] h-[570px] relative flex items-center justify-center rounded-[24px] bg-[radial-gradient(ellipse_at_50%_70%,_#dbe9df,_#f3f7f2_70%)] max-[701px]:h-auto max-[701px]:min-h-[440px] max-[701px]:py-[28px] max-[701px]:px-[0]">
      <div className="relative w-[360px] max-w-[calc(100%_-_48px)] py-[15px] px-[11px] border-[2px] border-solid border-[#7a837d] rounded-[25px] bg-[#1e2522] shadow-[2px_3px_0_#9fa6a0,_0_25px_35px_-12px_#183c3940] max-[701px]:w-[330px] max-[701px]:max-w-[calc(100%_-_32px)] [container-type:inline-size]">
        <span
          className="absolute top-[5px] left-[50%] w-[4px] h-[4px] rounded-full bg-[#41514b]"
          aria-hidden="true"
        />
        <div
          className="[&_svg]:h-[4cqw] [&_svg]:w-[4cqw] [&_svg]:shrink-0 [aspect-ratio:3_/_4] overflow-hidden rounded-[13px] bg-[#f7f8fa] text-[#172b2a] [font:3.1cqw/1.5_'DM_Sans',_sans-serif]"
          role="img"
          aria-label={`Illustrative EvenShare ${title} screen with example details`}
        >
          <div aria-hidden="true" className="relative h-full">
            <div className="p-[4cqw] bg-white text-[5cqw] [border-bottom:1px_solid_#e2e8e5]">
              <EvenShareLogo />
              <div className="flex gap-[2cqw] mt-[4cqw] text-[2.8cqw] [&_>_span:first-child]:!bg-[#00796f] [&_>_span:first-child]:!text-white">
                <span className="flex justify-center items-center gap-[1.5cqw] flex-1 py-[3cqw] px-[0] border border-solid border-[#b8cbc5] rounded-[2cqw]">
                  <Plus className="w-[4cqw] h-[4cqw] shrink-0" /> Add Expense
                </span>
                <span className="flex justify-center items-center gap-[1.5cqw] flex-1 py-[3cqw] px-[0] border border-solid border-[#b8cbc5] rounded-[2cqw]">
                  <CheckCircle2 className="w-[4cqw] h-[4cqw] shrink-0" /> Settle
                  Up
                </span>
              </div>
            </div>
            <div className="[padding:5cqw_4cqw]">
              <div className="flex items-center flex-col gap-[2cqw] py-[6cqw] px-[2cqw] mb-[6cqw] border border-dashed border-[#cdd8d3] rounded-[3cqw]">
                <Users className="w-[4cqw] h-[4cqw] shrink-0" />
                <strong className="text-[4cqw]">Lisbon weekend</strong>
                <span>A place for every shared expense.</span>
              </div>
              <strong className="text-[4cqw]">Your Balances</strong>
              <small className="block text-[#65736f]">By group & friend</small>
              {[
                ["Jamie", "€84.50"],
                ["Alex", "−€32.00"],
                ["Mia", "−€28.50"],
              ].map(([name, amount]) => (
                <div
                  className="flex items-center gap-[3cqw] bg-white border border-solid border-[#dce4e0] rounded-[3cqw] mt-[3cqw] p-[3cqw]"
                  key={name}
                >
                  <i className="not-italic grid place-items-center w-[7cqw] h-[7cqw] rounded-full bg-[#e7f1ec] text-[#00796f]">
                    {name[0]}
                  </i>
                  <span>{name}</span>
                  <b className="ml-auto text-[#00796f]">{amount}</b>
                </div>
              ))}
            </div>
            <div className="absolute bottom-[0] w-full flex justify-around py-[3cqw] px-[0] bg-white [border-top:1px_solid_#e2e8e5] text-[2.5cqw]">
              {[
                [LayoutDashboard, "Dashboard"],
                [History, "Activity"],
                [Users, "Groups"],
                [User, "Profile"],
              ].map(([NavIcon, label]) => {
                const ItemIcon = NavIcon as typeof Users;
                return (
                  <span
                    className="flex flex-col items-center gap-[1cqw]"
                    key={String(label)}
                  >
                    <ItemIcon className="w-[4cqw] h-[4cqw] shrink-0" />
                    {String(label)}
                  </span>
                );
              })}
            </div>
            <div className="absolute inset-[0] bg-[#19272c38]" />
            <div
              className={`absolute top-[50%] left-[7%] w-[86%] -translate-y-1/2 bg-white [border:1px_solid_#e4e9e7] rounded-[4cqw] p-[5cqw] shadow-[0_5cqw_12cqw_#18252c20] [&_p]:![font:inherit] [&_p]:!text-[#65736f] [&_p]:!mt-[2.5cqw] ${isExpense ? "scale-[0.94]" : ""}`}
            >
              <X className="w-[4cqw] h-[4cqw] shrink-0 absolute top-[4cqw] right-[4cqw] text-[#65736f]" />
              <div className="flex items-center gap-[2.5cqw] mr-[4cqw]">
                <strong className="text-[5cqw] leading-[1.2] tracking-[-0.04em]">
                  {title}
                </strong>
                <span className="grid place-items-center w-[9cqw] h-[9cqw] bg-[#edf7f3] text-[#00796f] rounded-[3cqw] shrink-0">
                  <Icon className="!w-[5cqw] !h-[5cqw] shrink-0" />
                </span>
              </div>
              <p>
                {isGroup
                  ? "A shared space for trips, home, and everyday expenses."
                  : isExpense
                    ? "Add a shared expense. We’ll work out who owes what."
                    : "Already paid outside EvenShare? Record the payments below to settle this group’s expenses."}
              </p>
              <div className="flex flex-col gap-[3.5cqw] py-[5cqw] px-[0]">
                {isGroup ? (
                  <>
                    <Field label="Group name" value="Lisbon weekend" />
                    <div>
                      <strong className="block font-medium mb-[1.5cqw]">
                        Invite members
                      </strong>
                      <small className="block text-[2.7cqw] text-[#65736f] mb-[2.5cqw]">
                        You’re automatically included in this group.
                      </small>
                      <div className="flex items-center gap-[3cqw] text-[#778581]">
                        <span className="flex items-center justify-between bg-[#fafbfc] border border-solid border-[#dce3e1] rounded-[2cqw] p-[2.5cqw] min-h-[9cqw] flex-1">
                          alex@example.com
                        </span>
                        <X className="w-[4cqw] h-[4cqw] shrink-0" />
                      </div>
                      <span className="flex items-center gap-[1cqw] text-[#00796f] mt-[3cqw]">
                        <Plus className="w-[4cqw] h-[4cqw] shrink-0" /> Add
                        another member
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
                      <div
                        className="p-[3cqw] bg-[#f7f8fa] rounded-[2cqw] flex items-center gap-[2cqw] flex-wrap"
                        key={name}
                      >
                        <div className="flex items-center gap-[1cqw]">
                          <i className="not-italic grid place-items-center w-[7cqw] h-[7cqw] rounded-full bg-[#e7f1ec] text-[#00796f]">
                            {name[0]}
                          </i>
                          <ArrowRight className="w-[4cqw] h-[4cqw] shrink-0" />
                          <i className="not-italic grid place-items-center w-[7cqw] h-[7cqw] rounded-full bg-[#e7f1ec] text-[#00796f]">
                            J
                          </i>
                        </div>
                        <span>{name} pays Jamie</span>
                        <b className="ml-auto">{amount}</b>
                      </div>
                    ))}
                  </>
                )}
              </div>
              <div className="flex justify-end gap-[3cqw] [border-top:1px_solid_#e9eeec] pt-[4cqw] font-medium [&_>_span:last-child]:!bg-[#00796f] [&_>_span:last-child]:!text-white [&_>_span:last-child]:!border-[#00796f]">
                <span className="[padding:2.5cqw_3cqw] border border-solid border-[#dce3e1] rounded-[2cqw]">
                  Cancel
                </span>
                <span className="[padding:2.5cqw_3cqw] border border-solid border-[#dce3e1] rounded-[2cqw]">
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
