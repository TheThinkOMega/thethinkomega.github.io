document.addEventListener('DOMContentLoaded', function () {

  /* --- Scroll Animations (Intersection Observer) --- */
  var animatedEls = document.querySelectorAll('.fade-up, .fade-in, .stagger');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      // Any sliver counts: a block taller than the screen can never be 15% visible.
      threshold: 0,
      rootMargin: '0px 0px 80px 0px'
    });

    animatedEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animatedEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* --- Scenes: each one plays once, when it comes into view ---
     Without this, or with reduced motion, they simply show finished. */
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('ready');
    var player = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('play');
        player.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -25% 0px' });
    document.querySelectorAll('[data-play]').forEach(function (el) { player.observe(el); });
  }


  /* --- Services list: move the lit filament --- */
  var saysRows = document.querySelectorAll('.says-row');
  function lightRow(row) {
    saysRows.forEach(function (r) { r.classList.toggle('lit', r === row); });
  }
  saysRows.forEach(function (row) {
    row.addEventListener('mouseenter', function () { lightRow(row); });
    row.addEventListener('focus', function () { lightRow(row); });
  });
  // Touch has no hover: light whichever row crosses the middle of the screen.
  if (saysRows.length && 'IntersectionObserver' in window && window.matchMedia('(hover: none)').matches) {
    var saysObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) lightRow(entry.target);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    saysRows.forEach(function (row) { saysObserver.observe(row); });
  }


  /* --- Gentle section settle ---
     When a wheel scroll comes to rest just short of the next section, finish the
     move. Only ever in the direction of travel, and only across the empty padding
     between sections, so nothing being read moves. Keyboard, touch and scrollbar
     are left alone, and any new wheel movement cancels the glide. */
  var settleOn = window.matchMedia('(min-width: 992px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
  var sections = document.querySelectorAll('main > section:not(.trust-strip):not(.clients-strip)');
  var SETTLE_RANGE = 90; // px; section padding is 72-100px
  var wheelDir = 0;
  var settleTimer;
  window.addEventListener('wheel', function (e) {
    wheelDir = e.ctrlKey ? 0 : Math.sign(e.deltaY);
  }, { passive: true });
  window.addEventListener('scroll', function () {
    clearTimeout(settleTimer);
    if (!wheelDir || !settleOn.matches) return;
    settleTimer = setTimeout(function () {
      var dir = wheelDir;
      wheelDir = 0;
      var offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      for (var i = 0; i < sections.length; i++) {
        var ahead = (sections[i].getBoundingClientRect().top - offset) * dir;
        if (ahead > 1 && ahead <= SETTLE_RANGE) {
          window.scrollBy({ top: ahead * dir, behavior: 'smooth' });
          return;
        }
      }
    }, 160);
  }, { passive: true });


  /* --- Navbar Scroll Effect --- */
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    function updateNavbar() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();
  }


  /* --- Mobile Nav Close on Link Click --- */
  var navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  var navCollapse = document.querySelector('.navbar-collapse');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse && navCollapse.classList.contains('show')) {
        var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });


  /* --- Contact form: hand the message to the visitor's email app ---
     There is no server, so nothing is sent until they press send there. The form
     stays filled in, in case no email app opens. */
  var contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = function (name) { return contactForm.elements[name].value.trim(); };
      var service = contactForm.elements.service;
      var lines = ['Name: ' + value('name'), 'Email: ' + value('email')];
      if (value('company')) lines.push('Company: ' + value('company'));
      if (service.value) lines.push('Service: ' + service.options[service.selectedIndex].text);
      lines.push('', value('message'));
      window.location.href = 'mailto:contact@thethinkomega.com' +
        '?subject=' + encodeURIComponent('Project enquiry from ' + value('name')) +
        '&body=' + encodeURIComponent(lines.join('\n').replace(/\r?\n/g, '\r\n'));
      document.querySelector('.form-next').classList.add('show');
    });
  }

});
