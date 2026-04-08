/* ═══════════════════════════════════════
   NICE HILLS RESORT — Gallery JS
   Handles filter buttons and lightbox.
═══════════════════════════════════════ */

(function () {
  'use strict';

  var filterBtns = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.g-item');
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCaption = document.getElementById('lb-caption');
  var visibleItems = [];
  var lbCurrent = 0;

  /* ── Filter ── */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');
      items.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-cat') === filter) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ── Lightbox helpers ── */
  function getVisible() {
    return Array.from(items).filter(function (i) { return i.style.display !== 'none'; });
  }

  function openLb() {
    var item = visibleItems[lbCurrent];
    var img = item.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
    lb.classList.add('open');
  }

  /* ── Open lightbox on item click ── */
  items.forEach(function (item) {
    item.addEventListener('click', function () {
      visibleItems = getVisible();
      lbCurrent = visibleItems.indexOf(item);
      openLb();
    });
  });

  /* ── Close lightbox ── */
  document.getElementById('lb-close').addEventListener('click', function () {
    lb.classList.remove('open');
  });
  lb.addEventListener('click', function (e) {
    if (e.target === lb) lb.classList.remove('open');
  });

  /* ── Prev / Next ── */
  document.getElementById('lb-prev').addEventListener('click', function (e) {
    e.stopPropagation();
    lbCurrent = (lbCurrent - 1 + visibleItems.length) % visibleItems.length;
    openLb();
  });

  document.getElementById('lb-next').addEventListener('click', function (e) {
    e.stopPropagation();
    lbCurrent = (lbCurrent + 1) % visibleItems.length;
    openLb();
  });

  /* ── Keyboard navigation ── */
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  { lbCurrent = (lbCurrent - 1 + visibleItems.length) % visibleItems.length; openLb(); }
    if (e.key === 'ArrowRight') { lbCurrent = (lbCurrent + 1) % visibleItems.length; openLb(); }
    if (e.key === 'Escape') lb.classList.remove('open');
  });

})();
