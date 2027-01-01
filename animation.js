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


  /* --- CTA Form Handler --- */
  var ctaForm = document.querySelector('.cta-form form');
  if (ctaForm) {
    ctaForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formEl = this;
      var successEl = formEl.closest('.cta-form').querySelector('.form-success')
        || formEl.parentElement.querySelector('.form-success');
      if (successEl) {
        formEl.style.display = 'none';
        successEl.classList.add('show');
      }
    });
  }

  var contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formEl = this;
      var successEl = formEl.closest('.contact-form').querySelector('.form-success')
        || formEl.parentElement.querySelector('.form-success');
      if (successEl) {
        formEl.style.display = 'none';
        successEl.classList.add('show');
      }
    });
  }

});
