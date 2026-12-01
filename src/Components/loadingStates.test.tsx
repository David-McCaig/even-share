import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { beforeEach, expect, test, vi } from "vitest";
import ExpenseList from "./ExpenseList";
import AppNavigation from "../features/Navigation/Components/AppNavigation";
import BalanceSummaryAllGroups from "../features/balancesummary/Component/BalanceSummaryAllGroups";

const state = vi.hoisted(() => ({
  groupsQuery: vi.fn(),
  user: { email: "alex@example.com", displayName: "Alex" } as { email: string; displayName: string } | null,
  groups: { data: undefined, isLoading: true, isError: false },
  balances: { allBalanceSummary: [] as object[], balanceErrors: {} as Record<string, string>, pendingGroups: [] as object[], groupsLoading: true },
}));
vi.mock("../hooks/reduxTypeScriptHooks", () => ({
  useAppSelector: () => state.user,
  useAppDispatch: () => vi.fn(),
}));
vi.mock("../features/groupexpense/groupexpenseTableSlice", () => ({
  useFetchUserGroupsQuery: (...args: unknown[]) => { state.groupsQuery(...args); return state.groups; },
  useDeleteExpenseGroupMutation: () => [vi.fn(), { isLoading: false }],
}));
vi.mock("../features/balancesummary/hooks/useCalculateAllBalanceSummary", () => ({ useCalculateAllBalanceSummary: () => state.balances }));
vi.mock("../features/Navigation/Components/CreateGroupModal", () => ({ default: () => <button>New Group</button> }));
vi.mock("../features/groupexpense/Components/ExpenseRow", () => ({ default: () => <div>Existing expense</div> }));
vi.mock("../firebase/firebaseconfig", () => ({ auth: { signOut: vi.fn() } }));

beforeEach(() => {
  state.user = { email: "alex@example.com", displayName: "Alex" };
  state.groupsQuery.mockClear();
  state.groups = { data: undefined, isLoading: true, isError: false };
  state.balances = { allBalanceSummary: [], balanceErrors: {}, pendingGroups: [], groupsLoading: true };
});

test("keeps desktop and mobile navigation and new-group actions available while groups load", () => {
  const html = renderToStaticMarkup(<StaticRouter location="/dashboard"><AppNavigation /></StaticRouter>);
  expect(html).toContain('aria-label="Main navigation"');
  expect(html).toContain('aria-label="Mobile navigation"');
  for (const path of ["/dashboard", "/recentactivity", "/groups", "/profile"]) expect(html).toContain(`href="${path}"`);
  expect(html).toContain("New Group");
  expect(html).toContain("Loading group navigation");
  expect(html).not.toContain('class="nav-count">0');
});

test("shows expense placeholders during loading, then the empty state only after completion", () => {
  const render = (isLoading: boolean) => renderToStaticMarkup(<ExpenseList expenses={[]} isLoading={isLoading} emptyMessage="No expenses yet" />);
  expect(render(true)).toContain("Loading expenses");
  expect(render(true)).toContain('aria-busy="true"');
  expect(render(true)).not.toContain("No expenses yet");
  expect(render(false)).toContain("No expenses yet");
  expect(render(false)).not.toContain('aria-busy="true"');
});

test("keeps existing expenses visible when loading more", () => {
  const expense = { id: "expense", user_expense_name: "Alex" };
  const html = renderToStaticMarkup(<ExpenseList expenses={[expense as never]} isLoading emptyMessage="No expenses yet" />);
  expect(html).toContain("Existing expense");
  expect(html).toContain("Loading expenses");
});

test("does not flash an empty balance before group queries start", () => {
  const html = renderToStaticMarkup(<BalanceSummaryAllGroups />);
  expect(html).toContain("Loading your balances");
  expect(html).not.toContain("No shared balances yet");
  expect(html.match(/class="balance-breakdown-group"/g)).toHaveLength(2);
  expect(html.match(/class="balance-row"/g)).toHaveLength(4);
  expect(html).toContain("skeleton-balance-group-name");
  expect(html).toContain("skeleton-balance-person-amount");
  expect(html).not.toContain("skeleton-row");
});

test("keeps one balance skeleton until every group name and balance is ready", () => {
  state.balances = {
    groupsLoading: false,
    balanceErrors: {},
    pendingGroups: [{ id: "trip", user_group_name: "Trip" }],
    allBalanceSummary: [{ sourceGroupId: "home", groupName: "Home", userString: "You owe Sam", userNumber: 20 }],
  };
  const html = renderToStaticMarkup(<BalanceSummaryAllGroups />);
  expect(html).toContain("Your Balance");
  expect(html).toContain("Loading your balances");
  expect(html).not.toContain("Home");
  expect(html).not.toContain("Sam");
  expect(html).not.toContain("Trip");
  expect(html).not.toContain("No shared balances yet");

  state.balances.pendingGroups = [];
  state.balances.allBalanceSummary.push({ sourceGroupId: "trip", groupName: "Trip", userString: "You owe Alex", userNumber: 10 });
  const loaded = renderToStaticMarkup(<BalanceSummaryAllGroups />);
  for (const text of ["Home", "Sam", "Trip", "Alex"]) expect(loaded).toContain(text);
  expect(loaded).not.toContain("Loading your balances");
});

test("shows empty and error balance states after loading finishes", () => {
  state.balances.groupsLoading = false;
  expect(renderToStaticMarkup(<BalanceSummaryAllGroups />)).toContain("No shared balances yet");
  state.balances.balanceErrors = { groups: "Unable to load balances" };
  const html = renderToStaticMarkup(<BalanceSummaryAllGroups />);
  expect(html).toContain("Unable to load balances");
  expect(html).not.toContain("No shared balances yet");
});

test("renders navigation without a user or a group request while restoring the session", () => {
  state.user = null;
  const html = renderToStaticMarkup(<StaticRouter location="/dashboard"><AppNavigation isInitializing /></StaticRouter>);
  expect(state.groupsQuery).toHaveBeenCalledWith(undefined, { skip: true });
  expect(html).toContain('href="/dashboard"');
  expect(html).toContain('href="/recentactivity"');
  expect(html).toContain('href="/groups"');
  expect(html).toContain('href="/profile"');
  expect(html).toContain("Loading your account");
  expect(html).toContain('disabled=""');
  expect(html).not.toContain("Open account menu");
});
