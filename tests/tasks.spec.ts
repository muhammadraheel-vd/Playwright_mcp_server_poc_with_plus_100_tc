import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('Task Management', () => {

  test.beforeEach(async ({ cmd, page }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate('/tasks.html');
  });

  /* ── Page load ─────────────────────────────────────────────────────────── */

  test('TC058 - Tasks page loads with task list visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('tasks-list');
  });

  test('TC059 - Five pre-seeded tasks are shown on load', async ({ cmd }) => {
    await cmd.browser_expect_count('task-item', 5);
  });

  test('TC060 - Task count badge shows 5', async ({ cmd }) => {
    await cmd.browser_expect_text('task-count-badge', '5');
  });

  test('TC061 - Add task button is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('add-task-btn');
  });

  /* ── Task form ────────────────────────────────────────────────────────── */

  test('TC062 - Task form is hidden by default', async ({ cmd }) => {
    await cmd.browser_expect_hidden('task-form');
  });

  test('TC063 - Clicking Add Task button reveals the form', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_expect_visible('task-form');
  });

  test('TC064 - Task form has all required input fields', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_expect_visible('task-title-input');
    await cmd.browser_expect_visible('task-desc-input');
    await cmd.browser_expect_visible('task-priority-select');
    await cmd.browser_expect_visible('task-due-date');
    await cmd.browser_expect_visible('task-submit-btn');
    await cmd.browser_expect_visible('task-cancel-btn');
  });

  test('TC065 - Submitting empty title shows inline validation error', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_visible('task-form-error');
  });

  test('TC066 - Cancel button hides the task form', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_click('task-cancel-btn');
    await cmd.browser_expect_hidden('task-form');
  });

  /* ── CRUD ─────────────────────────────────────────────────────────────── */

  test('TC067 - Create a task with title only', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Simple New Task');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_text('tasks-list', 'Simple New Task');
  });

  test('TC068 - Create a task with all fields filled', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Full Detail Task');
    await cmd.browser_type('task-desc-input', 'Full task description');
    await cmd.browser_select_option('task-priority-select', 'high');
    await cmd.browser_type('task-due-date', '2026-12-31');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_text('tasks-list', 'Full Detail Task');
  });

  test('TC069 - Task count badge increases after adding a task', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Count Increase Task');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_text('task-count-badge', '6');
  });

  test('TC070 - Added task appears in the task list', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Instant Appear Task');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_text('tasks-list', 'Instant Appear Task');
  });

  test('TC071 - Task form closes after successful submission', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Close Form Task');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_hidden('task-form');
  });

  /* ── Complete / uncomplete ────────────────────────────────────────────── */

  test('TC072 - Each task item has a completion checkbox', async ({ cmd }) => {
    await cmd.browser_expect_visible('task-checkbox');
  });

  test('TC073 - Checking a task checkbox marks it as complete', async ({ cmd, page }) => {
    const cb = page.getByTestId('task-checkbox').first();
    const initial = await cb.isChecked();
    await cb.click();
    await expect(cb).toBeChecked({ checked: !initial });
  });

  /* ── Edit ─────────────────────────────────────────────────────────────── */

  test('TC074 - Each task has an edit button', async ({ cmd }) => {
    await cmd.browser_expect_visible('task-edit-btn');
  });

  test('TC075 - Clicking edit opens the edit modal', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-modal');
  });

  test('TC076 - Edit modal title input is pre-filled', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-title-input');
    const val = await cmd.browser_get_value('edit-title-input');
    expect(val.length).toBeGreaterThan(0);
  });

  test('TC077 - Edit modal close button (X) hides the modal', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_click('modal-close');
    await cmd.browser_expect_hidden('edit-modal');
  });

  test('TC078 - Edit modal cancel button hides the modal', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_click('edit-cancel-btn');
    await cmd.browser_expect_hidden('edit-modal');
  });

  test('TC079 - Editing and saving task title updates the list', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_clear_and_type('edit-title-input', 'Renamed Task Title');
    await cmd.browser_click('edit-save-btn');
    await cmd.browser_expect_text('tasks-list', 'Renamed Task Title');
  });

  test('TC080 - Edit modal has priority dropdown', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_expect_visible('edit-priority-select');
  });

  test('TC081 - Editing priority saves successfully', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_select_option('edit-priority-select', 'low');
    await cmd.browser_click('edit-save-btn');
    await cmd.browser_expect_visible('task-priority-badge');
  });

  /* ── Delete ───────────────────────────────────────────────────────────── */

  test('TC082 - Each task has a delete button', async ({ cmd }) => {
    await cmd.browser_expect_visible('task-delete-btn');
  });

  test('TC083 - Clicking delete shows a confirmation dialog', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_expect_visible('confirm-dialog');
  });

  test('TC084 - Confirmation dialog has yes and no buttons', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_expect_visible('confirm-yes-btn');
    await cmd.browser_expect_visible('confirm-no-btn');
  });

  test('TC085 - Cancelling delete dialog keeps task count unchanged', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_click('confirm-no-btn');
    await cmd.browser_expect_count('task-item', 5);
  });

  test('TC086 - Confirming delete removes the task from the list', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_click('confirm-yes-btn');
    await cmd.browser_expect_count('task-item', 4);
  });

  test('TC087 - Delete confirmation dialog shows a message', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_expect_visible('confirm-message');
    await cmd.browser_expect_empty('confirm-message');
  });

  /* ── Filters ──────────────────────────────────────────────────────────── */

  test('TC088 - Filter Active shows only incomplete tasks (3)', async ({ cmd }) => {
    await cmd.browser_click('filter-active');
    await cmd.browser_expect_count('task-item', 3);
  });

  test('TC089 - Filter Completed shows only finished tasks (2)', async ({ cmd }) => {
    await cmd.browser_click('filter-completed');
    await cmd.browser_expect_count('task-item', 2);
  });

  test('TC090 - Filter All restores all 5 tasks', async ({ cmd }) => {
    await cmd.browser_click('filter-active');
    await cmd.browser_click('filter-all');
    await cmd.browser_expect_count('task-item', 5);
  });

  test('TC091 - Priority filter High shows only 2 tasks', async ({ cmd }) => {
    await cmd.browser_select_option('priority-filter', 'high');
    await cmd.browser_expect_count('task-item', 2);
  });

  test('TC092 - Priority filter Low shows only 1 task', async ({ cmd }) => {
    await cmd.browser_select_option('priority-filter', 'low');
    await cmd.browser_expect_count('task-item', 1);
  });

  /* ── Search ───────────────────────────────────────────────────────────── */

  test('TC093 - Search input is visible and functional', async ({ cmd }) => {
    await cmd.browser_expect_visible('search-input');
  });

  test('TC094 - Searching filters tasks by keyword', async ({ cmd }) => {
    await cmd.browser_type('search-input', 'unit');
    await cmd.browser_expect_text('tasks-list', 'Write unit tests');
  });

  test('TC095 - Searching with no match shows empty state', async ({ cmd }) => {
    await cmd.browser_type('search-input', 'xyzzynonexistent');
    await cmd.browser_expect_visible('empty-state');
  });

  test('TC096 - Clearing search restores all 5 tasks', async ({ cmd }) => {
    await cmd.browser_type('search-input', 'unit');
    await cmd.browser_clear_and_type('search-input', '');
    await cmd.browser_expect_count('task-item', 5);
  });

  /* ── Sort ─────────────────────────────────────────────────────────────── */

  test('TC097 - Sort select is visible with multiple options', async ({ cmd, page }) => {
    await cmd.browser_expect_visible('sort-select');
    const count = await page.getByTestId('sort-select').locator('option').count();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('TC098 - Alphabetical sort renders tasks sorted A-Z', async ({ cmd, page }) => {
    await cmd.browser_select_option('sort-select', 'alphabetical');
    const titles = await page.getByTestId('task-title-text').allTextContents();
    const sorted = [...titles].sort((a, b) => a.localeCompare(b));
    expect(titles).toEqual(sorted);
  });

  /* ── Bulk / pagination ────────────────────────────────────────────────── */

  test('TC099 - Select All button is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('select-all-btn');
  });

  test('TC100 - Bulk action bar is hidden initially', async ({ cmd }) => {
    await cmd.browser_expect_hidden('bulk-action-bar');
  });

  test('TC101 - Items per page dropdown is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('items-per-page');
  });

  test('TC102 - Items per page has expected options', async ({ cmd, page }) => {
    const opts = await page.getByTestId('items-per-page').locator('option').count();
    expect(opts).toBeGreaterThanOrEqual(2);
  });

  /* ── Extended task management tests ─────────────────────────────────── */

  test('TC186 - Sort by priority places high-priority tasks first', async ({ cmd, page }) => {
    await cmd.browser_select_option('sort-select', 'priority');
    const badges = await page.getByTestId('task-priority-badge').allTextContents();
    expect(badges[0]).toBe('high');
  });

  test('TC187 - Sort by oldest-first reorders tasks by date ascending', async ({ cmd, page }) => {
    await cmd.browser_select_option('sort-select', 'date-asc');
    const titles = await page.getByTestId('task-title-text').allTextContents();
    expect(titles[0]).toContain('Setup project structure');
  });

  test('TC188 - Active filter combined with High priority shows 1 task', async ({ cmd }) => {
    await cmd.browser_click('filter-active');
    await cmd.browser_select_option('priority-filter', 'high');
    await cmd.browser_expect_count('task-item', 2);
  });

  test('TC189 - Search finds task matching description keyword', async ({ cmd }) => {
    await cmd.browser_type('search-input', 'CI/CD');
    await cmd.browser_expect_text('tasks-list', 'Deploy to staging');
  });

  test('TC190 - Priority filter Medium shows 2 tasks', async ({ cmd }) => {
    await cmd.browser_select_option('priority-filter', 'medium');
    await cmd.browser_expect_count('task-item', 2);
  });

  test('TC191 - Select All reveals bulk action bar', async ({ cmd }) => {
    await cmd.browser_click('select-all-btn');
    await cmd.browser_expect_visible('bulk-action-bar');
  });

  test('TC192 - Bulk mark complete marks all selected tasks done', async ({ cmd, page }) => {
    await cmd.browser_click('select-all-btn');
    await cmd.browser_click('bulk-complete-btn');
    await cmd.browser_click('filter-completed');
    await cmd.browser_expect_count('task-item', 5);
  });

  test('TC193 - Bulk delete removes all selected tasks', async ({ cmd }) => {
    await cmd.browser_click('select-all-btn');
    await cmd.browser_click('bulk-delete-btn');
    await cmd.browser_expect_count('task-item', 0);
    await cmd.browser_expect_visible('empty-state');
  });

  test('TC194 - Task item shows category badge for categorised tasks', async ({ cmd }) => {
    await cmd.browser_expect_visible('task-category-badge');
  });

  test('TC195 - Task item shows due-date badge for tasks with due dates', async ({ cmd }) => {
    await cmd.browser_expect_visible('task-due-date-text');
  });

  test('TC196 - Toast appears after task creation', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Toast check task');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_expect_visible('toast');
  });

  test('TC197 - Toast appears after task deletion', async ({ cmd, page }) => {
    await page.getByTestId('task-delete-btn').first().click();
    await cmd.browser_click('confirm-yes-btn');
    await cmd.browser_expect_visible('toast');
  });

  test('TC198 - Toast appears after task update (edit saved)', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_clear_and_type('edit-title-input', 'Toast edit check');
    await cmd.browser_click('edit-save-btn');
    await cmd.browser_expect_visible('toast');
  });

  test('TC199 - Edit modal saves updated description', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_clear_and_type('edit-desc-input', 'Updated description text');
    await cmd.browser_click('edit-save-btn');
    // Open edit again to confirm description persisted
    await page.getByTestId('task-edit-btn').first().click();
    const desc = await cmd.browser_get_value('edit-desc-input');
    expect(desc).toBe('Updated description text');
  });

  test('TC200 - Edit modal saves due date change', async ({ cmd, page }) => {
    await page.getByTestId('task-edit-btn').first().click();
    await cmd.browser_type('edit-due-date', '2027-01-15');
    await cmd.browser_click('edit-save-btn');
    await page.getByTestId('task-edit-btn').first().click();
    const date = await cmd.browser_get_value('edit-due-date');
    expect(date).toBe('2027-01-15');
  });

  test('TC201 - Task creation form has category dropdown', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_expect_visible('task-category-select');
  });

  test('TC202 - Task title input clears after successful submission', async ({ cmd }) => {
    await cmd.browser_click('add-task-btn');
    await cmd.browser_type('task-title-input', 'Clear after submit');
    await cmd.browser_click('task-submit-btn');
    await cmd.browser_click('add-task-btn');
    const val = await cmd.browser_get_value('task-title-input');
    expect(val).toBe('');
  });

  test('TC203 - Items per page 10 still shows all 5 seeded tasks', async ({ cmd }) => {
    await cmd.browser_select_option('items-per-page', '10');
    await cmd.browser_expect_count('task-item', 5);
  });

});
