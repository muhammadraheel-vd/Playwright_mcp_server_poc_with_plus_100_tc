/**
 * Reusable browser commands — names mirror the @playwright/mcp tool set.
 *
 * Every test imports { test, expect } from THIS file instead of '@playwright/test'.
 * The `cmd` fixture exposes MCP-style commands bound to the active Playwright page,
 * so tests read identically to how the MCP client calls MCP tools.
 *
 * MCP tool → fixture method mapping:
 *   browser_navigate         → cmd.browser_navigate(url)
 *   browser_navigate_back    → cmd.browser_navigate_back()
 *   browser_click            → cmd.browser_click(testId)
 *   browser_type             → cmd.browser_type(testId, text)
 *   browser_select_option    → cmd.browser_select_option(testId, value)
 *   browser_check            → cmd.browser_check(testId)
 *   browser_take_screenshot  → cmd.browser_take_screenshot(filename?)
 *   browser_get_url          → cmd.browser_get_url()
 *   browser_get_text         → cmd.browser_get_text(testId)
 *   browser_is_visible       → cmd.browser_is_visible(testId)
 *   browser_wait_for         → cmd.browser_wait_for(testId, state?)
 *   browser_set_storage      → cmd.browser_set_storage(key, value)
 *   (fixture-only)           → cmd.browser_evaluate(fn)  — page.evaluate(), no MCP equivalent
 *   browser_expect_url       → cmd.browser_expect_url(pattern)
 *   browser_expect_visible   → cmd.browser_expect_visible(testId)
 *   browser_expect_hidden    → cmd.browser_expect_hidden(testId)
 *   browser_expect_text      → cmd.browser_expect_text(testId, text)
 *   browser_expect_count     → cmd.browser_expect_count(testId, n)
 *   browser_expect_value     → cmd.browser_expect_value(testId, value)
 *   browser_expect_checked   → cmd.browser_expect_checked(testId, checked?)
 *   browser_expect_disabled  → cmd.browser_expect_disabled(testId)
 *   browser_expect_attr      → cmd.browser_expect_attr(testId, attr, value)
 */

import { test as base, expect, Page, Locator } from '@playwright/test';

// ── Command interface ─────────────────────────────────────────────────────────

export interface BrowserCommands {
  // Navigation
  browser_navigate(url: string): Promise<void>;
  browser_navigate_back(): Promise<void>;
  browser_reload(): Promise<void>;

  // Interaction
  browser_click(testId: string, options?: { force?: boolean }): Promise<void>;
  browser_type(testId: string, text: string): Promise<void>;
  browser_clear_and_type(testId: string, text: string): Promise<void>;
  browser_select_option(testId: string, value: string): Promise<void>;
  browser_check(testId: string): Promise<void>;
  browser_uncheck(testId: string): Promise<void>;

  // Capture
  browser_take_screenshot(filename?: string): Promise<void>;

  // Getters
  browser_get_url(): string;
  browser_get_text(testId: string): Promise<string | null>;
  browser_get_value(testId: string): Promise<string>;
  browser_is_visible(testId: string): Promise<boolean>;
  browser_is_checked(testId: string): Promise<boolean>;
  browser_count(testId: string): Promise<number>;

  // Wait helpers
  browser_wait_for(testId: string, state?: 'visible' | 'hidden' | 'attached'): Promise<void>;
  browser_wait_for_url(pattern: string | RegExp): Promise<void>;

  // Storage / evaluation
  browser_set_storage(key: string, value: unknown): Promise<void>;
  browser_evaluate<T>(fn: () => T): Promise<T>;

  // Assertions (wrapped expect calls)
  browser_expect_url(pattern: string | RegExp): Promise<void>;
  browser_expect_visible(testId: string): Promise<void>;
  browser_expect_hidden(testId: string): Promise<void>;
  browser_expect_text(testId: string, text: string | RegExp): Promise<void>;
  browser_expect_count(testId: string, n: number): Promise<void>;
  browser_expect_value(testId: string, value: string): Promise<void>;
  browser_expect_checked(testId: string, checked?: boolean): Promise<void>;
  browser_expect_disabled(testId: string): Promise<void>;
  browser_expect_attr(testId: string, attr: string, value: string | RegExp): Promise<void>;
  browser_expect_empty(testId: string): Promise<void>;

