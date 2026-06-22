import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('Navigation', () => {

  test.beforeEach(async ({ page }) => {
    await loginViaStorage(page);
  });

  test('TC026 - Header navigation is visible on dashboard', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('header-nav');
  });

  test('TC027 - Nav logo is visible and contains brand name', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('nav-logo');
    await cmd.browser_expect_text('nav-logo', 'TaskMaster');
  });

  test('TC028 - Clicking Tasks nav link navigates to tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('nav-tasks');
    await cmd.browser_expect_url(/tasks/);
  });

  test('TC029 - Clicking Profile nav link navigates to profile page', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('nav-profile');
    await cmd.browser_expect_url(/profile/);
  });

  test('TC030 - Clicking Settings nav link navigates to settings page', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('nav-settings');
    await cmd.browser_expect_url(/settings/);
  });

  test('TC031 - Clicking Dashboard nav link from tasks navigates to dashboard', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_click('nav-dashboard');
    await cmd.browser_expect_url(/dashboard/);
  });

  test('TC032 - Nav logo click from tasks page navigates home', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_click('nav-logo');
    await cmd.browser_expect_url(/dashboard|\/$/);
  });

  test('TC033 - Header nav is visible on tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_expect_visible('header-nav');
  });

  test('TC034 - Header nav is visible on profile page', async ({ cmd }) => {
    await cmd.browser_navigate('/profile.html');
    await cmd.browser_expect_visible('header-nav');
  });

  test('TC035 - Header nav is visible on settings page', async ({ cmd }) => {
    await cmd.browser_navigate('/settings.html');
    await cmd.browser_expect_visible('header-nav');
  });

  test('TC036 - Mobile menu toggle button is present', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('mobile-menu-toggle');
  });

  test('TC037 - User menu button shows the signed-in username', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('user-menu');
    await cmd.browser_expect_text('user-menu', /Test User/i);
  });

  test('TC038 - User menu dropdown appears on click', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('user-menu');
    await cmd.browser_expect_visible('user-menu-dropdown');
  });

  test('TC039 - User menu dropdown is hidden initially', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_hidden('user-menu-dropdown');
  });

  test('TC040 - 404 page is shown for unknown routes', async ({ cmd }) => {
    await cmd.browser_navigate('/this-does-not-exist.html');
    await cmd.browser_expect_visible('error-404');
    await cmd.browser_expect_visible('error-message');
  });

  test('TC041 - Back home button on 404 page is clickable', async ({ cmd }) => {
    await cmd.browser_navigate('/this-does-not-exist.html');
    await cmd.browser_expect_visible('back-home-btn');
    await cmd.browser_click('back-home-btn');
  });

  test('TC042 - Nav categories link is present', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('nav-categories');
  });

  test('TC043 - Logout button appears in user dropdown', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('user-menu');
    await cmd.browser_expect_visible('logout-btn');
  });

  test('TC044 - Mobile menu toggle is clickable without errors', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('mobile-menu-toggle');
    await cmd.browser_click('mobile-menu-toggle');
  });

  test('TC045 - Navigating directly to profile while authenticated works', async ({ cmd }) => {
    await cmd.browser_navigate('/profile.html');
    await cmd.browser_expect_visible('profile-form');
  });

  /* ── Extended navigation tests ───────────────────────────────────────── */

  test('TC212 - Categories nav link navigates to tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('nav-categories');
    await cmd.browser_expect_url(/tasks/);
  });

  test('TC213 - Mobile menu toggle shows mobile nav links', async ({ cmd, page }) => {
    await cmd.browser_navigate('/dashboard.html');
    const mobileBefore = await page.locator('#mobile-nav').isVisible();
    await cmd.browser_click('mobile-menu-toggle');
    const mobileAfter = await page.locator('#mobile-nav').isVisible();
    expect(mobileAfter).toBe(!mobileBefore);
  });

  test('TC214 - Active nav link has underline class on tasks page', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    const cls = await page.getByTestId('nav-tasks').getAttribute('class');
    expect(cls).toContain('underline');
  });

  test('TC215 - Active nav link has underline class on profile page', async ({ cmd, page }) => {
    await cmd.browser_navigate('/profile.html');
    const cls = await page.getByTestId('nav-profile').getAttribute('class');
    expect(cls).toContain('underline');
  });

  test('TC216 - User menu dropdown shows Profile and Settings links', async ({ cmd, page }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_click('user-menu');
    const text = await page.getByTestId('user-menu-dropdown').textContent();
    expect(text).toContain('My Profile');
    expect(text).toContain('Settings');
  });

  test('TC217 - Nav logo href points to /dashboard.html', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_expect_attr('nav-logo', 'href', '/dashboard.html');
  });

  test('TC218 - 404 back home button redirects away from 404 page', async ({ cmd }) => {
    await cmd.browser_navigate('/this-does-not-exist.html');
    await cmd.browser_click('back-home-btn');
    await cmd.browser_expect_url(/login|dashboard/);
  });

});
