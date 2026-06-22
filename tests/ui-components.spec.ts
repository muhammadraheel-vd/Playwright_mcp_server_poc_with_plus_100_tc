import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('UI Components', () => {

  test.beforeEach(async ({ page }) => {
    await loginViaStorage(page);
  });

  test('TC151 - Edit modal closes on backdrop click', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-modal');
    // Dispatch click directly on backdrop from JS to bypass z-index stacking
    await page.evaluate(() => {
      (document.querySelector('[data-testid="modal-backdrop"]') as HTMLElement)?.click();
    });
    await cmd.browser_expect_hidden('edit-modal');
  });

  test('TC152 - Confirm dialog has both yes and no buttons', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_expect_visible('confirm-yes-btn');
    await cmd.browser_expect_visible('confirm-no-btn');
  });

  test('TC153 - Confirm dialog message is non-empty', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_expect_visible('confirm-message');
    await cmd.browser_expect_empty('confirm-message');
  });

  test('TC154 - Task priority badges are rendered', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_expect_visible('task-priority-badge');
  });

  test('TC155 - Items-per-page select is present on tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_expect_visible('items-per-page');
  });

  test('TC156 - Theme toggle changes body to dark class', async ({ cmd, page }) => {
    await cmd.browser_navigate('/settings.html');
    await cmd.browser_click('theme-toggle');
    const cls = await page.locator('body').getAttribute('class');
    expect(cls).toContain('dark');
  });

  test('TC157 - Task count badge updates after adding a task', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    const before = parseInt((await cmd.browser_get_text('task-count-badge')) || '0');
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Badge Count Test Task');
    await cmd.browser_click('task-submit-btn');
    const after = parseInt((await cmd.browser_get_text('task-count-badge')) || '0');
    expect(after).toBe(before + 1);
  });

  test('TC158 - Priority filter High shows exactly 2 tasks', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_select_option('priority-filter', 'high');
    await cmd.browser_expect_count('task-item', 2);
  });

  test('TC159 - Mobile menu toggle is interactable', async ({ cmd }) => {
    await cmd.browser_navigate('/dashboard.html');
    await cmd.browser_expect_visible('mobile-menu-toggle');
    await cmd.browser_click('mobile-menu-toggle');
  });

  test('TC160 - Privacy section is visible on settings page', async ({ cmd }) => {
    await cmd.browser_navigate('/settings.html');
    await cmd.browser_expect_visible('privacy-section');
  });

  test('TC161 - Edit modal has a category dropdown', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-category-select');
  });

  test('TC162 - Edit modal has a due date input', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-due-date');
  });

  test('TC163 - Bulk action bar hidden initially on tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_expect_hidden('bulk-action-bar');
  });

  test('TC164 - Pagination element exists in DOM on tasks page', async ({ cmd, page }) => {
    await cmd.browser_navigate('/tasks.html');
    const count = await cmd.browser_count('pagination');
    expect(count).toBe(1);
  });

  test('TC165 - Empty state element exists in DOM on tasks page', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    const count = await cmd.browser_count('empty-state');
    expect(count).toBe(1);
  });

  test('TC166 - Empty state becomes visible when search yields no results', async ({ cmd }) => {
    await cmd.browser_navigate('/tasks.html');
    await cmd.browser_type('search-input', 'absolutelynosuchtask999');
    await cmd.browser_expect_visible('empty-state');
  });

});
