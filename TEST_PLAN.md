# TaskMaster Pro — Test Plan

**App:** TaskMaster Pro (localhost:3000)  
**Framework:** Playwright + TypeScript  
**Total Test Cases:** 237 (TC001–TC237)  
**Last Updated:** 2026-06-10

---

## 1. Scope

| Module | File | Range | Count |
|--------|------|-------|-------|
| Authentication (Login + Register) | `auth.spec.ts` | TC001–TC025, TC167–TC177 | 36 |
| Dashboard | `dashboard.spec.ts` | TC046–TC057, TC178–TC185 | 20 |
| Navigation | `navigation.spec.ts` | TC026–TC045, TC212–TC218 | 27 |
| Task Management | `tasks.spec.ts` | TC058–TC102, TC186–TC203 | 63 |
| Categories | `categories.spec.ts` | TC103–TC116, TC204–TC211 | 22 |
| Profile | `profile.spec.ts` | TC117–TC133, TC219–TC227 | 26 |
| Settings | `settings.spec.ts` | TC134–TC150, TC228–TC237 | 27 |
| UI Components | `ui-components.spec.ts` | TC151–TC166 | 16 |

---

## 2. Test Environment

- **Base URL:** http://localhost:3000
- **Browser:** Chromium (primary), Firefox
- **Auth strategy:** `loginViaStorage()` seeds localStorage; no UI round-trip per test
- **Test users:**
  - `testuser@test.com` / `Test@123` (primary)
  - `admin@test.com` / `Admin@123` (secondary)
- **Seed data:** 5 tasks (2 completed, 3 active, 2 high-priority), 4 categories

---

## 3. Test Cases

### 3.1 Authentication — TC001–TC025, TC167–TC177

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC001 | Login page loads with all required elements | Smoke | High |
| TC002 | Login page title contains app name | Smoke | High |
| TC003 | Login with valid credentials redirects to dashboard | Positive | High |
| TC004 | Login with invalid password shows error message | Negative | High |
| TC005 | Login with empty email shows validation error | Negative | High |
| TC006 | Login with empty password shows validation error | Negative | High |
| TC007 | Login with both fields empty shows error | Negative | High |
| TC008 | Login error div is hidden on page load | UI State | Medium |
| TC009 | Invalid email format shows format error | Negative | High |
| TC010 | Password toggle changes input type to text | Functional | Medium |
| TC011 | Clicking password toggle twice restores password type | Functional | Medium |
| TC012 | Register link navigates to registration page | Navigation | Medium |
| TC013 | Authenticated user redirected from login to dashboard | Auth | High |
| TC014 | Logout clears session and redirects to login | Auth | High |
| TC015 | After logout, protected pages redirect to login | Security | High |
| TC016 | Unauthenticated access to dashboard redirects to login | Security | High |
| TC017 | Unauthenticated access to tasks redirects to login | Security | High |
| TC018 | Remember me checkbox is present and toggleable | Functional | Low |
| TC019 | Registration page shows all form fields | Smoke | High |
| TC020 | Registration with mismatched passwords shows error | Negative | High |
| TC021 | Registration with already-registered email shows error | Negative | High |
| TC022 | Password strength indicator appears on typing | Functional | Medium |
| TC023 | Registration link on login page has correct href | UI | Low |
| TC024 | Login link on register page navigates back to login | Navigation | Medium |
| TC025 | Register page password toggle works | Functional | Medium |
| TC167 | Registration with empty name shows all-fields-required error | Negative | High |
| TC168 | Registration with invalid email format shows error | Negative | High |
| TC169 | Registration with password under 8 chars shows weak password error | Negative | High |
| TC170 | Registration with password missing complexity shows error | Negative | High |
| TC171 | Password strength shows "Weak" for short password | Functional | Medium |
| TC172 | Password strength shows "Medium" for 8+ char plain password | Functional | Medium |
| TC173 | Password strength shows "Strong" for complex password | Functional | Medium |
| TC174 | Successful registration shows success message | Positive | High |
| TC175 | Unauthenticated access to profile redirects to login | Security | High |
| TC176 | Unauthenticated access to settings redirects to login | Security | High |
| TC177 | Admin user can log in with their credentials | Positive | Medium |

