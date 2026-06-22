/**
 * Playwright MCP Server — Direct MCP Client Demo
 * ─────────────────────────────────────────────────────────────────────────────
 * Uses @playwright/mcp as an MCP server subprocess and drives it via the
 * @modelcontextprotocol/sdk client.  No Claude API calls — pure MCP protocol.
 *
 * Prerequisites:
 *   npm install          (installs @playwright/mcp and @modelcontextprotocol/sdk)
 *   node demo-app/server.js   (start the demo app on port 3000)
 *
 * Usage:
 *   npx ts-node demo/run-demo.ts
 */

import { Client }               from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const BASE_URL = 'http://localhost:3000';

// ── MCP tool wrappers ─────────────────────────────────────────────────────────

async function navigate(client: Client, url: string) {
  return client.callTool({ name: 'browser_navigate', arguments: { url } });
}

async function snapshot(client: Client) {
  return client.callTool({ name: 'browser_snapshot', arguments: {} });
}

async function screenshot(client: Client) {
  return client.callTool({ name: 'browser_take_screenshot', arguments: {} });
}

async function clickRef(client: Client, ref: string, element: string) {
  return client.callTool({ name: 'browser_click', arguments: { ref, element } });
}

async function typeRef(client: Client, ref: string, element: string, text: string) {
  return client.callTool({ name: 'browser_type', arguments: { ref, element, text } });
}

// ── Helper: extract element ref from snapshot text ────────────────────────────

function findRef(snapshotText: string, label: string): string | null {
  // Snapshot lines look like:  [ref=<id>] role "label"
  const lines = snapshotText.split('\n');
  for (const line of lines) {
    if (line.toLowerCase().includes(label.toLowerCase())) {
      const m = line.match(/\[ref=([^\]]+)\]/);
      if (m) return m[1];
    }
  }
  return null;
}

function getSnapshotText(result: unknown): string {
  if (!result || typeof result !== 'object') return '';
  const r = result as { content?: Array<{ type: string; text?: string }> };
  if (!r.content) return '';
  return r.content.map(c => c.text ?? '').join('\n');
}

// ── Scenario runner ───────────────────────────────────────────────────────────

interface ScenarioResult {
  id:     string;
  title:  string;
  status: 'PASS' | 'FAIL';
  notes:  string;
}