  // Raw locator access for edge cases
  locator(testId: string): Locator;
}

// ── Factory ───────────────────────────────────────────────────────────────────

function buildCommands(page: Page): BrowserCommands {
  const loc = (id: string) => page.getByTestId(id);

  return {
    // ── Navigation ──────────────────────────────────────────────────────────
    browser_navigate:       (url)      => page.goto(url).then(() => {}),
    browser_navigate_back:  ()         => page.goBack().then(() => {}),
    browser_reload:         ()         => page.reload().then(() => {}),

    // ── Interaction ─────────────────────────────────────────────────────────
    browser_click:          (id, opts) => loc(id).click(opts),
    browser_type:           (id, text) => loc(id).fill(text),
    browser_clear_and_type: async (id, text) => { await loc(id).clear(); await loc(id).fill(text); },
    browser_select_option:  (id, val)  => loc(id).selectOption(val).then(() => {}),
    browser_check:          (id)       => loc(id).check(),
    browser_uncheck:        (id)       => loc(id).uncheck(),

    // ── Capture ─────────────────────────────────────────────────────────────
    browser_take_screenshot: (f = 'screenshot.png') =>
      page.screenshot({ path: `test-results/screenshots/${f}` }).then(() => {}),

    // ── Getters ─────────────────────────────────────────────────────────────
    browser_get_url:        ()         => page.url(),
    browser_get_text:       (id)       => loc(id).textContent(),
    browser_get_value:      (id)       => loc(id).inputValue(),
    browser_is_visible:     (id)       => loc(id).isVisible(),
    browser_is_checked:     (id)       => loc(id).isChecked(),
    browser_count:          (id)       => loc(id).count(),

    // ── Wait helpers ────────────────────────────────────────────────────────
    browser_wait_for:       (id, s)    => loc(id).first().waitFor({ state: s ?? 'visible' }),
    browser_wait_for_url:   (pat)      => page.waitForURL(pat),

    // ── Storage / evaluation ─────────────────────────────────────────────────
    browser_set_storage:    (key, val) => page.evaluate(
      ([k, v]) => localStorage.setItem(k, JSON.stringify(v)),
      [key, val] as [string, unknown]
    ),
    browser_evaluate:       (fn)       => page.evaluate(fn),

    // ── Assertions ───────────────────────────────────────────────────────────
    // Use .first() on all assertions so tests still work when a testId matches
    // multiple elements (e.g. task-item, task-edit-btn repeated per task row).
    browser_expect_url:     (pat)      => expect(page).toHaveURL(pat),
    browser_expect_visible: (id)       => expect(loc(id).first()).toBeVisible(),
    browser_expect_hidden:  (id)       => expect(loc(id).first()).toBeHidden(),
    browser_expect_text:    (id, txt)  => expect(loc(id).first()).toContainText(txt),
    browser_expect_count:   (id, n)    => expect(loc(id)).toHaveCount(n),
    browser_expect_value:   (id, val)  => expect(loc(id).first()).toHaveValue(val),
    browser_expect_checked: (id, c)    => expect(loc(id).first()).toBeChecked({ checked: c ?? true }),
    browser_expect_disabled:(id)       => expect(loc(id).first()).toBeDisabled(),
    browser_expect_attr:    (id, a, v) => expect(loc(id).first()).toHaveAttribute(a, v),
    browser_expect_empty:   (id)       => expect(loc(id).first()).not.toBeEmpty(),

    // ── Raw locator ──────────────────────────────────────────────────────────
    locator:                (id)       => loc(id),
  };
}

// ── Playwright fixture ────────────────────────────────────────────────────────

type Fixtures = { cmd: BrowserCommands };

export const test = base.extend<Fixtures>({
  cmd: async ({ page }, use) => {
    await use(buildCommands(page));
  },
});

export { expect };
