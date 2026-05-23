const API = 'http://localhost:3000/api';

/* ── Auth helpers ─────────────────────────────────── */
const getToken = () => localStorage.getItem('sw_token');
const getUser  = () => JSON.parse(localStorage.getItem('sw_user') || 'null');

function setAuth(token, user) {
  localStorage.setItem('sw_token', token);
  localStorage.setItem('sw_user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('sw_token');
  localStorage.removeItem('sw_user');
  window.location.href = '/login.html';
}

function requireAuth() {
  if (!getToken()) { window.location.href = '/login.html'; return false; }
  return true;
}

function requireAdmin() {
  const u = getUser();
  if (!u || u.role !== 'admin') {
    showToast('Admin access only', 'error');
    setTimeout(() => window.location.href = '/login.html', 1200);
    return false;
  }
  return true;
}

/* ── API fetch ────────────────────────────────────── */
async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(API + path, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || data.error || `Error ${res.status}`);
  return data;
}

/* ── Toast ────────────────────────────────────────── */
function showToast(msg, type = 'info') {
  let wrap = document.getElementById('__toasts');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = '__toasts';
    wrap.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(wrap);
  }
  const colors = { success: '#10b981', error: '#ef4444', info: '#2563eb' };
  const icons  = { success: '✓', error: '✕', info: 'ℹ' };
  const el = document.createElement('div');
  el.style.cssText = `
    background:${colors[type]};color:#fff;padding:13px 18px;border-radius:10px;
    font-size:.875rem;font-weight:600;font-family:'DM Sans',sans-serif;
    box-shadow:0 8px 24px rgba(0,0,0,0.18);display:flex;align-items:center;gap:10px;
    animation:toastIn .28s ease;min-width:220px;
  `;
  el.innerHTML = `<span style="font-size:1rem">${icons[type]}</span>${msg}`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity='0'; el.style.transform='translateX(20px)'; el.style.transition='.25s'; setTimeout(()=>el.remove(),250); }, 3000);
}

/* ── Modal helpers ────────────────────────────────── */
function openModal(id)  { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
});
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

/* ── CSS animation ────────────────────────────────── */
const style = document.createElement('style');
style.textContent = `@keyframes toastIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}`;
document.head.appendChild(style);
