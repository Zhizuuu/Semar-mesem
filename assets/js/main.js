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

      // Bungkus tombol tema agar susunan header tidak bergeser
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

/**
 * Tinggi header -> variabel CSS --header-h
 * Dipakai CSS beranda agar hero bisa ditarik ke belakang header transparan
 * dengan tepat. Tinggi header berbeda di desktop dan ponsel (kolom pencarian
 * pindah ke baris sendiri), jadi diukur otomatis dan diperbarui saat berubah.
 */
(function() {
  "use strict";
  var header = document.getElementById('header');
  if (!header) return;

  function setHeaderHeight() {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }

  setHeaderHeight();
  window.addEventListener('load', setHeaderHeight);
  window.addEventListener('resize', setHeaderHeight);

  if (window.ResizeObserver) {
    new ResizeObserver(setHeaderHeight).observe(header);
  }
})();

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   * (ambang 10px agar header cepat berubah dari transparan menjadi solid)
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 10 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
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


/**
 * Pencarian header: cari halaman, menu, dan layanan (data di assets/js/search-index.js)
 */
(function () {
  "use strict";
  var form = document.getElementById('headerSearch');
  var input = document.getElementById('headerSearchInput');
  var list = document.getElementById('headerSearchResults');
  var data = window.SEMAR_SEARCH_INDEX || [];
  if (!form || !input || !list) return;

  var MAX = 15;
  var active = -1;

  function norm(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' dan ');
  }

  function search(q) {
    var tokens = norm(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    var out = [];
    data.forEach(function (item) {
      var title = norm(item.t);
      var hay = title + ' ' + norm(item.d) + ' ' + norm(item.c);
      var score = 0;
      for (var i = 0; i < tokens.length; i++) {
        if (hay.indexOf(tokens[i]) === -1) return;
        if (title.indexOf(tokens[i]) === 0) score += 3;
        else if (title.indexOf(tokens[i]) > -1) score += 2;
        else score += 1;
      }
      out.push({ item: item, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, MAX).map(function (o) { return o.item; });
  }

  function isExternal(u) { return /^https?:\/\//i.test(u); }

  function open(item) {
    if (isExternal(item.u)) window.open(item.u, '_blank', 'noopener');
    else window.location.href = item.u;
  }

  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    active = -1;
  }

  function setActive(n) {
    var links = list.querySelectorAll('a');
    if (!links.length) return;
    active = (n + links.length) % links.length;
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === active); });
    links[active].scrollIntoView({ block: 'nearest' });
  }

  function render() {
    var q = input.value.trim();
    list.innerHTML = '';
    active = -1;
    if (!q) { close(); return []; }

    var results = search(q);
    if (!results.length) {
      var empty = document.createElement('li');
      empty.className = 'hs-empty';
      empty.textContent = 'Tidak ada hasil untuk "' + q + '"';
      list.appendChild(empty);
    }
    results.forEach(function (item) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      var a = document.createElement('a');
      a.href = item.u;
      if (isExternal(item.u)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      var title = document.createElement('span');
      title.className = 'hs-title';
      title.textContent = item.t;
      if (isExternal(item.u)) {
        var ic = document.createElement('i');
        ic.className = 'bi bi-box-arrow-up-right';
        ic.setAttribute('aria-hidden', 'true');
        title.appendChild(ic);
      }
      var meta = document.createElement('span');
      meta.className = 'hs-meta';
      meta.textContent = item.d && item.d !== item.c ? item.c + ' \u00B7 ' + item.d : item.c;
      a.appendChild(title);
      a.appendChild(meta);
      li.appendChild(a);
      list.appendChild(li);
    });
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    return results;
  }

  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (input.value.trim()) render(); });

  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) render(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Escape') { close(); input.blur(); }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var results = render();
    if (!results.length) return;
    open(results[active > -1 ? active : 0]);
    close();
  });

  document.addEventListener('click', function (e) {
    if (!form.contains(e.target)) close();
  });
})();
