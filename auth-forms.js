/* ═══════════════════════════════════════
   NICE HILLS RESORT — Auth Forms JS
   Handles login and register form logic.
   Works on both login.html and register.html
═══════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Shared utility ── */
  function togglePwd(id, btn) {
    var input = document.getElementById(id);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🙈';
    } else {
      input.type = 'password';
      btn.textContent = '👁';
    }
  }
  window.togglePwd = togglePwd;

  /* ══════════════
     LOGIN PAGE
  ══════════════ */
  if (document.getElementById('login-email')) {

    /* Redirect if already logged in */
    document.addEventListener('DOMContentLoaded', function () {
      if (Auth.getSession()) {
        var redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
        window.location.href = redirect;
      }
    });

    function doLogin() {
      var email = document.getElementById('login-email').value.trim();
      var pass  = document.getElementById('login-pass').value;
      var errEl = document.getElementById('login-error');
      errEl.style.display = 'none';

      if (!email || !pass) {
        errEl.textContent = 'Please fill in both fields.';
        errEl.style.display = 'block';
        return;
      }

      var result = Auth.login(email, pass);
      if (result.ok) {
        var redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
        window.location.href = redirect;
      } else {
        errEl.textContent = result.msg;
        errEl.style.display = 'block';
      }
    }
    window.doLogin = doLogin;

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') doLogin();
    });
  }

  /* ══════════════
     REGISTER PAGE
  ══════════════ */
  if (document.getElementById('reg-name')) {

    /* Redirect if already logged in */
    document.addEventListener('DOMContentLoaded', function () {
      if (Auth.getSession()) {
        var redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
        window.location.href = redirect;
      }
    });

    function checkStrength(val) {
      var fill  = document.getElementById('strength-fill');
      var label = document.getElementById('strength-label');
      if (!fill || !label) return;
      var score = 0;
      if (val.length >= 6)  score++;
      if (val.length >= 10) score++;
      if (/[A-Z]/.test(val)) score++;
      if (/[0-9]/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;

      var pct    = (score / 5) * 100;
      var color  = score <= 1 ? '#c0392b' : score <= 3 ? '#e67e22' : '#2e86c1';
      var labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];

      fill.style.width = pct + '%';
      fill.style.background = color;
      label.textContent = val.length > 0 ? (labels[score] || 'Very Strong') : '';
      label.style.color = color;
    }
    window.checkStrength = checkStrength;

    function doRegister() {
      var name   = document.getElementById('reg-name').value.trim();
      var email  = document.getElementById('reg-email').value.trim();
      var pass   = document.getElementById('reg-pass').value;
      var pass2  = document.getElementById('reg-pass2').value;
      var errEl  = document.getElementById('reg-error');
      errEl.style.display = 'none';

      var result = Auth.register(name, email, pass, pass2);
      if (result.ok) {
        var redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
        window.location.href = redirect;
      } else {
        errEl.textContent = result.msg;
        errEl.style.display = 'block';
      }
    }
    window.doRegister = doRegister;

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') doRegister();
    });
  }

})();
