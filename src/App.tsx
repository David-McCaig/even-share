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
              ? "app-layout"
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
