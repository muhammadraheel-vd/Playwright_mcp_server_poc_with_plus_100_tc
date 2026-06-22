import { test, expect } from "./fixtures/browser-commands";
import { loginViaStorage } from "./helpers/auth.helper";

test.describe("Authentication", () => {
  test("TC001 - Login page loads with all required elements", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_visible("email-input");
    await cmd.browser_expect_visible("password-input");
    await cmd.browser_expect_visible("login");
    await cmd.browser_expect_visible("register-link");
    await cmd.browser_expect_visible("app-logo");
  });

  test("TC002 - Login page title contains app name", async ({ page }) => {
    await page.goto("/login.html");
    await expect(page).toHaveTitle(/TaskMaster/i);
  });

  test("TC003 - Login with valid credentials redirects to dashboard", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "testuser@test.com");
    await cmd.browser_type("password-input", "Test@123");
    await cmd.browser_click("login");
    await cmd.browser_expect_url(/dashboard/);
  });

  test("TC004 - Login with invalid password shows error message", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "testuser@test.com");
    await cmd.browser_type("password-input", "WrongPassword!");
    await cmd.browser_click("login");
    await cmd.browser_expect_visible("login-error");
    await cmd.browser_expect_text("login-error", /invalid/i);
  });

  test("TC005 - Login with empty email shows validation error", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("password-input", "Test@123");
    await cmd.browser_click("login");
    await cmd.browser_expect_visible("login-error");
  });

  test("TC006 - Login with empty password shows validation error", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "testuser@test.com");
    await cmd.browser_click("login");
    await cmd.browser_expect_visible("login-error");
  });

  test("TC007 - Login with both fields empty shows error", async ({ cmd }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_click('login');
    await cmd.browser_expect_visible("login-error");
  });

  test("TC008 - Login error div is hidden on page load", async ({ cmd }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_hidden("login-error");
  });

  test("TC009 - Invalid email format shows format error", async ({ cmd }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "notanemail");
    await cmd.browser_type("password-input", "Test@123");
    await cmd.browser_click("login");
    await cmd.browser_expect_visible("login-error");
    await cmd.browser_expect_text("login-error", /format/i);
  });

  test("TC010 - Password toggle changes input type to text", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("password-input", "Test@123");
    await cmd.browser_expect_attr("password-input", "type", "password");
    await cmd.browser_click("password-toggle");
    await cmd.browser_expect_attr("password-input", "type", "text");
  });

  test("TC011 - Clicking password toggle twice restores password type", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_click("password-toggle");
    await cmd.browser_click("password-toggle");
    await cmd.browser_expect_attr("password-input", "type", "password");
  });

  test("TC012 - Register link navigates to registration page", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_attr("register-link", "href", "/register.html");
    await cmd.browser_click("register-link");
    await cmd.browser_expect_url(/register/);
  });

  test("TC013 - Authenticated user redirected from login page to dashboard", async ({
    cmd,
    page,
  }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_url(/dashboard/);
  });

  test("TC014 - Logout clears session and redirects to login", async ({
    cmd,
    page,
  }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate("/dashboard.html");
    await cmd.browser_click("user-menu");
    await cmd.browser_click("logout-btn");
    await cmd.browser_expect_url(/login/);
  });

  test("TC015 - After logout, protected pages redirect to login", async ({
    cmd,
    page,
  }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate("/dashboard.html");
    await cmd.browser_click("user-menu");
    await cmd.browser_click("logout-btn");
    await cmd.browser_navigate("/tasks.html");
    await cmd.browser_expect_url(/login/);
  });

  test("TC016 - Unauthenticated access to dashboard redirects to login", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/dashboard.html");
    await cmd.browser_expect_url(/login/);
  });

  test("TC017 - Unauthenticated access to tasks page redirects to login", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/tasks.html");
    await cmd.browser_expect_url(/login/);
  });

  test("TC018 - Remember me checkbox is present and toggleable", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_visible("remember-me");
    await cmd.browser_check("remember-me");
    await cmd.browser_expect_checked("remember-me");
    await cmd.browser_uncheck("remember-me");
    await cmd.browser_expect_checked("remember-me", false);
  });

  test("TC019 - Registration page shows all form fields", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_expect_visible("reg-name-input");
    await cmd.browser_expect_visible("reg-email-input");
    await cmd.browser_expect_visible("reg-password-input");
    await cmd.browser_expect_visible("reg-confirm-input");
    await cmd.browser_expect_visible("reg-submit-btn");
  });

  test("TC020 - Registration with mismatched passwords shows error", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-name-input", "New User");
    await cmd.browser_type("reg-email-input", "brand.new@test.com");
    await cmd.browser_type("reg-password-input", "NewPass@123");
    await cmd.browser_type("reg-confirm-input", "DifferentPass@1");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /match/i);
  });

  test("TC021 - Registration with already-registered email shows error", async ({
    cmd,
    page,
  }) => {
    await cmd.browser_navigate("/register.html");
    await page.evaluate(() => {
      localStorage.removeItem("tm_session");
      localStorage.setItem(
        "tm_users",
        JSON.stringify([
          {
            id: "1",
            name: "Test User",
            email: "testuser@test.com",
            password: "Test@123",
            avatar: "",
          },
        ]),
      );
    });
    await cmd.browser_reload();
    await cmd.browser_type("reg-name-input", "Dup User");
    await cmd.browser_type("reg-email-input", "testuser@test.com");
    await cmd.browser_type("reg-password-input", "NewPass@123");
    await cmd.browser_type("reg-confirm-input", "NewPass@123");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /already/i);
  });

  test("TC022 - Password strength indicator appears on typing", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-password-input", "weak");
    await cmd.browser_expect_visible("password-strength");
    await cmd.browser_expect_empty("password-strength");
  });

  test("TC023 - Registration link on login page has correct href", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_expect_attr("register-link", "href", "/register.html");
  });

  test("TC024 - Login link on register page navigates back to login", async ({
    cmd,
  }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_click("login-link");
    await cmd.browser_expect_url(/login/);
  });

  test("TC025 - Register page password toggle works", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_expect_attr("reg-password-input", "type", "password");
    await cmd.browser_click("reg-password-toggle");
    await cmd.browser_expect_attr("reg-password-input", "type", "text");
  });

  /* ── Extended registration & security tests ──────────────────────────── */

  test("TC167 - Registration with empty name shows all-fields-required error", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-email-input", "newuser@test.com");
    await cmd.browser_type("reg-password-input", "Valid@123");
    await cmd.browser_type("reg-confirm-input", "Valid@123");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /required/i);
  });

  test("TC168 - Registration with invalid email format shows error", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-name-input", "Test User");
    await cmd.browser_type("reg-email-input", "notanemail");
    await cmd.browser_type("reg-password-input", "Valid@123");
    await cmd.browser_type("reg-confirm-input", "Valid@123");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /format/i);
  });

  test("TC169 - Registration with password under 8 chars shows weak password error", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-name-input", "Test User");
    await cmd.browser_type("reg-email-input", "newuser@test.com");
    await cmd.browser_type("reg-password-input", "Ab@1");
    await cmd.browser_type("reg-confirm-input", "Ab@1");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /weak/i);
  });

  test("TC170 - Registration with password missing complexity shows weak error", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-name-input", "Test User");
    await cmd.browser_type("reg-email-input", "newuser@test.com");
    await cmd.browser_type("reg-password-input", "alllowercase");
    await cmd.browser_type("reg-confirm-input", "alllowercase");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-error");
    await cmd.browser_expect_text("reg-error", /weak/i);
  });

  test("TC171 - Password strength shows Weak for short input", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-password-input", "abc");
    await cmd.browser_expect_visible("password-strength");
    await cmd.browser_expect_text("password-strength", /Weak/i);
  });

  test("TC172 - Password strength shows Medium for 8-char plain password", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-password-input", "abcdefgh");
    await cmd.browser_expect_text("password-strength", /Medium/i);
  });

  test("TC173 - Password strength shows Strong for complex password", async ({ cmd }) => {
    await cmd.browser_navigate("/register.html");
    await cmd.browser_type("reg-password-input", "Valid@123");
    await cmd.browser_expect_text("password-strength", /Strong/i);
  });

  test("TC174 - Successful registration shows success message", async ({ cmd, page }) => {
    await cmd.browser_navigate("/register.html");
    await page.evaluate(() => {
      localStorage.setItem("tm_users", JSON.stringify([]));
    });
    await cmd.browser_reload();
    await cmd.browser_type("reg-name-input", "Brand New User");
    await cmd.browser_type("reg-email-input", "brandnew@example.com");
    await cmd.browser_type("reg-password-input", "Valid@123");
    await cmd.browser_type("reg-confirm-input", "Valid@123");
    await cmd.browser_click("reg-submit-btn");
    await cmd.browser_expect_visible("reg-success");
  });

  test("TC175 - Unauthenticated access to profile redirects to login", async ({ cmd }) => {
    await cmd.browser_navigate("/profile.html");
    await cmd.browser_expect_url(/login/);
  });

  test("TC176 - Unauthenticated access to settings redirects to login", async ({ cmd }) => {
    await cmd.browser_navigate("/settings.html");
    await cmd.browser_expect_url(/login/);
  });

  test("TC177 - Admin user can log in with their credentials", async ({ cmd }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "admin@test.com");
    await cmd.browser_type("password-input", "Admin@123");
    await cmd.browser_click("login");
    await cmd.browser_expect_url(/dashboard/);
  });

  test("TC238 - Login with non-existent user testuser2@test.com shows invalid credentials error", async ({ cmd }) => {
    await cmd.browser_navigate("/login.html");
    await cmd.browser_type("email-input", "testuser2@test.com");
    await cmd.browser_type("password-input", "Test@123");
    await cmd.browser_click("login");
    await cmd.browser_expect_visible("login-error");
    await cmd.browser_expect_text("login-error", /invalid/i);
    await cmd.browser_expect_url(/login/);
  });
});
