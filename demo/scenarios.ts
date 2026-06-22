/** Natural-language test scenarios sent via the Playwright MCP server. */

export interface Scenario {
  id: string;
  title: string;
  description: string;
  goal: string; // what is asked to do via MCP tools
  expectedOutcome: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "S01",
    title: "Login with valid credentials",
    description:
      "Navigate to the login page and authenticate with test credentials.",
    goal: 'Go to http://localhost:3000/login.html, fill the email field with "testuser@test.com", fill the password field with "Test@123", click the Sign In button, and verify the URL changes to /dashboard.html.',
    expectedOutcome: 'Browser URL should contain "dashboard".',
  },
  {
    id: "S02",
    title: "Login fails with wrong password",
    description:
      "Attempt login with incorrect password and confirm error is shown.",
    goal: 'Go to http://localhost:3000/login.html, enter "testuser@test.com" as email and "wrongpassword" as password, click Sign In, and verify an error message is visible on the page.',
    expectedOutcome: 'Error message with "Invalid" text is visible.',
  },
  {
    id: "S03",
    title: "Create a new task",
    description: 'After logging in, create a task titled "AI-Driven Task".',
    goal: 'Go to http://localhost:3000/tasks.html (set localStorage session first), click "Add Task", fill the title with "AI-Driven Task", then click the submit button. Confirm the task appears in the list.',
    expectedOutcome: 'Task list contains "AI-Driven Task".',
  },
  {
    id: "S04",
    title: "Filter active tasks",
    description: "Use the Active filter to show only incomplete tasks.",
    goal: 'On /tasks.html, click the "Active" filter button and confirm the task count drops to 3.',
    expectedOutcome:
      "Only 3 tasks are visible after applying the Active filter.",
  },
  {
    id: "S05",
    title: "Search for a specific task",
    description: "Use the search box to find a task by keyword.",
    goal: 'On /tasks.html, type "unit" into the search input and confirm only tasks containing "unit" are displayed.',
    expectedOutcome:
      'Task "Write unit tests" is visible; unrelated tasks are hidden.',
  },
  {
    id: "S06",
    title: "Navigate to profile and verify name",
    description: "Go to the profile page and check the name field value.",
    goal: 'Navigate to http://localhost:3000/profile.html and check that the profile name input contains "Test User".',
    expectedOutcome: 'Profile name field shows "Test User".',
  },
  {
    id: "S07",
    title: "Save settings and see confirmation",
    description:
      "Open settings, click Save, and verify the success message appears.",
    goal: 'Navigate to /settings.html, click the "Save Settings" button, and verify a success message containing "saved" appears.',
    expectedOutcome: "Success toast or confirmation text is visible.",
  },
  {
    id: "S08",
    title: "Delete a task with confirmation",
    description:
      "Delete the first task and confirm it is removed from the list.",
    goal: 'On /tasks.html, click the Delete button on the first task, then click "Delete" (Yes) in the confirmation dialog. Verify the task count drops to 4.',
    expectedOutcome: "Task list now shows 4 tasks.",
  },
  {
    id: "S09",
    title: "Edit a task title via modal",
    description: "Open the edit modal for the first task and rename it.",
    goal: 'On /tasks.html, click Edit on the first task, clear the title field, type "Edited By AI", click Save, and confirm the new title appears in the list.',
    expectedOutcome: 'Task list contains "Edited By AI".',
  },
  {
    id: "S10",
    title: "Logout from the application",
    description: "Use the user menu to log out and confirm redirect to login.",
    goal: "On /dashboard.html, click the user menu, then click Logout. Verify the URL changes to /login.html.",
    expectedOutcome: "Browser navigates to the login page after logout.",
  },
];
