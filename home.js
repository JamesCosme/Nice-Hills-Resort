/* ═══════════════════════════════════════
   NICE HILLS RESORT — Home JS
   Handles the hero slideshow.
═══════════════════════════════════════ */

(function () {
  'use strict';

  var slides = document.querySelectorAll('.hero-slide');
  var dotsContainer = document.getElementById('hero-dots');
  if (!slides.length || !dotsContainer) return;

  var current = 0;
  var timer;

  /* Build dots */
  slides.forEach(function (_, i) {
    var dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', function () { goTo(i); });
    dotsContainer.appendChild(dot);
  });

  function getDots() { return dotsContainer.querySelectorAll('.hero-dot'); }

  function goTo(index) {
    slides[current].classList.remove('active');
    getDots()[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    getDots()[current].classList.add('active');
    clearInterval(timer);
    timer = setInterval(next, 4500);
  }

  function next() { goTo((current + 1) % slides.length); }

  timer = setInterval(next, 4500);
})();