---

### 3.2 Dashboard — TC046–TC057, TC178–TC185

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC046 | Dashboard page loads and welcome message is visible | Smoke | High |
| TC047 | Welcome message contains user full name | Functional | High |
| TC048 | Total tasks stat shows correct count (5) | Functional | High |
| TC049 | Completed tasks count shows correct value (2) | Functional | High |
| TC050 | Pending tasks count shows correct value (3) | Functional | High |
| TC051 | High priority tasks count shows correct value (2) | Functional | High |
| TC052 | Recent tasks section is visible | Smoke | Medium |
| TC053 | Recent tasks section contains task items | Functional | Medium |
| TC054 | Quick add task input is visible | Smoke | High |
| TC055 | Quick add button is visible | Smoke | High |
| TC056 | Quick add task increases total task count | Functional | High |
| TC057 | Dashboard page title element shows "Dashboard" | UI | Low |
| TC178 | Quick add with empty input does not increment task count | Negative | High |
| TC179 | Quick add clears input field after successful add | Functional | Medium |
| TC180 | Quick add shows toast notification | Functional | Medium |
| TC181 | Recent tasks shows maximum 3 items | Functional | Medium |
| TC182 | Pending count increases by 1 after quick add | Functional | High |
| TC183 | Quick add form submits via Enter key | Functional | Medium |
| TC184 | Welcome message includes "Welcome back" prefix | Functional | Low |
| TC185 | Quick-add form element exists in DOM | Smoke | Low |

---

### 3.3 Navigation — TC026–TC045, TC212–TC218

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC026 | Header nav is visible on dashboard | Smoke | High |
| TC027 | Nav logo is visible and contains brand name | Smoke | High |
| TC028 | Clicking Tasks nav link navigates to tasks | Navigation | High |
| TC029 | Clicking Profile nav link navigates to profile | Navigation | High |
| TC030 | Clicking Settings nav link navigates to settings | Navigation | High |
| TC031 | Clicking Dashboard nav link from tasks navigates home | Navigation | High |
| TC032 | Nav logo click from tasks navigates home | Navigation | Medium |
| TC033 | Header nav is visible on tasks page | Smoke | Medium |
| TC034 | Header nav is visible on profile page | Smoke | Medium |
| TC035 | Header nav is visible on settings page | Smoke | Medium |
| TC036 | Mobile menu toggle button is present | Smoke | Medium |
| TC037 | User menu shows signed-in username | Functional | High |
| TC038 | User menu dropdown appears on click | Functional | High |
| TC039 | User menu dropdown is hidden initially | UI State | Medium |
| TC040 | 404 page is shown for unknown routes | Functional | High |
| TC041 | Back home button on 404 page is clickable | Functional | Medium |
| TC042 | Nav categories link is present | Smoke | Medium |
| TC043 | Logout button appears in user dropdown | Functional | High |
| TC044 | Mobile menu toggle is clickable without errors | Functional | Low |
| TC045 | Navigating directly to profile while authenticated works | Auth | High |
| TC212 | Categories nav link navigates to tasks page | Navigation | Medium |
| TC213 | Mobile menu toggle shows mobile nav links | Functional | Medium |
| TC214 | Nav active link is highlighted on tasks page | UI | Low |
| TC215 | Nav active link is highlighted on profile page | UI | Low |
| TC216 | User menu dropdown shows Profile and Settings links | Functional | Medium |
| TC217 | Nav logo href points to /dashboard.html | UI | Low |
| TC218 | 404 back home button redirects away from 404 | Functional | Medium |

---

