/* ═══════════════════════════════════════
   NICE HILLS RESORT — Rates JS
   Handles the trip cost calculator.
═══════════════════════════════════════ */

(function () {
  'use strict';

  function calcTotal() {
    var session = document.getElementById('calc-session').value;
    var addon   = parseInt(document.getElementById('calc-addon').value) || 0;
    var adults  = Math.max(0, parseInt(document.getElementById('calc-adults').value) || 0);
    var kids    = Math.max(0, parseInt(document.getElementById('calc-kids').value) || 0);

    var adultRate = session === 'morning' ? 50 : 100;
    var kidRate   = session === 'morning' ? 30 : 50;

    var total = (adults * adultRate) + (kids * kidRate) + addon;
    document.getElementById('calc-total').textContent = '₱ ' + total.toLocaleString();
  }

  ['calc-session', 'calc-addon', 'calc-adults', 'calc-kids'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', calcTotal);
  });

  calcTotal();
})();
