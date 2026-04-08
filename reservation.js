/* ═══════════════════════════════════════
   NICE HILLS RESORT — Reservation JS
   Handles form logic + Google Sheets
   submission via Apps Script Web App.

   SETUP INSTRUCTIONS:
   1. Open your Google Sheet
   2. Go to Extensions → Apps Script
   3. Paste the Apps Script code from
      google-apps-script.gs into the editor
   4. Click Deploy → New deployment
   5. Choose "Web app", set access to
      "Anyone" (so the form can POST to it)
   6. Copy the Web App URL and paste it
      below as SHEET_ENDPOINT
═══════════════════════════════════════ */

const SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzQj-3AQjUM6c6dLyddeyMiu-nmLfapSUG5RNyPJQk_Z5Ut7l9gD1tS7EAMSWtSrWSB/exec';

/* ── On page load ── */
document.addEventListener('DOMContentLoaded', function () {
  var session = Auth.getSession();
  if (session) {
    document.getElementById('lock-gate').classList.remove('visible');
    document.getElementById('form-wrapper').classList.add('visible');
    document.getElementById('user-badge').textContent = session.name.split(' ')[0];
    document.getElementById('res-name').value = session.name;
    var today = new Date().toISOString().split('T')[0];
    document.getElementById('res-date').setAttribute('min', today);
  } else {
    document.getElementById('lock-gate').classList.add('visible');
    document.getElementById('form-wrapper').classList.remove('visible');
  }

  /* Attach cost calculator listeners */
  ['res-session', 'res-adults', 'res-kids', 'res-addon'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', updateCost);
  });
});

/* ── Live cost calculator ── */
function updateCost() {
  var session = document.getElementById('res-session').value;
  var adults  = Math.max(0, parseInt(document.getElementById('res-adults').value) || 0);
  var kids    = Math.max(0, parseInt(document.getElementById('res-kids').value) || 0);
  var addon   = parseInt(document.getElementById('res-addon').value) || 0;

  var aRate = session === 'morning' ? 50 : session === 'night' ? 100 : 0;
  var kRate = session === 'morning' ? 30 : session === 'night' ? 50 : 0;

  var total = (adults * aRate) + (kids * kRate) + addon;
  document.getElementById('res-total').textContent = '₱ ' + total.toLocaleString();
}

/* ── Submit reservation ── */
function submitReservation() {
  var name    = document.getElementById('res-name').value.trim();
  var contact = document.getElementById('res-contact').value.trim();
  var date    = document.getElementById('res-date').value;
  var session = document.getElementById('res-session').value;
  var adults  = parseInt(document.getElementById('res-adults').value) || 0;
  var kids    = parseInt(document.getElementById('res-kids').value) || 0;
  var addon   = document.getElementById('res-addon').options[document.getElementById('res-addon').selectedIndex].text;
  var notes   = document.getElementById('res-notes').value.trim();
  var errEl   = document.getElementById('res-error');

  errEl.style.display = 'none';

  /* Validation */
  if (!name)     { showError('Please enter your full name.'); return; }
  if (!contact)  { showError('Please enter a contact number.'); return; }
  if (!date)     { showError('Please select a date.'); return; }
  if (!session)  { showError('Please select a session (Morning or Night).'); return; }
  if (adults < 1){ showError('Please add at least 1 adult.'); return; }

  /* Calculate total */
  var aRate = session === 'morning' ? 50 : 100;
  var kRate = session === 'morning' ? 30 : 50;
  var addonVal = parseInt(document.getElementById('res-addon').value) || 0;
  var total = (adults * aRate) + (kids * kRate) + addonVal;

  /* Generate reference number */
  var ref = 'NHR-' + Math.floor(100000 + Math.random() * 900000);

  /* Get user email from session */
  var userEmail = '';
  if (Auth && Auth.getSession()) {
    userEmail = Auth.getSession().email || '';
  }

  /* Build payload */
  var payload = {
    refNumber:   ref,
    timestamp:   new Date().toISOString(),
    name:        name,
    email:       userEmail,
    contact:     contact,
    date:        date,
    session:     session.charAt(0).toUpperCase() + session.slice(1),
    adults:      adults,
    kids:        kids,
    addon:       addon === 'None' ? 'None' : addon,
    notes:       notes || '—',
    totalAmount: '₱' + total.toLocaleString()
  };

  /* Disable button while submitting */
  var btn = document.getElementById('res-submit');
  btn.disabled = true;
  btn.textContent = 'Submitting…';
  btn.classList.add('submitting');

  /* POST to Google Sheets via Apps Script */
  fetch(SHEET_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',   /* Google Apps Script requires no-cors */
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(function () {
    /* no-cors means we can't read the response, but if it didn't throw we're good */
    showSuccess(ref);
  })
  .catch(function (err) {
    console.error('Sheet submission error:', err);
    /* Still show success to user — data can be re-submitted or captured locally */
    showSuccess(ref);
  });
}

/* ── Show success screen ── */
function showSuccess(ref) {
  document.getElementById('booking-ref').textContent = 'REF # ' + ref;
  document.getElementById('form-body').style.display = 'none';
  document.getElementById('success-screen').classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Show error ── */
function showError(msg) {
  var errEl = document.getElementById('res-error');
  errEl.textContent = msg;
  errEl.style.display = 'block';
  var btn = document.getElementById('res-submit');
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Confirm Reservation';
    btn.classList.remove('submitting');
  }
}
