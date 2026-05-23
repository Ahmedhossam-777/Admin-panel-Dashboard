/* sidebar.js - injects sidebar + topbar into any admin page */

function buildAdminShell({ activeSection, pageTitle, onLoad }) {
  requireAuth();
  requireAdmin();

  const user = getUser();
  const initials = (user?.name || 'A').split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();

  const nav = [
    { id: 'dashboard', label: 'Dashboard',   icon: iconGrid,    href: '/pages/dashboard.html' },
    { id: 'orders',    label: 'Orders',       icon: iconBox,     href: '/pages/orders.html' },
    { id: 'products',  label: 'Products',     icon: iconCube,    href: '/pages/products.html' },
    { id: 'categories',label: 'Categories',   icon: iconTag,     href: '/pages/categories.html' },
    { id: 'users',     label: 'Users',        icon: iconUsers,   href: '/pages/users.html' },
    { id: 'shop',      label: 'Customer Shop', icon: iconShop,    href: '/shop.html' },
  ];

  // حفظ أي modals موجودة في الـ HTML قبل ما نبني الـ shell
  const existingModals = document.body.innerHTML;

  document.body.innerHTML = `
    <div class="admin-shell">

      <!-- SIDEBAR -->
      <aside class="sidebar">
        <div class="sidebar-logo">
          <div class="sidebar-logo-icon">🛍</div>
          <div class="sidebar-logo-text">Shop<span>Wave</span></div>
        </div>

        <nav class="sidebar-nav">
          <div class="nav-section-label">Main Menu</div>
          ${nav.map(n => `
            <a href="${n.href}" class="nav-link ${activeSection === n.id ? 'active' : ''}">
              ${n.icon()} ${n.label}
            </a>
          `).join('')}
        </nav>

        <div class="sidebar-footer">
          <div class="sidebar-user">
            <div class="sidebar-avatar">${initials}</div>
            <div class="sidebar-user-info">
              <div class="sidebar-user-name">${user?.name || 'Admin'}</div>
              <div class="sidebar-user-role">Administrator</div>
            </div>
            <button class="sidebar-logout" onclick="logout()" title="Logout">
              ${iconLogout()}
            </button>
          </div>
        </div>
      </aside>

      <!-- MAIN -->
      <div class="main-wrap">
        <div class="topbar">
          <div class="topbar-title" id="topbarTitle">${pageTitle}</div>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="topbar-search" id="topbarSearch" style="display:none">
              ${iconSearch()}
              <input type="text" id="globalSearch" placeholder="Search…"/>
            </div>
            <button class="btn btn-primary btn-sm" id="topbarAction" style="display:none"></button>
            <button class="dark-toggle" id="darkToggle" onclick="toggleDark()" title="Toggle dark mode">🌙</button>
          </div>
        </div>

        <div class="page-content" id="pageContent">
          <div class="empty-state"><div class="empty-icon">⏳</div><p>Loading…</p></div>
        </div>
      </div>

    </div>
  `;

  // إضافة الـ modals الموجودة في نهاية الـ body عشان ما تتمسحش
  document.body.insertAdjacentHTML('beforeend', existingModals);

  // نشغل onLoad بعد ما الـ DOM يكون جاهز كامل
  if (onLoad) setTimeout(onLoad, 0);
}

/* ── SVG Icons ──────────────────────────────────── */
const iconGrid    = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
const iconBox     = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`;
const iconCube    = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`;
const iconTag     = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h7"/></svg>`;
const iconUsers   = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`;
const iconShop = () => `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`;
const iconLogout  = () => `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;
const iconSearch  = () => `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`;
const iconPlus    = () => `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
const iconTrash   = () => `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>`;
const iconEdit    = () => `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`;

function statusBadge(s) {
  const map = {
    pending:   'badge-amber',
    shipped:   'badge-blue',
    delivered: 'badge-green',
    cancelled: 'badge-red',
  };
  return `<span class="badge ${map[s] || 'badge-gray'}">${s}</span>`;
}

function confirmDelete(msg, fn) {
  if (confirm(msg)) fn();
}


/* ── Dark Mode ───────────────────────────────────── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('darkToggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleDark() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('sw_theme', next);
  applyTheme(next);
}

// Apply saved theme immediately on load
(function() {
  const saved = localStorage.getItem('sw_theme') || 'light';
  applyTheme(saved);
})();
