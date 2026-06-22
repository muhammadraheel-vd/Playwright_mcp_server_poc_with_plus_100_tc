import { test, expect } from "./fixtures/browser-commands";
import { loginViaStorage } from "./helpers/auth.helper";

test.describe("Categories", () => {
  test.beforeEach(async ({ cmd, page }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate("/tasks.html");
  });

  test("TC103 - Category list section is visible on tasks page", async ({
    cmd,
  }) => {
    await cmd.browser_expect_visible("category-list");
  });

  test("TC104 - Four pre-seeded categories are displayed", async ({ cmd }) => {
    await cmd.browser_expect_count("category-item", 4);
  });

  test("TC105 - Add category button is present", async ({ cmd }) => {
    await cmd.browser_expect_visible("add-category-btn");
  });

  test("TC106 - Category form is hidden initially", async ({ cmd }) => {
    await cmd.browser_expect_hidden("category-form");
  });

  test("TC107 - Clicking Add Category button shows the category form", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_expect_visible("category-form");
  });

  test("TC108 - Category form has name input, color picker, and buttons", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_expect_visible("category-name-input");
    await cmd.browser_expect_visible("category-color-input");
    await cmd.browser_expect_visible("category-submit-btn");
    await cmd.browser_expect_visible("category-cancel-btn");
  });

  test("TC109 - Creating a new category adds it to the list", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_type("category-name-input", "Design");
    await cmd.browser_click("category-submit-btn");
    await cmd.browser_expect_text("category-list", "Design");
  });

  test("TC110 - Category count increases by 1 after creation", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_type("category-name-input", "Research");
    await cmd.browser_click("category-submit-btn");
    await cmd.browser_expect_count("category-item", 5);
  });

  test("TC111 - Category cancel button hides the form without adding", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_type("category-name-input", "Should Not Appear");
    await cmd.browser_click("category-cancel-btn");
    await cmd.browser_expect_hidden("category-form");
    await cmd.browser_expect_count("category-item", 4);
  });

  test("TC112 - Each category item has an edit button", async ({ cmd }) => {
    await cmd.browser_expect_visible("category-edit-btn");
  });

  test("TC113 - Each category item has a delete button", async ({ cmd }) => {
    await cmd.browser_expect_visible("category-delete-btn");
  });

  test("TC114 - Category name is displayed in each category item", async ({
    cmd,
  }) => {
    await cmd.browser_expect_visible("category-name");
    await cmd.browser_expect_empty("category-name");
  });

  test("TC115 - Category color swatch is rendered", async ({ cmd }) => {
    await cmd.browser_expect_visible("category-color");
  });

  test("TC116 - Category task count is visible per category", async ({
    cmd,
  }) => {
    await cmd.browser_expect_visible("category-task-count");
    await cmd.browser_expect_text("category-task-count", /task/i);
  });

  /* ── Extended category tests ─────────────────────────────────────────── */

  test("TC204 - Adding category with empty name does not add entry", async ({
    cmd,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_click("category-submit-btn");
    await cmd.browser_expect_count("category-item", 4);
  });

  test("TC205 - Deleting a category shows the confirm dialog", async ({
    cmd,
    page,
  }) => {
    await page.getByTestId("category-delete-btn").first().click();
    await cmd.browser_expect_visible("confirm-dialog");
  });

  test("TC206 - Confirming category delete reduces count to 3", async ({
    cmd,
    page,
  }) => {
    await page.getByTestId("category-delete-btn").first().click();
    await cmd.browser_click("confirm-yes-btn");
    await cmd.browser_expect_count("category-item", 3);
  });

  test("TC207 - Cancelling category delete keeps count at 4", async ({
    cmd,
    page,
  }) => {
    await page.getByTestId("category-delete-btn").first().click();
    await cmd.browser_click("confirm-no-btn");
    await cmd.browser_expect_count("category-item", 4);
  });

  test("TC208 - New category appears in task creation dropdown", async ({
    cmd,
    page,
  }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_type("category-name-input", "UniqueDropdownCat");
    await cmd.browser_click("category-submit-btn");
    await cmd.browser_click("add-task-btn");
    const opts = await page
      .getByTestId("task-category-select")
      .locator("option")
      .allTextContents();
    expect(opts.some((o) => o.includes("UniqueDropdownCat"))).toBe(true);
  });

  test("TC209 - Toast shown after creating a category", async ({ cmd }) => {
    await cmd.browser_click("add-category-btn");
    await cmd.browser_type("category-name-input", "ToastCat");
    await cmd.browser_click("category-submit-btn");
    await cmd.browser_expect_visible("toast");
  });

  test("TC210 - Toast shown after deleting a category", async ({
    cmd,
    page,
  }) => {
    await page.getByTestId("category-delete-btn").first().click();
    await cmd.browser_click("confirm-yes-btn");
    await cmd.browser_expect_visible("toast");
  });

  test("TC211 - Category edit prompt allows renaming", async ({
    cmd,
    page,
  }) => {
    page.on("dialog", async (dialog) => {
      await dialog.accept("Renamed Category");
    });
    await page.getByTestId("category-edit-btn").first().click();
    await cmd.browser_expect_text("category-list", "Renamed Category");
  });
});
