/* ═══════════════════════════════════════
   NICE HILLS RESORT — Nav Injector
   Injects the shared nav into every page.
   Must be loaded BEFORE auth.js.
═══════════════════════════════════════ */

(function () {
  const NAV_HTML = `
  <nav class="nav" id="main-nav">
    <a href="index.html" class="nav-logo">Nice <span>Hills</span> Resort</a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="gallery.html">Gallery</a></li>
      <li><a href="rates.html">Rates</a></li>
      <li><a href="reservation.html">Reserve</a></li>
    </ul>
    <div class="nav-auth">
      <div class="nav-guest" style="display:flex; gap:0.75rem;">
        <button class="btn-nav-login" onclick="window.location.href='login.html'">Sign In</button>
        <button class="btn-nav-register" onclick="window.location.href='register.html'">Register</button>
      </div>
      <div class="nav-user" style="display:none;">
        <span class="nav-user-name"></span>
        <button class="btn-logout">Sign Out</button>
      </div>
    </div>
  </nav>`;

  document.addEventListener('DOMContentLoaded', function () {
    const placeholder = document.getElementById('nav-placeholder');
    if (placeholder) {
      placeholder.outerHTML = NAV_HTML;
    }
  });
})();
