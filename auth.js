/* ═══════════════════════════════════════
   NICE HILLS RESORT — Auth Module
   Handles login, register, logout, and
   shared nav state across all pages.
═══════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Storage helpers ── */
  function getUsers() {
    try { return JSON.parse(localStorage.getItem('nhr_users') || '{}'); } catch { return {}; }
  }
  function saveUsers(u) {
    localStorage.setItem('nhr_users', JSON.stringify(u));
  }
  function getSession() {
    try { return JSON.parse(sessionStorage.getItem('nhr_session') || 'null'); } catch { return null; }
  }
  function saveSession(u) {
    sessionStorage.setItem('nhr_session', JSON.stringify(u));
  }
  function clearSession() {
    sessionStorage.removeItem('nhr_session');
  }

  /* ── Public API ── */
  window.Auth = {
    getSession,

    login: function (email, password) {
      const users = getUsers();
      const key = email.trim().toLowerCase();
      if (!users[key]) return { ok: false, msg: 'No account found with that email.' };
      if (users[key].password !== password) return { ok: false, msg: 'Incorrect password.' };
      const user = { name: users[key].name, email: key };
      saveSession(user);
      return { ok: true, user };
    },

    register: function (name, email, password, confirm) {
      if (!name.trim()) return { ok: false, msg: 'Full name is required.' };
      if (!email.trim()) return { ok: false, msg: 'Email address is required.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
        return { ok: false, msg: 'Please enter a valid email address.' };
      if (password.length < 6) return { ok: false, msg: 'Password must be at least 6 characters.' };
      if (password !== confirm) return { ok: false, msg: 'Passwords do not match.' };

      const users = getUsers();
      const key = email.trim().toLowerCase();
      if (users[key]) return { ok: false, msg: 'An account with this email already exists.' };

      users[key] = { name: name.trim(), password };
      saveUsers(users);
      const user = { name: name.trim(), email: key };
      saveSession(user);
      return { ok: true, user };
    },

    logout: function () {
      clearSession();
    }
  };

  /* ── Nav rendering ── */
  function renderNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    const session = getSession();
    const guestZone = nav.querySelector('.nav-guest');
    const userZone  = nav.querySelector('.nav-user');
    const userName  = nav.querySelector('.nav-user-name');

    if (session) {
      if (guestZone) guestZone.style.display = 'none';
      if (userZone)  { userZone.style.display = 'flex'; userZone.classList.add('visible'); }
      if (userName)  userName.textContent = 'Hi, ' + session.name.split(' ')[0];
    } else {
      if (guestZone) guestZone.style.display = 'flex';
      if (userZone)  { userZone.style.display = 'none'; userZone.classList.remove('visible'); }
    }

    /* Active link highlight */
    const page = window.location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  /* Logout button */
  document.addEventListener('click', function (e) {
    if (e.target && e.target.classList.contains('btn-logout')) {
      Auth.logout();
      window.location.href = 'index.html';
    }
  });

  document.addEventListener('DOMContentLoaded', renderNav);
})();