### 3.4 Task Management — TC058–TC102, TC186–TC203

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC058 | Tasks page loads with task list visible | Smoke | High |
| TC059 | Five pre-seeded tasks shown on load | Functional | High |
| TC060 | Task count badge shows 5 | Functional | High |
| TC061 | Add task button is visible | Smoke | High |
| TC062 | Task form is hidden by default | UI State | Medium |
| TC063 | Clicking Add Task button reveals the form | Functional | High |
| TC064 | Task form has all required input fields | Smoke | High |
| TC065 | Submitting empty title shows inline validation error | Negative | High |
| TC066 | Cancel button hides the task form | Functional | Medium |
| TC067 | Create a task with title only | Positive | High |
| TC068 | Create a task with all fields filled | Positive | High |
| TC069 | Task count badge increases after adding | Functional | High |
| TC070 | Added task appears in task list | Functional | High |
| TC071 | Task form closes after successful submission | Functional | Medium |
| TC072 | Each task item has a completion checkbox | Smoke | High |
| TC073 | Checking task checkbox marks it complete | Functional | High |
| TC074 | Each task has an edit button | Smoke | High |
| TC075 | Clicking edit opens the edit modal | Functional | High |
| TC076 | Edit modal title input is pre-filled | Functional | High |
| TC077 | Edit modal X button hides the modal | Functional | Medium |
| TC078 | Edit modal cancel button hides the modal | Functional | Medium |
| TC079 | Editing and saving task title updates the list | Functional | High |
| TC080 | Edit modal has priority dropdown | Smoke | Medium |
| TC081 | Editing priority saves successfully | Functional | High |
| TC082 | Each task has a delete button | Smoke | High |
| TC083 | Clicking delete shows a confirmation dialog | Functional | High |
| TC084 | Confirmation dialog has yes and no buttons | Smoke | High |
| TC085 | Cancelling delete dialog keeps task count unchanged | Negative | High |
| TC086 | Confirming delete removes the task | Functional | High |
| TC087 | Delete confirmation dialog shows a message | UI | Medium |
| TC088 | Filter Active shows only incomplete tasks (3) | Functional | High |
| TC089 | Filter Completed shows only finished tasks (2) | Functional | High |
| TC090 | Filter All restores all 5 tasks | Functional | High |
| TC091 | Priority filter High shows 2 tasks | Functional | High |
| TC092 | Priority filter Low shows 1 task | Functional | High |
| TC093 | Search input is visible | Smoke | High |
| TC094 | Searching filters tasks by keyword | Functional | High |
| TC095 | Searching with no match shows empty state | Negative | High |
| TC096 | Clearing search restores all 5 tasks | Functional | High |
| TC097 | Sort select has multiple options | Smoke | Medium |
| TC098 | Alphabetical sort renders tasks sorted A-Z | Functional | Medium |
| TC099 | Select All button is visible | Smoke | Medium |
| TC100 | Bulk action bar is hidden initially | UI State | Medium |
| TC101 | Items per page dropdown is visible | Smoke | Medium |
| TC102 | Items per page has expected options | Smoke | Low |
| TC186 | Sort by priority places high-priority tasks first | Functional | Medium |
| TC187 | Sort by oldest-first changes task order | Functional | Medium |
| TC188 | Active filter + high priority filter shows 1 task | Functional | High |
| TC189 | Search finds task matching description keyword | Functional | High |
| TC190 | Priority filter Medium shows 2 tasks | Functional | High |
| TC191 | Select All reveals bulk action bar | Functional | High |
| TC192 | Bulk mark complete marks all selected tasks done | Functional | High |
| TC193 | Bulk delete removes all selected tasks | Functional | High |
| TC194 | Task item shows category badge for categorised tasks | Functional | Medium |
| TC195 | Task item shows due-date badge for tasks with due dates | Functional | Medium |
| TC196 | Toast appears after task creation | Functional | Medium |
| TC197 | Toast appears after task deletion | Functional | Medium |
| TC198 | Toast appears after task update (edit saved) | Functional | Medium |
| TC199 | Edit modal saves updated description | Functional | High |
| TC200 | Edit modal saves due date change | Functional | High |
| TC201 | Task creation form has category dropdown | Smoke | Medium |
| TC202 | Task title input clears after successful submission | Functional | Medium |
| TC203 | Items per page 10 shows all 5 seeded tasks | Functional | Low |

