import AppLoadingContent from "./Components/AppLoadingContent";
import "./App.css";
import { useLocation } from "react-router";
import { Routes, Route } from "react-router";
import { useAppSelector } from "./hooks/reduxTypeScriptHooks.tsx";
import { selectUser } from "./features/authentication/userSlice.tsx";
import AppHeader from "./features/Navigation/Components/AppHeader.tsx";
import AppNavigation from "./features/Navigation/Components/AppNavigation.tsx";
import BalanceSummary from "./features/balancesummary/index.tsx";
import BalanceSummaryColumn from "./features/balancesummary/Component/BalanceSummaryColumn.tsx";
import routeObject from "./routesObject.tsx";

import { useSignedinDispatchUserInfo } from "./features/authentication/hooks/useSignedinDispatchUserInfo";

function App() {
  const isInitializing = useSignedinDispatchUserInfo();

  const userInfo = useAppSelector(selectUser);

  const location = useLocation();

  const showShell =
    Boolean(userInfo) ||
    (isInitializing && !["/login", "/signup"].includes(location.pathname));

  const routesObject = routeObject(userInfo);

  return (
    <div
      className={
        showShell ? "app-shell" : "w-full h-full text-primary-font-color"
      }
    >
      {showShell && <AppHeader isInitializing={isInitializing} />}

      <div
        className={
          location.pathname === "/" && !showShell
            ? "m-auto h-full"
            : showShell
              ? "app-layout relative flex items-start gap-[var(--app-column-gap)] max-w-[1440px] min-h-[calc(100dvh_-_72px)] ml-[248px] [padding:32px_var(--app-inline-padding)_64px] [&_>_:is(main,_section)]:flex-1 [&_>_:is(main,_section)]:min-w-0 [&_>_section:has(form)]:pb-10 [&_>_section:has(form)_form]:p-6 [&_>_section:has(form)_form]:bg-white [&_>_section:has(form)_form]:rounded-[14px] [&_>_section:has(form)_form]:mt-6 min-[1600px]:mr-auto max-[767px]:block max-[767px]:ml-0 max-[767px]:[padding:24px_20px_104px] max-[767px]:[&_>_section:has(form)_form]:p-5 min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:[content:''] min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:absolute min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:top-0 min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:bottom-0 min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:right-[calc(var(--app-inline-padding)_+_var(--balance-column-width)_-_1px)] min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:w-[1px] min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:bg-[#e2e5e9] min-[1024px]:[&:has(_.dashboard-content,_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)::before]:pointer-events-none min-[1024px]:[&:has(_.recent-activity-page,_.groups-overview-page,_.group-expenses-page_)_>_.balance-summary-column]:[border-left-color:transparent] min-[1024px]:[&_>_main:has(.dashboard-content)]:self-stretch min-[1024px]:[&_>_main:has(.dashboard-content)]:flex min-[1024px]:[&_>_main:has(.dashboard-content)]:flex-col"
              : "flex m-auto h-full max-w-5xl"
        }
      >
        {showShell && <AppNavigation isInitializing={isInitializing} />}
        {isInitializing && showShell ? (
          <AppLoadingContent pathname={location.pathname} />
        ) : (
          <Routes>
            {routesObject.map((route) => (
              <Route
                key={route?.id}
                path={route?.path}
                element={route?.element}
              />
            ))}
          </Routes>
        )}
        {userInfo && !isInitializing && location.pathname !== "/dashboard" && (
          <BalanceSummaryColumn>
            <BalanceSummary />
          </BalanceSummaryColumn>
        )}
      </div>
    </div>
  );
}

export default App;