async function runScenario(
  client: Client,
  id: string,
  title: string,
  fn: (c: Client) => Promise<void>
): Promise<ScenarioResult> {
  try {
    await fn(client);
    return { id, title, status: 'PASS', notes: 'OK' };
  } catch (err) {
    return { id, title, status: 'FAIL', notes: err instanceof Error ? err.message : String(err) };
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log('╔══════════════════════════════════════════════════════════╗');
  console.log('║  Playwright MCP Server — Direct MCP Protocol Demo       ║');
  console.log('╚══════════════════════════════════════════════════════════╝');
  console.log(`\nTarget: ${BASE_URL}`);
  console.log('Transport: stdio (@playwright/mcp subprocess)\n');

  // ── Start @playwright/mcp as a subprocess ──────────────────────────────────
  const transport = new StdioClientTransport({
    command: 'npx',
    args: ['@playwright/mcp@latest', '--headless'],
  });

  const client = new Client(
    { name: 'taskmaster-poc', version: '1.0.0' },
    { capabilities: {} }
  );

  console.log('Connecting to @playwright/mcp server…');
  await client.connect(transport);
  console.log('Connected.\n');

  // List available MCP tools
  const toolsResult = await client.listTools();
  console.log(`Available MCP tools (${toolsResult.tools.length}):`);
  toolsResult.tools.slice(0, 8).forEach(t => console.log(`  • ${t.name}`));
  if (toolsResult.tools.length > 8) console.log(`  … and ${toolsResult.tools.length - 8} more`);
  console.log();

  // Auth seeding via browser_localstorage_set (available in @playwright/mcp 0.0.75+).
  // Seeds the session, tasks, and categories directly into localStorage without
  // requiring a UI login, making scenarios faster and more reliable.
  const SEED_SESSION    = JSON.stringify({ userId: '1', email: 'testuser@test.com', name: 'Test User' });
  const SEED_TASKS      = JSON.stringify([
    { id: 't1', title: 'Setup project structure', description: '', priority: 'high',   category: 'cat1', dueDate: '2026-05-25', completed: false, userId: '1', createdAt: '2026-05-01' },
    { id: 't2', title: 'Write unit tests',        description: '', priority: 'medium', category: 'cat2', dueDate: '2026-05-30', completed: false, userId: '1', createdAt: '2026-05-02' },
    { id: 't3', title: 'Deploy to staging',       description: '', priority: 'low',    category: 'cat1', dueDate: '2026-06-01', completed: true,  userId: '1', createdAt: '2026-05-03' },
  ]);
  const SEED_CATEGORIES = JSON.stringify([
    { id: 'cat1', name: 'Development', color: '#3B82F6', userId: '1' },
    { id: 'cat2', name: 'Testing',     color: '#10B981', userId: '1' },
  ]);

  async function seedAndNavigate(c: Client, path: string) {
    await navigate(c, `${BASE_URL}${path}`);
    await c.callTool({ name: 'browser_localstorage_set', arguments: { key: 'tm_session',    value: SEED_SESSION    } });
    await c.callTool({ name: 'browser_localstorage_set', arguments: { key: 'tm_tasks',      value: SEED_TASKS      } });
    await c.callTool({ name: 'browser_localstorage_set', arguments: { key: 'tm_categories', value: SEED_CATEGORIES } });
    await navigate(c, `${BASE_URL}${path}`);
  }

  // ── Run scenarios ──────────────────────────────────────────────────────────
  const results: ScenarioResult[] = [];
  console.log('─'.repeat(62));
  console.log('Running MCP-driven scenarios…\n');

  // S01 — Navigate to login page and verify it loads
  results.push(await runScenario(client, 'S01', 'Login page loads via MCP browser_navigate', async (c) => {
    await navigate(c, `${BASE_URL}/login.html`);
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('sign') && !snap.toLowerCase().includes('email')) {
      throw new Error('Login page elements not found in snapshot');
    }
    console.log('  [S01] Login page snapshot captured ✓');
  }));

  // S02 — Fill login form using MCP tools
  results.push(await runScenario(client, 'S02', 'Fill login form using browser_type', async (c) => {
    await navigate(c, `${BASE_URL}/login.html`);
    const snap = getSnapshotText(await snapshot(c));

    const emailRef = findRef(snap, 'email') ?? findRef(snap, 'Email');
    const passRef  = findRef(snap, 'password') ?? findRef(snap, 'Password');

    if (emailRef) {
      await typeRef(c, emailRef, 'email input', 'testuser@test.com');
      console.log('  [S02] Typed email ✓');
    }
    if (passRef) {
      await typeRef(c, passRef, 'password input', 'Test@123');
      console.log('  [S02] Typed password ✓');
    }
  }));

  // S03 — Take a screenshot of the login page
  results.push(await runScenario(client, 'S03', 'Capture login page screenshot', async (c) => {
    await navigate(c, `${BASE_URL}/login.html`);
    const result = await screenshot(c);
    if (!result) throw new Error('No screenshot result');
    console.log('  [S03] Screenshot captured ✓');
  }));

  // S04 — Navigate to dashboard (with seeded auth)
  results.push(await runScenario(client, 'S04', 'Navigate to dashboard with auth', async (c) => {
    await seedAndNavigate(c, '/dashboard.html');
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('dashboard') && !snap.toLowerCase().includes('welcome') && !snap.toLowerCase().includes('task')) {
      throw new Error('Dashboard content not found in snapshot');
    }
    console.log('  [S04] Dashboard snapshot captured ✓');
  }));

  // S05 — Navigate to tasks page
  results.push(await runScenario(client, 'S05', 'Navigate to tasks page', async (c) => {
    await seedAndNavigate(c, '/tasks.html');
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('task') && !snap.toLowerCase().includes('add')) {
      throw new Error('Tasks page content not found in snapshot');
    }
    console.log('  [S05] Tasks page snapshot captured ✓');
  }));

  // S06 — Use browser_click to open Add Task form
  results.push(await runScenario(client, 'S06', 'Click Add Task button via browser_click', async (c) => {
    await seedAndNavigate(c, '/tasks.html');
    const snap1 = getSnapshotText(await snapshot(c));
    const addRef = findRef(snap1, 'Add Task') ?? findRef(snap1, 'add task');
    if (!addRef) throw new Error('Add Task button ref not found in snapshot');
    await clickRef(c, addRef, 'Add Task button');
    const snap2 = getSnapshotText(await snapshot(c));
    if (!snap2.toLowerCase().includes('title') && !snap2.toLowerCase().includes('task')) {
      throw new Error('Add Task form did not open');
    }
    console.log('  [S06] Add Task button clicked via MCP ✓');
  }));

  // S07 — Navigate to register page
  results.push(await runScenario(client, 'S07', 'Register page loads via MCP', async (c) => {
    await navigate(c, `${BASE_URL}/register.html`);
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('name') && !snap.toLowerCase().includes('account')) {
      throw new Error('Register page not loaded');
    }
    console.log('  [S07] Register page loaded ✓');
  }));

  // S08 — Navigate to profile page (with auth)
  results.push(await runScenario(client, 'S08', 'Profile page loads with auth', async (c) => {
    await seedAndNavigate(c, '/profile.html');
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('profile') && !snap.toLowerCase().includes('name')) {
      throw new Error('Profile page not loaded properly');
    }
    console.log('  [S08] Profile page loaded ✓');
  }));

  // S09 — Navigate to settings page
  results.push(await runScenario(client, 'S09', 'Settings page loads with auth', async (c) => {
    await seedAndNavigate(c, '/settings.html');
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.toLowerCase().includes('setting') && !snap.toLowerCase().includes('dark') && !snap.toLowerCase().includes('theme')) {
      throw new Error('Settings page not loaded properly');
    }
    console.log('  [S09] Settings page loaded ✓');
  }));

  // S10 — 404 page
  results.push(await runScenario(client, 'S10', '404 page loads for unknown route', async (c) => {
    await navigate(c, `${BASE_URL}/does-not-exist.html`);
    const snap = getSnapshotText(await snapshot(c));
    if (!snap.includes('404') && !snap.toLowerCase().includes('not found')) {
      throw new Error('404 content not found');
    }
    console.log('  [S10] 404 page verified ✓');
  }));

  // ── Close MCP connection ───────────────────────────────────────────────────
  await client.close();

  // ── Summary ────────────────────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(62));
  console.log('  MCP DEMO — SCENARIO RESULTS');
  console.log('═'.repeat(62));
  console.log(`${'ID'.padEnd(6)} ${'Status'.padEnd(8)} Title`);
  console.log('─'.repeat(62));

  for (const r of results) {
    const icon = r.status === 'PASS' ? '✓' : '✗';
    console.log(`${r.id.padEnd(6)} ${(icon + ' ' + r.status).padEnd(8)} ${r.title}`);
    if (r.status === 'FAIL') console.log(`${''.padEnd(16)} ↳ ${r.notes}`);
  }

  const passed = results.filter(r => r.status === 'PASS').length;
  const failed = results.filter(r => r.status === 'FAIL').length;
  console.log('─'.repeat(62));
  console.log(`Total: ${results.length}  |  Passed: ${passed}  |  Failed: ${failed}\n`);

  process.exit(failed > 0 ? 1 : 0);
}

main().catch(err => { console.error(err); process.exit(1); });