---

### 3.5 Categories — TC103–TC116, TC204–TC211

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC103 | Category list section is visible | Smoke | High |
| TC104 | Four pre-seeded categories displayed | Functional | High |
| TC105 | Add category button is present | Smoke | High |
| TC106 | Category form is hidden initially | UI State | Medium |
| TC107 | Clicking Add Category shows the form | Functional | High |
| TC108 | Category form has name, color, and buttons | Smoke | High |
| TC109 | Creating a new category adds it to the list | Functional | High |
| TC110 | Category count increases by 1 after creation | Functional | High |
| TC111 | Cancel hides form without adding category | Negative | High |
| TC112 | Each category item has an edit button | Smoke | Medium |
| TC113 | Each category item has a delete button | Smoke | Medium |
| TC114 | Category name is displayed in each item | Smoke | Medium |
| TC115 | Category color swatch is rendered | UI | Low |
| TC116 | Category task count is visible per category | Functional | Medium |
| TC204 | Adding category with empty name does not add entry | Negative | High |
| TC205 | Deleting a category shows confirm dialog | Functional | High |
| TC206 | Confirming category delete reduces count to 3 | Functional | High |
| TC207 | Cancelling category delete keeps count at 4 | Negative | High |
| TC208 | New category appears in task creation dropdown | Integration | High |
| TC209 | Toast shown after creating category | Functional | Medium |
| TC210 | Toast shown after deleting category | Functional | Medium |
| TC211 | Category edit prompt allows renaming | Functional | High |

---

### 3.6 Profile — TC117–TC133, TC219–TC227

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC117 | Profile page loads with form visible | Smoke | High |
| TC118 | Profile name input pre-filled with user name | Functional | High |
| TC119 | Profile email input pre-filled with user email | Functional | High |
| TC120 | Profile email input is disabled (read-only) | UI | High |
| TC121 | Profile avatar element is visible | Smoke | Medium |
| TC122 | Avatar shows first letter of user name | Functional | Medium |
| TC123 | Profile save button is present | Smoke | High |
| TC124 | Editing name and saving shows success message | Positive | High |
| TC125 | Profile success message is hidden initially | UI State | Medium |
| TC126 | Cancel button reloads original profile data | Functional | High |
| TC127 | Change password button is present | Smoke | High |
| TC128 | Password form is hidden initially | UI State | Medium |
| TC129 | Clicking change password reveals the form | Functional | High |
| TC130 | Password form has old, new, and confirm fields | Smoke | High |
| TC131 | Incorrect current password shows error | Negative | High |
| TC132 | Delete account button is present in danger zone | Smoke | Medium |
| TC133 | Avatar upload button visible; file input hidden | UI | Low |
| TC219 | Saving empty name shows profile-error message | Negative | High |
| TC220 | Profile error is hidden on initial load | UI State | Medium |
| TC221 | Saving updated name updates avatar initial letter | Functional | Medium |
| TC222 | Password form cancel button hides the form | Functional | Medium |
| TC223 | Password mismatch in change-password shows error | Negative | High |
| TC224 | New password too short shows error | Negative | High |
| TC225 | Correct password change shows success message | Positive | High |
| TC226 | Delete account button triggers demo alert | Functional | Low |
| TC227 | Password success message is hidden initially | UI State | Medium |

---

