import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { expect, test } from "vitest";
import AppLoadingContent from "./AppLoadingContent";
import GroupExpenseHeader from "../features/groupexpense/Components/GroupExpenseHeader";

const pages = [
  ["/dashboard", ["Dashboard", "Active Groups", "Recent Activity", "View all", "See all transactions", "Your Balance", "By group &amp; friend"]],
  ["/groups", ["Groups", "Your shared groups", "New Group", "A place for every shared expense", "Trips, rent, dinners, and everything in between.", "Your Balance", "By group &amp; friend"]],
  ["/profile", ["Profile", "You can update your profile info here", "Username", "Email", "Save", "Your Balance", "By group &amp; friend"]],
  ["/group/trip", ["Groups", "Shared expenses", "Every shared moment, accounted for.", "Group contributions", "Unsettled spend", "Expenses", "Your Balance"]],
  ["/recentactivity", ["Recent Activity", "A clear view of what’s been shared.", "Your Balance", "By group &amp; friend"]],
] as const;

for (const [pathname, copy] of pages) {
  test(`${pathname} shows static copy while waiting for authentication and data`, () => {
    const html = renderToStaticMarkup(<StaticRouter location={pathname}><AppLoadingContent pathname={pathname} /></StaticRouter>);
    for (const text of copy) expect(html).toContain(text);
    expect(html).toContain("Loading your session");
    expect(html).toContain('aria-busy="true"');
    expect(html).not.toContain("0 members");
    expect(html).not.toContain("$0.00");
  });
}

test("group description stays visible while the group name and member count load", () => {
  const html = renderToStaticMarkup(<StaticRouter location="/group/trip"><GroupExpenseHeader isLoading /></StaticRouter>);
  expect(html).toContain("Shared expenses");
  expect(html).toContain("Every shared moment, accounted for.");
  expect(html).toContain("Loading group name");
  expect(html).not.toContain("0 members");
});
