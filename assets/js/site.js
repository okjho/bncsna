/* 디자인 C 전용 화면 효과: 헤더 전환, 서비스 탭, 숫자 카운트, 맨 위로, 스크롤 진행 바 */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var header = document.querySelector('[data-header]');
    var toTop = document.querySelector('[data-to-top]');
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-solid', y > 40);
      if (toTop) toTop.classList.toggle('is-visible', y > 600);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--progress', max > 0 ? Math.min(y / max, 1) : 0);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }

    // 서비스 탭 (방향키로도 이동)
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
        if (window.innerWidth <= 980) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
      }
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(tab, false); });
        tab.addEventListener('keydown', function (e) {
          var next = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
          else if (e.key === 'Home') next = tabs[0];
          else if (e.key === 'End') next = tabs[tabs.length - 1];
          if (next) { e.preventDefault(); select(next, true); }
        });
      });
    });

    // 숫자 카운트 (30+ → 0부터 30까지)
    var stats = document.querySelectorAll('.stat-value');
    function count(el) {
      var m = el.textContent.trim().match(/^(\d+)(.*)$/);
      if (!m || reduce) return;
      var end = parseInt(m[1], 10), suffix = m[2], start = null, dur = 1600;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { count(entry.target); io.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      stats.forEach(function (s) { io.observe(s); });
    }
  });
})();

/* 메인 첫 화면 사진 자동 전환 (6초마다) */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.querySelector('[data-slider]');
    if (!root) return;
    var slides = root.querySelectorAll('.d-hero__slide');
    var cur = root.querySelector('[data-slide-current]');
    var bar = root.querySelector('[data-slide-bar]');
    var label = root.querySelector('[data-slide-label]');
    var names = ['Sea & Air Logistics', 'China Consolidation', '3-Day China to Korea'];
    var i = 0;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function play(slide) {
      var v = slide.querySelector('video');
      if (!v || reduce) return;
      v.preload = 'auto';
      try { v.currentTime = 0; } catch (e) {}
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    function show(n) {
      var old = slides[i];
      i = n % slides.length;
      if (old !== slides[i]) old.classList.remove('is-active');
      slides[i].classList.add('is-active');
      play(slides[i]);
      var next = slides[(i + 1) % slides.length].querySelector('video');
      if (next) next.preload = 'auto';
      setTimeout(function () { var v = old.querySelector('video'); if (v && old !== slides[i]) v.pause(); }, 1700);
      if (cur) cur.textContent = '0' + (i + 1);
      if (label) label.textContent = names[i] || '';
      if (bar) { bar.classList.remove('is-run'); void bar.offsetWidth; bar.classList.add('is-run'); }
    }
    show(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(function () { show(i + 1); }, 6000);
  });
})();

/* 오시는 길: 설정 파일의 주소로 지도와 지도 앱 링크 채우기 */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.querySelector('[data-location]');
    if (!box) return;
    var cfg = window.SITE_CONFIG || {};
    var q = String(cfg.mapQuery || cfg.address || '').trim();
    if (!q) { box.hidden = true; return; }
    var e = encodeURIComponent(q);
    var frame = box.querySelector('[data-map-embed]');
    if (frame) frame.src = 'https://maps.google.com/maps?q=' + e + '&hl=ko&z=17&output=embed';
    var links = {
      naver: 'https://map.naver.com/p/search/' + e,
      kakao: 'https://map.kakao.com/link/search/' + e,
      google: 'https://www.google.com/maps/search/?api=1&query=' + e
    };
    box.querySelectorAll('[data-map-link]').forEach(function (a) { a.href = links[a.getAttribute('data-map-link')]; });
  });
})();

/* 찾아오는 길: 주소 복사 */
(function () {
  document.querySelectorAll('[data-copy-address]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var addr = btn.parentNode.querySelector('.d-location__card-addr');
      var text = addr ? addr.textContent.trim() : '';
      if (!text) return;
      var done = function () {
        var lang = (document.documentElement.lang || 'ko').slice(0, 2);
        var original = btn.textContent;
        btn.textContent = { en: 'Copied', zh: '已复制' }[lang] || '복사됨';
        btn.classList.add('is-done');
        setTimeout(function () { btn.textContent = original; btn.classList.remove('is-done'); }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        ta.remove();
      }
    });
  });
})();