### 3.7 Settings — TC134–TC150, TC228–TC237

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC134 | Settings page loads with theme toggle visible | Smoke | High |
| TC135 | Theme toggle label says "Dark Mode" | UI | Low |
| TC136 | Notifications toggle is present and clickable | Smoke | High |
| TC137 | Email notifications toggle is present | Smoke | Medium |
| TC138 | Language select has at least 4 options | Smoke | Medium |
| TC139 | Date format select is visible | Smoke | Medium |
| TC140 | Date format select has at least 3 options | Smoke | Low |
| TC141 | Save settings button is visible | Smoke | High |
| TC142 | Clicking Save shows saved confirmation message | Functional | High |
| TC143 | Saved message is hidden on page load | UI State | Medium |
| TC144 | Reset settings button is present | Smoke | Medium |
| TC145 | Export data button is present | Smoke | Medium |
| TC146 | Privacy section is visible | Smoke | Low |
| TC147 | Enabling dark mode adds dark class to body | Functional | High |
| TC148 | Selecting a different language updates the value | Functional | Medium |
| TC149 | Selecting a different date format updates the value | Functional | Medium |
| TC150 | Reset settings restores language to English | Functional | High |
| TC228 | Notifications toggle is checked by default (seeded) | Functional | High |
| TC229 | Email notifications toggle is unchecked by default | Functional | High |
| TC230 | Disabling dark mode removes dark class from body | Functional | High |
| TC231 | Saving settings persists language to localStorage | Functional | High |
| TC232 | Reset restores date format to MM/DD/YYYY | Functional | High |
| TC233 | Reset shows toast notification | Functional | Medium |
| TC234 | Privacy section contains Privacy Policy link text | UI | Low |
| TC235 | Privacy section contains Terms of Service link text | UI | Low |
| TC236 | Export data button is clickable | Functional | Medium |
| TC237 | Settings page title is "Settings" | Smoke | Low |

---

### 3.8 UI Components — TC151–TC166

| ID | Title | Type | Priority |
|----|-------|------|----------|
| TC151 | Edit modal closes on backdrop click | Functional | High |
| TC152 | Confirm dialog has both yes and no buttons | Smoke | High |
| TC153 | Confirm dialog message is non-empty | UI | Medium |
| TC154 | Task priority badges are rendered | UI | Medium |
| TC155 | Items-per-page select is present | Smoke | Medium |
| TC156 | Theme toggle changes body to dark class | Functional | High |
| TC157 | Task count badge updates after adding task | Functional | High |
| TC158 | Priority filter High shows exactly 2 tasks | Functional | High |
| TC159 | Mobile menu toggle is interactable | Functional | Low |
| TC160 | Privacy section visible on settings page | Smoke | Low |
| TC161 | Edit modal has a category dropdown | Smoke | Medium |
| TC162 | Edit modal has a due date input | Smoke | Medium |
| TC163 | Bulk action bar hidden initially | UI State | Medium |
| TC164 | Pagination element exists in DOM | Smoke | Low |
| TC165 | Empty state element exists in DOM | Smoke | Low |
| TC166 | Empty state becomes visible on no-match search | Functional | High |

---

## 4. Coverage Summary

| Area | Covered Scenarios |
|------|-------------------|
| Auth flows | Login (positive/negative), logout, redirect guards, registration (all validations), password strength, session |
| Dashboard | Stats accuracy, quick add (positive/negative), recent tasks, toast |
| Tasks CRUD | Create (title-only, full), read (all/active/completed), update (title/desc/priority/category/due), delete (confirm/cancel) |
| Filters & Search | All, Active, Completed, Priority (all 3 levels), search by title+description, empty state |
| Sort | Newest, Oldest, A-Z, Priority |
| Bulk Actions | Select all, bulk complete, bulk delete |
| Categories CRUD | Create, read (count, color, task count), update (edit name), delete (confirm/cancel) |
| Profile | Name edit, email read-only, avatar initial, change password (all paths), delete button |
| Settings | Theme (on/off), notifications, language, date format, save, reset, export |
| Navigation | All nav links, logo, user menu, mobile menu, 404, auth guards |
| UI Components | Modals, dialogs, badges, pagination, empty state, toast, dark mode |
| Security | Auth guards on all protected pages, no user enumeration (login error parity), XSS/SQLi blocked by validation |

---

## 5. Known Defects Fixed

| Bug | Location | Fix |
|-----|----------|-----|
| TC007: `browser_click` commented out — test never actually submits empty form | `auth.spec.ts:62` | Uncommented |
| TC008: `browser_expect_hidden` commented out — test checks nothing | `auth.spec.ts:68` | Uncommented |
