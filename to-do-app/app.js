// ─────────────────────────────────────────────
//  To-Do App  ·  app.js
//  Persistence: localStorage (keys: users, todos, currentUser)
// ─────────────────────────────────────────────

// ── DB helpers ────────────────────────────────
const DB = {
  get(key)      { return JSON.parse(localStorage.getItem(key) || '[]'); },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },
  getObj(key)   { return JSON.parse(localStorage.getItem(key) || 'null'); },
  setObj(key, v){ localStorage.setItem(key, JSON.stringify(v)); },
  remove(key)   { localStorage.removeItem(key); },
};

function initDB() {
  if (!localStorage.getItem('users')) DB.set('users', []);
  if (!localStorage.getItem('todos')) DB.set('todos', []);
}

// ── State ─────────────────────────────────────
let currentUser = DB.getObj('currentUser');

// ── DOM refs ──────────────────────────────────
const $ = id => document.getElementById(id);

const authView      = $('auth-view');
const appView       = $('app-view');
const loginPanel    = $('login-panel');
const registerPanel = $('register-panel');

// ── Utility: show / hide inline errors ────────
function showErr(id, msg) {
  const el = $(id);
  if (msg) { el.textContent = msg; el.classList.add('show'); }
  else      { el.classList.remove('show'); }
}
function showGlobalErr(id, msg) {
  const el = $(id);
  if (msg) { el.textContent = msg; el.classList.add('show'); }
  else      { el.classList.remove('show'); }
}
function clearErrors(...ids) { ids.forEach(id => showErr(id, '')); }

// ── View routing ──────────────────────────────
function renderView() {
  if (currentUser) {
    authView.classList.add('hidden');
    appView.classList.remove('hidden');
    $('header-name').textContent = currentUser.name;
    renderTodos();
  } else {
    authView.classList.remove('hidden');
    appView.classList.add('hidden');
    showPanel('login');
  }
}

function showPanel(which) {
  if (which === 'login') {
    loginPanel.classList.remove('hidden');
    registerPanel.classList.add('hidden');
  } else {
    loginPanel.classList.add('hidden');
    registerPanel.classList.remove('hidden');
  }
}

// ── Auth: Login ───────────────────────────────
$('form-login').addEventListener('submit', e => {
  e.preventDefault();
  clearErrors('login-email-err', 'login-pass-err');
  showGlobalErr('login-global-error', '');

  const email    = $('login-email').value.trim();
  const password = $('login-pass').value.trim();
  let valid = true;

  if (!email)    { showErr('login-email-err', 'E-mail é obrigatório.'); valid = false; }
  if (!password) { showErr('login-pass-err',  'Senha é obrigatória.');  valid = false; }
  if (!valid) return;

  const users = DB.get('users');
  const user  = users.find(u => u.email === email);

  if (!user)            { showGlobalErr('login-global-error', 'E-mail não cadastrado.'); return; }
  if (user.password !== password) { showGlobalErr('login-global-error', 'Senha incorreta.'); return; }

  currentUser = { id: user.id, name: user.name, email: user.email };
  DB.setObj('currentUser', currentUser);
  $('form-login').reset();
  renderView();
});

// ── Auth: Register ────────────────────────────
$('form-register').addEventListener('submit', e => {
  e.preventDefault();
  clearErrors('reg-name-err', 'reg-email-err', 'reg-pass-err');

  const name     = $('reg-name').value.trim();
  const email    = $('reg-email').value.trim();
  const password = $('reg-pass').value.trim();
  let valid = true;

  if (!name)               { showErr('reg-name-err',  'Nome é obrigatório.'); valid = false; }
  if (!email)              { showErr('reg-email-err', 'E-mail é obrigatório.'); valid = false; }
  if (password.length < 6) { showErr('reg-pass-err',  'Senha precisa ter ao menos 6 caracteres.'); valid = false; }
  if (!valid) return;

  const users = DB.get('users');
  if (users.find(u => u.email === email)) {
    showErr('reg-email-err', 'E-mail já cadastrado.');
    return;
  }

  const newUser = { id: Date.now().toString(), name, email, password };
  users.push(newUser);
  DB.set('users', users);

  currentUser = { id: newUser.id, name: newUser.name, email: newUser.email };
  DB.setObj('currentUser', currentUser);
  $('form-register').reset();
  renderView();
});

