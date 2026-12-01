import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { expect, test, vi } from 'vitest';
import App from './App';
import { Navigate } from 'react-router';
import routeObject from './routesObject';
import LandingPage from './Pages/LandingPage';

const session = vi.hoisted(() => ({ initializing: true, user: null as null | { email: string } }));
vi.mock('./features/authentication/hooks/useSignedinDispatchUserInfo', () => ({ useSignedinDispatchUserInfo: () => session.initializing }));
vi.mock('./hooks/reduxTypeScriptHooks', () => ({ useAppSelector: () => session.user }));
vi.mock('./features/Navigation/Components/AppHeader', () => ({ default: ({ isInitializing }: { isInitializing: boolean }) => isInitializing ? 'Pending header actions' : 'Header actions' }));
vi.mock('./features/Navigation/Components/AppNavigation', () => ({ default: () => 'Workspace navigation' }));
vi.mock('./features/balancesummary/index', () => ({ default: () => null }));
vi.mock('./features/balancesummary/Component/BalanceSummaryColumn', () => ({ default: () => null }));
vi.mock('./Pages/LandingPage', () => ({ default: () => null }));
vi.mock('./Pages/LoginPage', () => ({ default: () => 'Login page' }));
vi.mock('./Pages/SignUpPage', () => ({ default: () => null }));
vi.mock('./Pages/GroupsPage', () => ({ default: () => null }));
vi.mock('./Pages/DashboardPage', () => ({ default: () => 'Dashboard page' }));
vi.mock('./Pages/GroupExpensePage', () => ({ default: () => 'Requested group page' }));
vi.mock('./Pages/RecentActivityPage', () => ({ default: () => 'Requested activity page' }));
vi.mock('./Pages/ProfilePage', () => ({ default: () => null }));

test('redirects logged-in visitors from the root to the dashboard without adding history', () => {
  expect(routeObject(true).find(route => route.path === '/')?.element)
    .toEqual(createElement(Navigate, { to: '/dashboard', replace: true }));
});

test('shows the landing page at the root for logged-out visitors', () => {
  expect(routeObject(false).find(route => route.path === '/')?.element)
    .toEqual(createElement(LandingPage));
});

for (const [path, content] of [['/group/travel', 'Requested group page'], ['/recentactivity', 'Requested activity page']]) {
  test(`waits for authentication at ${path}, then renders the requested page`, () => {
    session.initializing = true;
    session.user = null;
    const render = () => renderToStaticMarkup(createElement(StaticRouter, { location: path }, createElement(App)));
    const pending = render();
    expect(pending).toContain('Loading your session');
    if (path === '/recentactivity') expect(pending).toContain('A clear view of what’s been shared.');
    session.user = { email: 'steve@example.com' };
    session.initializing = false;
    const result = render();
    expect(result).toContain(content);
    expect(result).not.toContain('Dashboard page');
    expect(result).not.toContain('Login page');
  });
}

test('renders the workspace shell and dashboard placeholders before authentication resolves', () => {
  session.initializing = true;
  session.user = null;
  const html = renderToStaticMarkup(createElement(StaticRouter, { location: '/dashboard' }, createElement(App)));
  expect(html).toContain('Workspace navigation');
  expect(html).toContain('Pending header actions');
  expect(html).toContain('Active Groups');
  expect(html).toContain('Recent Activity');
  expect(html).toContain('Loading your groups');
  expect(html).not.toContain('Login page');
  expect(html).not.toContain('Dashboard page');
});

test('keeps public login available while authentication resolves', () => {
  session.initializing = true;
  session.user = null;
  const html = renderToStaticMarkup(createElement(StaticRouter, { location: '/login' }, createElement(App)));
  expect(html).toContain('Login page');
  expect(html).not.toContain('Workspace navigation');
});

test('redirects a signed-out workspace visitor only after authentication resolves', () => {
  session.initializing = false;
  session.user = null;
  expect(routeObject(false).find(route => route.path === '/dashboard')?.element)
    .toEqual(createElement(Navigate, { to: '/login' }));
});
