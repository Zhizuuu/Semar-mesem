/**
* Template Name: Yummy
* Template URL: https://bootstrapmade.com/yummy-bootstrap-restaurant-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

/**
 * Tema Nusantara: mode terang / gelap
 * - Belum ada pilihan tersimpan: tema mengikuti pengaturan perangkat (diatur di CSS).
 * - Tombol di header menyimpan pilihan pengunjung di localStorage ("semar-theme").
 * Dibungkus try/catch dan dipisah dari kode template agar tidak saling mengganggu.
 */
(function() {
  "use strict";
  try {
    var KEY = 'semar-theme';
    var root = document.documentElement;
    var lightQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    var btn = null;
    var icon = null;

    function readStored() {
      try {
        var v = localStorage.getItem(KEY);
        return (v === 'light' || v === 'dark') ? v : null;
      } catch (e) {
        return null;
      }
    }

    function writeStored(v) {
      try { localStorage.setItem(KEY, v); } catch (e) { /* mode privat: abaikan */ }
    }

    // Tema yang sedang tampil: pilihan tersimpan, atau pengaturan perangkat (default gelap)
    function effective() {
      var s = readStored();
      if (s) return s;
      return (lightQuery && lightQuery.matches) ? 'light' : 'dark';
    }

    function paint() {
      if (!btn) return;
      var isDark = effective() === 'dark';
      var label = isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap';
      icon.className = 'bi ' + (isDark ? 'bi-sun' : 'bi-moon-stars');
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }

    function build() {
      var container = document.querySelector('#header .container') || document.querySelector('.header .container');
      if (!container) return;

      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-toggle';
      icon = document.createElement('i');
      icon.setAttribute('aria-hidden', 'true');
      btn.appendChild(icon);

      // Bungkus tombol tema + tombol "Book a Table" agar susunan header tidak bergeser
      var cta = container.querySelector('.btn-getstarted');
      var wrap = document.createElement('div');
      wrap.className = 'header-actions';
      if (cta) {
        container.insertBefore(wrap, cta);
        wrap.appendChild(btn);
        wrap.appendChild(cta);
      } else {
        container.appendChild(wrap);
        wrap.appendChild(btn);
      }

      btn.addEventListener('click', function() {
        var next = effective() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        writeStored(next);
        paint();
      });
      paint();
    }

    var saved = readStored();
    if (saved) root.setAttribute('data-theme', saved);

    if (lightQuery) {
      if (lightQuery.addEventListener) lightQuery.addEventListener('change', paint);
      else if (lightQuery.addListener) lightQuery.addListener(paint);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
  } catch (e) {
    /* tema tidak boleh mengganggu fungsi lain */
  }
})();

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();