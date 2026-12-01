import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { expect, test } from "vitest";
import AuthScreen from "./AuthScreen";

const noop = () => {};
function render(signup = false, busy = false) {
  return renderToStaticMarkup(
    createElement(
      StaticRouter,
      { location: signup ? "/signup" : "/login" },
      createElement(AuthScreen, {
        signup,
        busy,
        error: "Authentication failed",
        onSubmit: noop,
        onGoogle: noop,
        onGuest: noop,
      }),
    ),
  );
}

test("login preserves distinct email, Google, and guest actions and exposes errors", () => {
  const html = render();
  expect(html).toContain('type="submit"');
  expect(html).toMatch(
    /<button[^>]*type="button"[^>]*>[\s\S]*?Continue with Google<\/button>/,
  );
  expect(html).toMatch(
    /<button[^>]*type="button"[^>]*>Explore with a guest account<\/button>/,
  );
  expect(html).toContain('autoComplete="current-password"');
  expect(html).toContain('role="alert">Authentication failed');
  expect(html).toContain('href="/signup"');
});

test("signup offers account creation with the correct password autofill and login link", () => {
  const html = render(true, true);
  expect(html).toContain('autoComplete="new-password"');
  expect(html).toContain('href="/login"');
  expect(html).toContain('aria-busy="true"');
  expect(html).toContain('disabled=""');
  expect(html).toMatch(
    /<button[^>]*type="button"[^>]*disabled=""[^>]*>Explore with a guest account<\/button>/,
  );
});
