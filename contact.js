document.addEventListener('DOMContentLoaded', function () {

  /* Mobile hamburger menu */
  var menuBtn = document.getElementById('menuBtn');
  var mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      mobileNav.classList.toggle('show');
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('show');
      });
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    });
  });

  /* Contact form submit -> success state (no real backend) */
  var form = document.getElementById('contactForm');
  var successBox = document.getElementById('successBox');

  if (form && successBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.add('hide');
      successBox.classList.add('show');
    });
  }
});