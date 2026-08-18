document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile menu toggle (desktop nav collapses under 980px) ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var mainNav = document.querySelector('header nav');

  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', function () {
      mainNav.classList.toggle('mobile-open');
      var expanded = mainNav.classList.contains('mobile-open');
      menuBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      menuBtn.textContent = expanded ? '✕' : '☰';
    });

    // Close the mobile menu after a link is tapped
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('mobile-open');
        menuBtn.textContent = '☰';
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu if window is resized back to desktop width
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && mainNav.classList.contains('mobile-open')) {
        mainNav.classList.remove('mobile-open');
        menuBtn.textContent = '☰';
      }
    });
  }

  /* ---------- Active link highlighting (top nav + mobile bottom nav) ---------- */
  var allNavLinks = document.querySelectorAll('header nav a, .mobile-bottom-nav a');

  function setActiveLink(clicked) {
    var group = clicked.closest('nav') || clicked.closest('.mobile-bottom-nav');
    if (!group) return;
    group.querySelectorAll('a').forEach(function (a) { a.classList.remove('active'); });
    clicked.classList.add('active');
  }

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setActiveLink(link);
    });
  });

  /* ---------- Smooth scroll for on-page anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var headerOffset = 70;
          var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Back-to-top button ---------- */
  var backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.textContent = '↑';
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});