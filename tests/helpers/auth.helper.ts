import { Page } from '@playwright/test';

const SEED_SESSION  = { userId: '1', email: 'testuser@test.com', name: 'Test User' };
const SEED_USERS    = [
  { id: '1', name: 'Test User',  email: 'testuser@test.com', password: 'Test@123',  avatar: '' },
  { id: '2', name: 'Admin User', email: 'admin@test.com',    password: 'Admin@123', avatar: '' },
];
const SEED_TASKS    = [
  { id: 't1', title: 'Setup project structure', description: 'Initialize the repository', priority: 'high',   category: 'cat1', dueDate: '2026-05-25', completed: false, userId: '1', createdAt: '2026-05-01' },
  { id: 't2', title: 'Write unit tests',        description: 'Cover all edge cases',      priority: 'medium', category: 'cat2', dueDate: '2026-05-30', completed: false, userId: '1', createdAt: '2026-05-02' },
  { id: 't3', title: 'Deploy to staging',       description: 'Use CI/CD pipeline',        priority: 'low',    category: 'cat1', dueDate: '2026-06-01', completed: true,  userId: '1', createdAt: '2026-05-03' },
  { id: 't4', title: 'Review pull requests',    description: 'Code review session',        priority: 'high',   category: 'cat3', dueDate: '2026-05-22', completed: false, userId: '1', createdAt: '2026-05-04' },
  { id: 't5', title: 'Update documentation',   description: 'Add API docs',               priority: 'medium', category: 'cat4', dueDate: '2026-06-05', completed: true,  userId: '1', createdAt: '2026-05-05' },
];
const SEED_CATEGORIES = [
  { id: 'cat1', name: 'Development',   color: '#3B82F6', userId: '1' },
  { id: 'cat2', name: 'Testing',       color: '#10B981', userId: '1' },
  { id: 'cat3', name: 'Management',    color: '#F59E0B', userId: '1' },
  { id: 'cat4', name: 'Documentation', color: '#8B5CF6', userId: '1' },
];
const SEED_SETTINGS = { theme: 'light', notifications: true, emailNotifications: false, language: 'en', dateFormat: 'MM/DD/YYYY' };

/** Seed all localStorage data and set a logged-in session without going through the UI. */
export async function loginViaStorage(page: Page): Promise<void> {
  await page.goto('/login.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(
    ({ session, users, tasks, categories, settings }) => {
      localStorage.setItem('tm_session',    JSON.stringify(session));
      localStorage.setItem('tm_users',      JSON.stringify(users));
      localStorage.setItem('tm_tasks',      JSON.stringify(tasks));
      localStorage.setItem('tm_categories', JSON.stringify(categories));
      localStorage.setItem('tm_settings',   JSON.stringify(settings));
    },
    {
      session:    SEED_SESSION,
      users:      SEED_USERS,
      tasks:      SEED_TASKS,
      categories: SEED_CATEGORIES,
      settings:   SEED_SETTINGS,
    }
  );
}

/** Log in via UI form. */
export async function loginViaUI(
  page: Page,
  email    = 'testuser@test.com',
  password = 'Test@123'
): Promise<void> {
  await page.goto('/login.html', { waitUntil: 'domcontentloaded' });
  await page.getByTestId('email-input').fill(email);
  await page.getByTestId('password-input').fill(password);
  await page.getByTestId('login-btn').click();
  await page.waitForURL(/dashboard/);
}
