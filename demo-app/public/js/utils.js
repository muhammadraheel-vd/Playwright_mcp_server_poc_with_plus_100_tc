/* ─── Seed default data ─────────────────────────────────────────────────── */
function seedData() {
  if (!localStorage.getItem('tm_users')) {
    localStorage.setItem('tm_users', JSON.stringify([
      { id: '1', name: 'Test User',  email: 'testuser@test.com', password: 'Test@123',  avatar: '' },
      { id: '2', name: 'Admin User', email: 'admin@test.com',    password: 'Admin@123', avatar: '' }
    ]));
  }
  if (!localStorage.getItem('tm_tasks')) {
    localStorage.setItem('tm_tasks', JSON.stringify([
      { id: 't1', title: 'Setup project structure', description: 'Initialize the repository', priority: 'high',   category: 'cat1', dueDate: '2026-05-25', completed: false, userId: '1', createdAt: '2026-05-01' },
      { id: 't2', title: 'Write unit tests',        description: 'Cover all edge cases',      priority: 'medium', category: 'cat2', dueDate: '2026-05-30', completed: false, userId: '1', createdAt: '2026-05-02' },
      { id: 't3', title: 'Deploy to staging',       description: 'Use CI/CD pipeline',        priority: 'low',    category: 'cat1', dueDate: '2026-06-01', completed: true,  userId: '1', createdAt: '2026-05-03' },
      { id: 't4', title: 'Review pull requests',    description: 'Code review session',        priority: 'high',   category: 'cat3', dueDate: '2026-05-22', completed: false, userId: '1', createdAt: '2026-05-04' },
      { id: 't5', title: 'Update documentation',   description: 'Add API docs',               priority: 'medium', category: 'cat4', dueDate: '2026-06-05', completed: true,  userId: '1', createdAt: '2026-05-05' }
    ]));
  }
  if (!localStorage.getItem('tm_categories')) {
    localStorage.setItem('tm_categories', JSON.stringify([
      { id: 'cat1', name: 'Development',   color: '#3B82F6', userId: '1' },
      { id: 'cat2', name: 'Testing',       color: '#10B981', userId: '1' },
      { id: 'cat3', name: 'Management',    color: '#F59E0B', userId: '1' },
      { id: 'cat4', name: 'Documentation', color: '#8B5CF6', userId: '1' }
    ]));
  }
  if (!localStorage.getItem('tm_settings')) {
    localStorage.setItem('tm_settings', JSON.stringify({
      theme: 'light', notifications: true, emailNotifications: false,
      language: 'en', dateFormat: 'MM/DD/YYYY'
    }));
  }
}

/* ─── Auth helpers ──────────────────────────────────────────────────────── */
function getSession()    { return JSON.parse(localStorage.getItem('tm_session') || 'null'); }
function requireAuth()   { if (!getSession()) { window.location.href = '/login.html'; return false; } return true; }
function redirectIfAuth(){ if (getSession())  { window.location.href = '/dashboard.html'; } }

/* ─── Data accessors ────────────────────────────────────────────────────── */
function getUsers()      { return JSON.parse(localStorage.getItem('tm_users')      || '[]'); }
function getTasks()      { return JSON.parse(localStorage.getItem('tm_tasks')      || '[]'); }
function saveTasks(t)    { localStorage.setItem('tm_tasks',      JSON.stringify(t)); }
function getCategories() { return JSON.parse(localStorage.getItem('tm_categories') || '[]'); }
function saveCategories(c){ localStorage.setItem('tm_categories', JSON.stringify(c)); }
function getSettings()   { return JSON.parse(localStorage.getItem('tm_settings')   || '{}'); }
function saveSettings(s) { localStorage.setItem('tm_settings', JSON.stringify(s)); }

/* ─── UI helpers ────────────────────────────────────────────────────────── */
function generateId()    { return '_' + Math.random().toString(36).substr(2, 9); }

