import { LoadingSkeleton } from "../../../Components/Skeleton";
import { Skeleton } from "../../../Components/ui/skeleton";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  History,
  Users,
  User,
  BarChart3,
  LogOut,
} from "lucide-react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../hooks/reduxTypeScriptHooks";
import { useFetchUserGroupsQuery } from "../../groupexpense/groupexpenseTableSlice";
import { selectUser, logout } from "../../authentication/userSlice";
import { auth } from "../../../firebase/firebaseconfig";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../Components/ui/dropdown-menu";
import CreateGroupModal from "./CreateGroupModal";

function AppNavigation({
  isInitializing = false,
}: {
  isInitializing?: boolean;
}) {
  const user = useAppSelector(selectUser);
  const {
    data: groups,
    isLoading,
    isError,
  } = useFetchUserGroupsQuery(user?.email, {
    skip: isInitializing || !user?.email,
  });
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    auth
      .signOut()
      .then(() => {
        dispatch(logout());
        navigate("/login");
      })
      .catch((error) => console.error("Error signing out:", error));
  };

  return (
    <>
      <aside id="app-sidebar" className="app-sidebar" aria-label="Sidebar">
        <Link to="/dashboard" className="app-brand">
          <BarChart3 size={27} strokeWidth={1.7} /> <span>evenshare</span>
        </Link>
        <nav aria-label="Main navigation" className="sidebar-links">
          <NavLink to="/dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>
          <NavLink to="/recentactivity">
            <History size={19} />
            Recent Activity
          </NavLink>
          <NavLink to="/groups" className="sidebar-group-heading">
            <Users size={19} />
            <span>Groups</span>
            {!isInitializing && groups && (
              <span className="nav-count">{groups.length}</span>
            )}
          </NavLink>
          <div className="sidebar-groups">
            {(isInitializing || isLoading) && (
              <LoadingSkeleton
                label="Loading group navigation…"
                className="[&>div>span]:mx-2.5 [&>div>span]:my-4 [&>div>span]:h-[14px]"
              >
                {[0, 1, 2].map((index) => (
                  <Skeleton
                    key={index}
                    className="h-[18px] w-[65%] max-w-[220px]"
                  />
                ))}
              </LoadingSkeleton>
            )}
            {!isInitializing && isError && (
              <p role="alert">Unable to load groups.</p>
            )}
            {!isInitializing &&
              groups?.map((group) => (
                <NavLink key={group.id} to={`/group/${group.id}`}>
                  <span className="group-dot" />{" "}
                  <span className="truncate">{group.user_group_name}</span>
                </NavLink>
              ))}
            {isInitializing ? (
              <button type="button" className="create-group-trigger" disabled>
                + <span>New Group</span>
              </button>
            ) : (
              <CreateGroupModal />
            )}
          </div>
        </nav>
        {isInitializing ? (
          <div className="sidebar-account">
            <LoadingSkeleton label="Loading your account…" className="w-40">
              <Skeleton className="h-[18px] w-[65%] max-w-[220px]" />
              <Skeleton className="mt-2.5 h-3 w-[45%] max-w-[150px]" />
            </LoadingSkeleton>
          </div>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="sidebar-account"
                aria-label="Open account menu"
              >
                <span className="user-initial">
                  {(user?.displayName || user?.email || "U")
                    .slice(0, 1)
                    .toUpperCase()}
                </span>
                <span className="min-w-0">
                  <strong className="block truncate">
                    {user?.displayName || "Your account"}
                  </strong>
                  <small className="block truncate">{user?.email}</small>
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start">
              <DropdownMenuItem onClick={() => navigate("/profile")}>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </aside>
      <nav className="mobile-navigation" aria-label="Mobile navigation">
        <NavLink to="/dashboard">
          <LayoutDashboard size={21} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/recentactivity">
          <History size={21} />
          <span>Activity</span>
        </NavLink>
        <NavLink
          to="/groups"
          className={pathname.startsWith("/group/") ? "active" : undefined}
        >
          <Users size={21} />
          <span>Groups</span>
        </NavLink>
        <NavLink to="/profile">
          <User size={21} />
          <span>Profile</span>
        </NavLink>
      </nav>
    </>
  );
}
export default AppNavigation;
