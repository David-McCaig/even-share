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
import { toast } from "react-hot-toast";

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
      .catch(() => toast.error("Unable to log out. Please try again."));
  };

  return (
    <>
      <aside
        id="app-sidebar"
        className="app-sidebar fixed top-0 bottom-0 left-0 w-[248px] z-[40] flex flex-col [padding:32px_20px_24px] bg-[var(--soft)] [border-right:1px_solid_rgb(15_23_42_/_4%)] [&_>_.app-brand]:py-0 [&_>_.app-brand]:px-3 [&_>_.app-brand]:mb-11 max-[767px]:hidden"
        aria-label="Sidebar"
      >
        <Link
          to="/dashboard"
          className="app-brand flex items-center gap-2 text-[#1e5f52] text-[24px] font-semibold tracking-[-0.06em] [&_svg]:text-[#6b9f8e] max-[767px]:text-[22px]"
        >
          <BarChart3 size={27} strokeWidth={1.7} /> <span>evenshare</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="sidebar-links flex flex-col gap-1.5 [&_>_a]:flex [&_>_a]:items-center [&_>_a]:gap-3 [&_>_a]:py-3 [&_>_a]:px-3.5 [&_>_a]:rounded-[10px] [&_>_a]:text-[#54625e] [&_a]:[transition:background_0.15s,_color_0.15s] [&_a:hover]:bg-[#f2f6f4] [&_a:hover]:text-[#00685f] [&_>_a.active]:bg-[#006c61] [&_>_a.active]:text-[#fff] [&_>_a.active]:font-medium"
        >
          <NavLink to="/dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>
          <NavLink to="/recentactivity">
            <History size={19} />
            Recent Activity
          </NavLink>
          <NavLink
            to="/groups"
            className="sidebar-group-heading flex items-center gap-3 py-3 px-3.5 rounded-[10px] text-[var(--ink)] mt-2"
          >
            <Users size={19} />
            <span>Groups</span>
            {!isInitializing && groups && (
              <span className="nav-count ml-auto text-[var(--muted)] text-[11px]">
                {groups.length}
              </span>
            )}
          </NavLink>
          <div className="sidebar-groups flex flex-col gap-1 [margin:0_0_12px_32px] [&_>_a]:flex [&_>_a]:items-center [&_>_a]:gap-[9px] [&_>_a]:py-2 [&_>_a]:px-2.5 [&_>_a]:text-[12px] [&_>_a]:rounded-[8px] [&_>_a]:text-[var(--muted)] [&_>_a.active]:text-[var(--accent)] [&_>_a.active]:bg-[#edf7f3] [&_>_a.active]:font-medium [&_>_a:nth-child(2n)_.group-dot]:bg-[var(--negative)] [&_.create-group-trigger]:justify-start">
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
                  <span className="group-dot w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />{" "}
                  <span className="truncate">{group.user_group_name}</span>
                </NavLink>
              ))}
            {isInitializing ? (
              <button
                type="button"
                className="create-group-trigger inline-flex items-center justify-center gap-1.5 text-[var(--accent)] font-medium text-[12px] py-2 px-2.5 rounded-[8px] [&:hover]:bg-[#eaf5f1]"
                disabled
              >
                + <span>New Group</span>
              </button>
            ) : (
              <CreateGroupModal />
            )}
          </div>
        </nav>
        {isInitializing ? (
          <div className="sidebar-account text-left mt-auto flex items-center gap-2.5 p-3 rounded-[12px] bg-[#e8ebef] [&_strong]:text-[12px] [&_strong]:font-medium [&_small]:text-[12px] [&_small]:text-[var(--muted)]">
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
                className="sidebar-account text-left mt-auto flex items-center gap-2.5 p-3 rounded-[12px] bg-transparent [&_strong]:text-[12px] [&_strong]:font-medium [&_small]:text-[12px] [&_small]:text-[var(--muted)]"
                aria-label="Open account menu"
              >
                <span className="user-initial flex items-center justify-center shrink-0 w-[34px] h-[34px] rounded-full bg-[#007e72] text-[white] text-[12px] font-semibold">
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
      <nav
        className="mobile-navigation hidden max-[767px]:flex max-[767px]:fixed max-[767px]:bottom-0 max-[767px]:left-0 max-[767px]:right-0 max-[767px]:z-[46] max-[767px]:bg-[var(--soft)] max-[767px]:[border-top:1px_solid_rgb(15_23_42_/_5%)] max-[767px]:[padding:10px_12px_max(10px,_env(safe-area-inset-bottom))] max-[767px]:gap-2 max-[767px]:[&_>_:is(a,_button)]:flex max-[767px]:[&_>_:is(a,_button)]:flex-col max-[767px]:[&_>_:is(a,_button)]:items-center max-[767px]:[&_>_:is(a,_button)]:justify-center max-[767px]:[&_>_:is(a,_button)]:gap-[5px] max-[767px]:[&_>_:is(a,_button)]:flex-1 max-[767px]:[&_>_:is(a,_button)]:py-1 max-[767px]:[&_>_:is(a,_button)]:px-0 max-[767px]:[&_>_:is(a,_button)]:min-w-0 max-[767px]:[&_>_:is(a,_button)]:rounded-[10px] max-[767px]:[&_>_:is(a,_button)]:text-[#58635f] max-[767px]:[&_>_:is(a,_button)]:text-[10px] max-[767px]:[&_>_.active]:text-[#00796f] max-[767px]:[&_>_.active]:font-semibold"
        aria-label="Mobile navigation"
      >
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
