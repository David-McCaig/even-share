import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { expect, test, vi } from "vitest";
import type { PropsWithChildren } from "react";
import SettleUpExpenseModal from "./SettleUpExpenseModal";

const state = vi.hoisted(() => ({ isFetching: false }));
vi.mock("../../../hooks/reduxTypeScriptHooks", () => ({
  useAppSelector: (selector: (value: unknown) => unknown) =>
    selector({
      user: { userInfo: { email: "alex@example.com", displayName: "Alex" } },
      groupId: { groupId: { groupId: "home" } },
    }),
}));
vi.mock("../../authentication/userSlice", () => ({
  selectUser: () => ({ email: "alex@example.com", displayName: "Alex" }),
}));
vi.mock("../groupexpenseTableSlice", () => ({
  useFetchUserGroupsQuery: () => ({
    data: [{ id: "home", user_group_email: ["alex@example.com"] }],
  }),
  useSettleGroupExpensesMutation: () => [vi.fn(), { isLoading: false }],
}));
vi.mock("../../balancesummary/balanceSummarySlice", () => ({
  useFetchExpensesForBalanceSummaryGroupQuery: () => ({
    currentData: [],
    isFetching: state.isFetching,
    isError: false,
  }),
}));
vi.mock("../../../Components/ui/dialog", () => {
  const Wrapper = ({ children }: PropsWithChildren) => <div>{children}</div>;
  return Object.fromEntries(
    [
      "Dialog",
      "DialogContent",
      "DialogDescription",
      "DialogFooter",
      "DialogHeader",
      "DialogTitle",
      "DialogTrigger",
      "DialogClose",
    ].map((name) => [name, Wrapper]),
  );
});

test("keeps cached balances visible but disables settlement until refreshing finishes", () => {
  const render = () =>
    renderToStaticMarkup(
      <StaticRouter location="/group/home">
        <SettleUpExpenseModal />
      </StaticRouter>,
    );
  state.isFetching = true;
  const refreshing = render();
  expect(refreshing).toContain("All people are settled up");
  expect(refreshing).not.toContain("Loading balances");
  expect(refreshing).toMatch(
    /<button[^>]*disabled=""[^>]*>Record settlement<\/button>/,
  );

  state.isFetching = false;
  const ready = render();
  expect(ready).toContain("All people are settled up");
  expect(ready).not.toMatch(
    /<button[^>]*disabled=""[^>]*>Record settlement<\/button>/,
  );
});
