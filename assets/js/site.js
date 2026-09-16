/* Trattoria Lunetta — shared behaviour */
(function () {
  'use strict';

  /* --- sticky nav ------------------------------------------------------ */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- small-screen menu ----------------------------------------------- */
  var toggle = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var mq = window.matchMedia('(max-width: 760px)');
    var sync = function () {
      if (mq.matches) {
        links.hidden = toggle.getAttribute('aria-expanded') !== 'true';
      } else {
        links.hidden = false;
      }
    };
    toggle.setAttribute('aria-expanded', 'false');
    sync();
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      sync();
    });
    if (mq.addEventListener) mq.addEventListener('change', sync);
    links.addEventListener('click', function (e) {
      if (e.target.closest('a') && mq.matches) {
        toggle.setAttribute('aria-expanded', 'false');
        sync();
      }
    });
  }

  /* --- reveal on scroll ------------------------------------------------- */
  var targets = document.querySelectorAll('.reveal');
  if (targets.length) {
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (var i = 0; i < targets.length; i++) targets[i].classList.add('is-in');
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      for (var j = 0; j < targets.length; j++) io.observe(targets[j]);
    }
  }

  /* --- the year in the footer ------------------------------------------- */
  var years = document.querySelectorAll('[data-year]');
  for (var k = 0; k < years.length; k++) {
    years[k].textContent = String(new Date().getFullYear());
  }
})();