function showToast(msg, type) {
  type = type || 'success';
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'fixed bottom-4 right-4 px-4 py-2 rounded shadow-lg text-white';
  t.className += type === 'success' ? ' bg-green-500' : ' bg-red-500';
  t.setAttribute('data-testid', 'toast');
  t.style.display = 'block';
  setTimeout(function() { t.style.display = 'none'; }, 3000);
}

/* ─── Nav builder ───────────────────────────────────────────────────────── */
function buildNav(activePage) {
  var session = getSession();
  var userName = session ? session.name : '';
  return `
  <nav data-testid="header-nav" class="bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow-md">
    <div class="flex items-center gap-6">
      <a href="/dashboard.html" data-testid="nav-logo" class="font-bold text-xl tracking-tight">TaskMaster Pro</a>
      <div id="nav-links" class="hidden md:flex gap-4 text-sm">
        <a href="/dashboard.html" data-testid="nav-dashboard" class="${activePage==='dashboard'?'nav-active font-semibold underline':'hover:underline'}">Dashboard</a>
        <a href="/tasks.html"     data-testid="nav-tasks"     class="${activePage==='tasks'?'nav-active font-semibold underline':'hover:underline'}">Tasks</a>
        <a href="/tasks.html#categories" data-testid="nav-categories" class="hover:underline">Categories</a>
        <a href="/profile.html"   data-testid="nav-profile"   class="${activePage==='profile'?'nav-active font-semibold underline':'hover:underline'}">Profile</a>
        <a href="/settings.html"  data-testid="nav-settings"  class="${activePage==='settings'?'nav-active font-semibold underline':'hover:underline'}">Settings</a>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <button data-testid="mobile-menu-toggle" class="p-1" onclick="toggleMobileMenu()">☰</button>
      <div class="relative">
        <button data-testid="user-menu" onclick="toggleUserMenu()" class="flex items-center gap-2 bg-blue-700 px-3 py-1 rounded hover:bg-blue-800">
          <span class="text-sm">${userName}</span> ▾
        </button>
        <div data-testid="user-menu-dropdown" id="user-menu-dropdown" style="display:none"
             class="absolute right-0 mt-1 w-40 bg-white text-gray-800 rounded shadow-lg z-50">
          <a href="/profile.html" class="block px-4 py-2 hover:bg-gray-100 text-sm">My Profile</a>
          <a href="/settings.html" class="block px-4 py-2 hover:bg-gray-100 text-sm">Settings</a>
          <hr/>
          <button data-testid="logout-btn" onclick="doLogout()" class="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600">Logout</button>
        </div>
      </div>
    </div>
  </nav>
  <div id="mobile-nav" style="display:none" class="md:hidden bg-blue-700 text-white flex flex-col text-sm px-4 py-2 gap-2">
    <a href="/dashboard.html" data-testid="mobile-nav-dashboard">Dashboard</a>
    <a href="/tasks.html" data-testid="mobile-nav-tasks">Tasks</a>
    <a href="/profile.html" data-testid="mobile-nav-profile">Profile</a>
    <a href="/settings.html" data-testid="mobile-nav-settings">Settings</a>
  </div>`;
}

function toggleUserMenu() {
  var d = document.getElementById('user-menu-dropdown');
  d.style.display = d.style.display === 'none' ? 'block' : 'none';
}
function toggleMobileMenu() {
  var m = document.getElementById('mobile-nav');
  m.style.display = m.style.display === 'none' ? 'flex' : 'none';
}
function doLogout() {
  localStorage.removeItem('tm_session');
  window.location.href = '/login.html';
}

document.addEventListener('click', function(e) {
  var dropdown = document.getElementById('user-menu-dropdown');
  var userMenuBtn = document.querySelector('[data-testid="user-menu"]');
  if (dropdown && userMenuBtn && !userMenuBtn.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.style.display = 'none';
  }
});

seedData();