// ── Auth: Logout ──────────────────────────────
$('btn-logout').addEventListener('click', () => {
  currentUser = null;
  DB.remove('currentUser');
  renderView();
});

// ── Panel toggles ─────────────────────────────
$('go-register').addEventListener('click', () => showPanel('register'));
$('go-login').addEventListener('click',    () => showPanel('login'));

// ── To-Do: Create ─────────────────────────────
$('form-todo').addEventListener('submit', e => {
  e.preventDefault();
  clearErrors('todo-title-err');

  const title = $('todo-title').value.trim();
  if (!title) { showErr('todo-title-err', 'Título é obrigatório.'); return; }

  const todo = {
    id:          Date.now().toString(),
    userId:      currentUser.email,
    title,
    type:        $('todo-type').value,
    description: $('todo-desc').value.trim(),
    done:        false,
    createdAt:   Date.now(),
  };

  const todos = DB.get('todos');
  todos.push(todo);
  DB.set('todos', todos);

  $('form-todo').reset();
  renderTodos();
});

// ── To-Do: Complete ───────────────────────────
function markDone(todoId) {
  const todos = DB.get('todos');
  const idx   = todos.findIndex(t => t.id === todoId);
  if (idx === -1) return;
  todos[idx].done = true;
  DB.set('todos', todos);
  renderTodos();
}

// ── To-Do: Render ─────────────────────────────
const TYPE_META = {
  work:     { label: 'Trabalho', cls: 'badge-work',     icon: '💼' },
  personal: { label: 'Pessoal',  cls: 'badge-personal', icon: '🙂' },
  study:    { label: 'Estudos',  cls: 'badge-study',    icon: '📚' },
};

function renderTodos() {
  const all  = DB.get('todos').filter(t => t.userId === currentUser.email);
  const pending   = all.filter(t => !t.done);
  const completed = all.filter(t =>  t.done);
  const sorted    = [...pending, ...completed];

  // stats
  $('stat-total').textContent   = all.length;
  $('stat-pending').textContent = pending.length;
  $('stat-done').textContent    = completed.length;

  const list = $('todo-list');

  if (sorted.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2
               M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p class="font-medium">Nenhuma tarefa cadastrada ainda.</p>
        <p class="text-sm mt-1 text-slate-600">Use o formulário acima para adicionar sua primeira tarefa.</p>
      </div>`;
    return;
  }

  list.innerHTML = sorted.map(todo => {
    const meta = TYPE_META[todo.type] || TYPE_META.work;
    const descHtml = todo.description
      ? `<p class="text-slate-400 text-sm mt-1 leading-relaxed">${escapeHtml(todo.description)}</p>`
      : '';
    const doneAttr = todo.done ? 'disabled' : '';
    const doneTxt  = todo.done ? '✓ Concluída' : 'Concluir';

    return `
      <div class="todo-card glass px-5 py-4 mb-3 flex items-start gap-4 slide-down ${todo.done ? 'done' : ''}">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap mb-1">
            <span class="todo-title font-semibold text-white text-[.95rem] leading-snug">${escapeHtml(todo.title)}</span>
            <span class="badge ${meta.cls}">${meta.icon} ${meta.label}</span>
          </div>
          ${descHtml}
        </div>
        <button
          class="btn-done flex-shrink-0 mt-0.5"
          onclick="markDone('${todo.id}')"
          ${doneAttr}
          aria-label="${todo.done ? 'Tarefa concluída' : 'Marcar como concluída'}"
        >${doneTxt}</button>
      </div>`;
  }).join('');
}

// ── Utility: escape HTML ──────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Bootstrap ────────────────────────────────
initDB();
renderView();
