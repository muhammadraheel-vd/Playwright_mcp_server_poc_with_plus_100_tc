import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('Settings', () => {

  test.beforeEach(async ({ cmd, page }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate('/settings.html');
  });

  test('TC134 - Settings page loads with theme toggle visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('theme-toggle');
  });

  test('TC135 - Theme toggle label says "Dark Mode"', async ({ cmd }) => {
    await cmd.browser_expect_text('theme-label', /Dark Mode/i);
  });

  test('TC136 - Notifications toggle is present and clickable', async ({ cmd }) => {
    await cmd.browser_expect_visible('notifications-toggle');
    await cmd.browser_click('notifications-toggle');
    await cmd.browser_expect_checked('notifications-toggle', false);
  });

  test('TC137 - Email notifications toggle is present', async ({ cmd }) => {
    await cmd.browser_expect_visible('email-notifications-toggle');
  });

  test('TC138 - Language select contains at least 4 options', async ({ cmd, page }) => {
    await cmd.browser_expect_visible('language-select');
    const count = await page.getByTestId('language-select').locator('option').count();
    expect(count).toBeGreaterThanOrEqual(4);
  });

  test('TC139 - Date format select is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('date-format-select');
  });

  test('TC140 - Date format select has at least 3 options', async ({ cmd, page }) => {
    const count = await page.getByTestId('date-format-select').locator('option').count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('TC141 - Save settings button is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('settings-save-btn');
  });

  test('TC142 - Clicking Save shows the saved confirmation message', async ({ cmd }) => {
    await cmd.browser_click('settings-save-btn');
    await cmd.browser_expect_visible('settings-saved-msg');
    await cmd.browser_expect_text('settings-saved-msg', /saved/i);
  });

  test('TC143 - Saved message is hidden on initial page load', async ({ cmd }) => {
    await cmd.browser_expect_hidden('settings-saved-msg');
  });

  test('TC144 - Reset settings button is present', async ({ cmd }) => {
    await cmd.browser_expect_visible('reset-settings-btn');
  });

  test('TC145 - Export data button is present', async ({ cmd }) => {
    await cmd.browser_expect_visible('export-data-btn');
  });

  test('TC146 - Privacy section is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('privacy-section');
  });

  test('TC147 - Enabling dark mode adds dark class to body', async ({ cmd, page }) => {
    await cmd.browser_check('theme-toggle');
    const cls = await page.locator('body').getAttribute('class');
    expect(cls).toContain('dark');
  });

  test('TC148 - Selecting a different language updates the select value', async ({ cmd }) => {
    await cmd.browser_select_option('language-select', 'fr');
    await cmd.browser_expect_value('language-select', 'fr');
  });

  test('TC149 - Selecting a different date format updates the value', async ({ cmd }) => {
    await cmd.browser_select_option('date-format-select', 'YYYY-MM-DD');
    await cmd.browser_expect_value('date-format-select', 'YYYY-MM-DD');
  });

  test('TC150 - Reset settings restores default language to English', async ({ cmd }) => {
    await cmd.browser_select_option('language-select', 'de');
    await cmd.browser_click('reset-settings-btn');
    await cmd.browser_expect_value('language-select', 'en');
  });

  /* ── Extended settings tests ─────────────────────────────────────────── */

  test('TC228 - Notifications toggle is checked by default (seeded as true)', async ({ cmd }) => {
    await cmd.browser_expect_checked('notifications-toggle', true);
  });

  test('TC229 - Email notifications toggle is unchecked by default (seeded as false)', async ({ cmd }) => {
    await cmd.browser_expect_checked('email-notifications-toggle', false);
  });

  test('TC230 - Disabling dark mode removes dark class from body', async ({ cmd, page }) => {
    await cmd.browser_check('theme-toggle');
    let cls = await page.locator('body').getAttribute('class');
    expect(cls).toContain('dark');
    await cmd.browser_uncheck('theme-toggle');
    cls = await page.locator('body').getAttribute('class');
    expect(cls ?? '').not.toContain('dark');
  });

  test('TC231 - Saving settings persists language value to localStorage', async ({ cmd, page }) => {
    await cmd.browser_select_option('language-select', 'es');
    await cmd.browser_click('settings-save-btn');
    const stored = await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem('tm_settings') || '{}');
      return s.language;
    });
    expect(stored).toBe('es');
  });

  test('TC232 - Reset settings restores date format to MM/DD/YYYY', async ({ cmd }) => {
    await cmd.browser_select_option('date-format-select', 'YYYY-MM-DD');
    await cmd.browser_click('reset-settings-btn');
    await cmd.browser_expect_value('date-format-select', 'MM/DD/YYYY');
  });

  test('TC233 - Reset shows toast notification', async ({ cmd }) => {
    await cmd.browser_click('reset-settings-btn');
    await cmd.browser_expect_visible('toast');
  });

  test('TC234 - Privacy section contains Privacy Policy link text', async ({ cmd, page }) => {
    const text = await page.getByTestId('privacy-section').textContent();
    expect(text).toContain('Privacy Policy');
  });

  test('TC235 - Privacy section contains Terms of Service link text', async ({ cmd, page }) => {
    const text = await page.getByTestId('privacy-section').textContent();
    expect(text).toContain('Terms of Service');
  });

  test('TC236 - Export data button is clickable without error', async ({ cmd, page }) => {
    // Intercept the programmatic anchor click so no actual download fires in test
    await page.evaluate(() => {
      const orig = HTMLAnchorElement.prototype.click;
      (HTMLAnchorElement.prototype as any).click = function () {
        (window as any).__exportClicked = true;
      };
    });
    await cmd.browser_click('export-data-btn');
    const clicked = await page.evaluate(() => (window as any).__exportClicked);
    expect(clicked).toBe(true);
  });

  test('TC237 - Settings page heading shows "Settings"', async ({ cmd, page }) => {
    const heading = await page.locator('h2').first().textContent();
    expect(heading).toContain('Settings');
  });

});
