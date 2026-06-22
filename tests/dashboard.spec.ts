import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('Dashboard', () => {

  test.beforeEach(async ({ cmd, page }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate('/dashboard.html');
  });

  test('TC046 - Dashboard page loads and welcome message is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('dashboard-welcome');
  });

  test('TC047 - Welcome message contains the user full name', async ({ cmd }) => {
    await cmd.browser_expect_text('dashboard-welcome', 'Test User');
  });

  test('TC048 - Total tasks stat shows correct count (5)', async ({ cmd }) => {
    await cmd.browser_expect_visible('total-tasks');
    await cmd.browser_expect_text('total-tasks', '5');
  });

  test('TC049 - Completed tasks count shows correct value (2)', async ({ cmd }) => {
    await cmd.browser_expect_text('completed-count', '2');
  });

  test('TC050 - Pending tasks count shows correct value (3)', async ({ cmd }) => {
    await cmd.browser_expect_text('pending-count', '3');
  });

  test('TC051 - High priority tasks count shows correct value (2)', async ({ cmd }) => {
    await cmd.browser_expect_text('high-priority-count', '2');
  });

  test('TC052 - Recent tasks section is visible on dashboard', async ({ cmd }) => {
    await cmd.browser_expect_visible('recent-tasks');
  });

  test('TC053 - Recent tasks section contains task items', async ({ cmd }) => {
    await cmd.browser_wait_for('recent-task-item');
    await cmd.browser_expect_visible('recent-task-item');
  });

  test('TC054 - Quick add task input is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('quick-task-input');
  });

  test('TC055 - Quick add button is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('quick-add-btn');
  });

  test('TC056 - Quick add task increases total task count', async ({ cmd }) => {
    await cmd.browser_type('quick-task-input', 'Quick dashboard task');
    await cmd.browser_click('quick-add-btn');
    await cmd.browser_reload();
    await cmd.browser_expect_text('total-tasks', '6');
  });

  test('TC057 - Dashboard page title element is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('page-title');
    await cmd.browser_expect_text('page-title', 'Dashboard');
  });

  /* ── Extended dashboard tests ────────────────────────────────────────── */

  test('TC178 - Quick add with empty input does not increment task count', async ({ cmd }) => {
    const before = await cmd.browser_get_text('total-tasks');
    await cmd.browser_click('quick-add-btn');
    const after = await cmd.browser_get_text('total-tasks');
    expect(after).toBe(before);
  });

  test('TC179 - Quick add clears input field after successful add', async ({ cmd }) => {
    await cmd.browser_type('quick-task-input', 'Temp task');
    await cmd.browser_click('quick-add-btn');
    const val = await cmd.browser_get_value('quick-task-input');
    expect(val).toBe('');
  });

  test('TC180 - Quick add shows toast notification', async ({ cmd }) => {
    await cmd.browser_type('quick-task-input', 'Toast test task');
    await cmd.browser_click('quick-add-btn');
    await cmd.browser_expect_visible('toast');
  });

  test('TC181 - Recent tasks shows maximum 3 items', async ({ cmd }) => {
    const count = await cmd.browser_count('recent-task-item');
    expect(count).toBeLessThanOrEqual(3);
  });

  test('TC182 - Pending count increases by 1 after quick add', async ({ cmd }) => {
    const before = parseInt((await cmd.browser_get_text('pending-count')) ?? '0');
    await cmd.browser_type('quick-task-input', 'Pending increment task');
    await cmd.browser_click('quick-add-btn');
    const after = parseInt((await cmd.browser_get_text('pending-count')) ?? '0');
    expect(after).toBe(before + 1);
  });

  test('TC183 - Quick add form submits via Enter key', async ({ cmd, page }) => {
    const before = parseInt((await cmd.browser_get_text('total-tasks')) ?? '0');
    await cmd.browser_type('quick-task-input', 'Enter key task');
    await page.keyboard.press('Enter');
    const after = parseInt((await cmd.browser_get_text('total-tasks')) ?? '0');
    expect(after).toBe(before + 1);
  });

  test('TC184 - Welcome message includes "Welcome back" prefix', async ({ cmd }) => {
    await cmd.browser_expect_text('dashboard-welcome', /Welcome back/i);
  });

  test('TC185 - Quick-add form element exists in DOM', async ({ cmd }) => {
    await cmd.browser_expect_visible('quick-add-form');
  });

});
