import { test, expect } from './fixtures/browser-commands';
import { loginViaStorage } from './helpers/auth.helper';

test.describe('Profile', () => {

  test.beforeEach(async ({ cmd, page }) => {
    await loginViaStorage(page);
    await cmd.browser_navigate('/profile.html');
  });

  test('TC117 - Profile page loads with form visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('profile-form');
  });

  test('TC118 - Profile name input is pre-filled with user name', async ({ cmd }) => {
    const val = await cmd.browser_get_value('profile-name-input');
    expect(val).toBe('Test User');
  });

  test('TC119 - Profile email input is pre-filled with user email', async ({ cmd }) => {
    const val = await cmd.browser_get_value('profile-email-input');
    expect(val).toBe('testuser@test.com');
  });

  test('TC120 - Profile email input is disabled (read-only)', async ({ cmd }) => {
    await cmd.browser_expect_disabled('profile-email-input');
  });

  test('TC121 - Profile avatar element is visible', async ({ cmd }) => {
    await cmd.browser_expect_visible('profile-avatar');
  });

  test('TC122 - Avatar shows first letter of user name', async ({ cmd }) => {
    await cmd.browser_expect_text('profile-avatar', 'T');
  });

  test('TC123 - Profile save button is present', async ({ cmd }) => {
    await cmd.browser_expect_visible('profile-save-btn');
  });

  test('TC124 - Editing name and saving shows success message', async ({ cmd }) => {
    await cmd.browser_clear_and_type('profile-name-input', 'Updated Test Name');
    await cmd.browser_click('profile-save-btn');
    await cmd.browser_expect_visible('profile-success');
  });

  test('TC125 - Profile success message is hidden initially', async ({ cmd }) => {
    await cmd.browser_expect_hidden('profile-success');
  });

  test('TC126 - Cancel button reloads original profile data', async ({ cmd }) => {
    await cmd.browser_type('profile-name-input', 'Unsaved Name');
    await cmd.browser_click('profile-cancel-btn');
    const val = await cmd.browser_get_value('profile-name-input');
    expect(val).toBe('Test User');
  });

  test('TC127 - Change password button is present', async ({ cmd }) => {
    await cmd.browser_expect_visible('change-password-btn');
  });

  test('TC128 - Password form is hidden initially', async ({ cmd }) => {
    await cmd.browser_expect_hidden('password-form');
  });

  test('TC129 - Clicking change password button reveals the form', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_expect_visible('password-form');
  });

  test('TC130 - Password form has old, new, and confirm fields', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_expect_visible('old-password-input');
    await cmd.browser_expect_visible('new-password-input');
    await cmd.browser_expect_visible('confirm-password-input');
    await cmd.browser_expect_visible('password-save-btn');
  });

  test('TC131 - Incorrect current password shows password error', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_type('old-password-input', 'WrongOldPassword!');
    await cmd.browser_type('new-password-input', 'NewPass@123');
    await cmd.browser_type('confirm-password-input', 'NewPass@123');
    await cmd.browser_click('password-save-btn');
    await cmd.browser_expect_visible('password-error');
  });

  test('TC132 - Delete account button is present in danger zone', async ({ cmd }) => {
    await cmd.browser_expect_visible('delete-account-btn');
  });

  test('TC133 - Avatar upload button is visible; file input is hidden', async ({ cmd }) => {
    await cmd.browser_expect_visible('avatar-upload-btn');
    await cmd.browser_expect_hidden('avatar-upload');
  });

  /* ── Extended profile tests ──────────────────────────────────────────── */

  test('TC219 - Saving empty name shows profile-error message', async ({ cmd }) => {
    await cmd.browser_clear_and_type('profile-name-input', '');
    await cmd.browser_click('profile-save-btn');
    await cmd.browser_expect_visible('profile-error');
  });

  test('TC220 - Profile error is hidden on initial page load', async ({ cmd }) => {
    await cmd.browser_expect_hidden('profile-error');
  });

  test('TC221 - Saving updated name updates avatar initial letter', async ({ cmd }) => {
    await cmd.browser_clear_and_type('profile-name-input', 'Zara Smith');
    await cmd.browser_click('profile-save-btn');
    await cmd.browser_expect_text('profile-avatar', 'Z');
  });

  test('TC222 - Password form cancel button hides the form', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_expect_visible('password-form');
    await cmd.browser_click('password-cancel-btn');
    await cmd.browser_expect_hidden('password-form');
  });

  test('TC223 - Password mismatch in change-password shows error', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_type('old-password-input', 'Test@123');
    await cmd.browser_type('new-password-input', 'NewPass@123');
    await cmd.browser_type('confirm-password-input', 'Different@999');
    await cmd.browser_click('password-save-btn');
    await cmd.browser_expect_visible('password-error');
    await cmd.browser_expect_text('password-error', /match/i);
  });

  test('TC224 - New password too short shows error', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_type('old-password-input', 'Test@123');
    await cmd.browser_type('new-password-input', 'ab');
    await cmd.browser_type('confirm-password-input', 'ab');
    await cmd.browser_click('password-save-btn');
    await cmd.browser_expect_visible('password-error');
    await cmd.browser_expect_text('password-error', /6 char/i);
  });

  test('TC225 - Correct password change shows password success message', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_type('old-password-input', 'Test@123');
    await cmd.browser_type('new-password-input', 'NewPass@456');
    await cmd.browser_type('confirm-password-input', 'NewPass@456');
    await cmd.browser_click('password-save-btn');
    await cmd.browser_expect_visible('password-success');
  });

  test('TC226 - Delete account button triggers demo alert', async ({ cmd, page }) => {
    let alertFired = false;
    page.on('dialog', async dialog => {
      alertFired = true;
      await dialog.dismiss();
    });
    await cmd.browser_click('delete-account-btn');
    expect(alertFired).toBe(true);
  });

  test('TC227 - Password success message is hidden initially', async ({ cmd }) => {
    await cmd.browser_click('change-password-btn');
    await cmd.browser_expect_hidden('password-success');
  });

});
