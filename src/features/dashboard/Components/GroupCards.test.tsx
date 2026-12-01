import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { expect, test, vi } from "vitest";
import GroupCards from "./GroupCards";
import { GroupCardsSkeleton } from "../../../Components/Skeleton";

const state = vi.hoisted(() => ({ loading: false }));
vi.mock("../hooks/useCreateDataStructureForUserTotals", () => ({
  useCreateDataStructureForUserTotals: () => ({ totalUserExpensesData: [{ id: "home", isLoading: state.loading, user_group_totals: [{ user_expense_name: "Sam", user_expense_amount: 40 }] }] }),
}));
vi.mock("../../balancesummary/hooks/useCalculateBalanceSummary", () => ({
  useCalculateBalanceSummary: () => ({ balanceArray: [{ userString: "You owe Sam", userNumber: 20 }], balanceError: "", isLoading: state.loading }),
}));
vi.mock("../../balancesummary/balanceSummarySlice", () => ({ useFetchExpensesForBalanceSummaryGroupQuery: () => ({ isError: false }) }));

const groups = [{ id: "home", user_group_name: "Home", user_group_email: ["alex@example.com", "sam@example.com"] }];

test("dashboard cards keep the amount owed without the redundant heading", () => {
  state.loading = false;
  const html = renderToStaticMarkup(<StaticRouter location="/dashboard"><GroupCards groups={groups as never} compact showBalanceLabel={false} /></StaticRouter>);
  expect(html).toContain("You owe");
  expect(html).toContain("20.00");
  expect(html).not.toContain("Your Balance");
});

test("loading card details use contribution and balance placeholders rather than expense rows", () => {
  state.loading = true;
  const html = renderToStaticMarkup(<StaticRouter location="/dashboard"><GroupCards groups={groups as never} compact showBalanceLabel={false} /></StaticRouter>);
  expect(html).toContain("Home");
  expect(html).toContain("contribution-bar");
  expect(html).toContain("contribution-legend");
  expect(html).toContain("skeleton-balance-total");
  expect(html).not.toContain("skeleton-row");
});

test("initial dashboard placeholders match two complete cards with an amount row", () => {
  const html = renderToStaticMarkup(<GroupCardsSkeleton showBalanceLabel={false} />);
  expect(html.match(/contribution-card contribution-card-compact/g)).toHaveLength(2);
  expect(html.match(/skeleton-balance-total/g)).toHaveLength(2);
  expect(html).toContain("skeleton-group-icon");
  expect(html).not.toContain("Your Balance");
  expect(html).not.toContain("skeleton-row");
});
