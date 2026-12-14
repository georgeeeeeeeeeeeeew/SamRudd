/* Header behaviour, mobile navigation, and scroll reveals. */

(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (header) {
    var onScroll = function () {
      header.dataset.scrolled = window.scrollY > 8 ? 'true' : 'false';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.dataset.open = String(open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    // The panel is only a panel on narrow screens; reset it when we grow past that.
    var wide = window.matchMedia('(min-width: 60.0625rem)');
    var onChange = function (event) {
      if (event.matches) setOpen(false);
    };
    if (wide.addEventListener) wide.addEventListener('change', onChange);
    else wide.addListener(onChange);
  }

  /* Home page hero: crossfades through the slides on a timer, with a dot for
     each. Clicking a dot jumps there and restarts the timer, and the timer
     holds while the pointer or keyboard focus is on the dots so a choice
     isn't immediately overridden. */
  var slides = document.querySelectorAll('.hero__slide');
  var dotsWrap = document.querySelector('.hero__dots');
  if (slides.length > 1 && dotsWrap) {
    var INTERVAL = 6000;
    var current = 0;
    var timer = null;
    var dots = [];

    var show = function (index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.dataset.active = String(i === current);
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', String(i === current));
      });
    };

    var stop = function () {
      clearInterval(timer);
      timer = null;
    };

    var start = function () {
      stop();
      timer = setInterval(function () { show(current + 1); }, INTERVAL);
    };

    slides.forEach(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero__dot';
      dot.setAttribute('aria-label', 'Show image ' + (i + 1) + ' of ' + slides.length);
      dot.addEventListener('click', function () {
        show(i);
        start();
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    dotsWrap.addEventListener('mouseenter', stop);
    dotsWrap.addEventListener('mouseleave', start);
    dotsWrap.addEventListener('focusin', stop);
    dotsWrap.addEventListener('focusout', start);

    show(0);
    start();
  }

  var revealables = document.querySelectorAll('[data-reveal]');
  if (revealables.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.dataset.reveal = 'in';
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    revealables.forEach(function (el) { observer.observe(el); });
  } else {
    revealables.forEach(function (el) { el.dataset.reveal = 'in'; });
  }
})();
