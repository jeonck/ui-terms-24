/* 레퍼런스 사이트 렌더러: 모듈 데이터(html/css/js)를 그대로 화면에 실행하고, 같은 코드를 보여 줍니다. */
(function () {
  var MODULES = window.UI_MODULES.slice().sort(function (a, b) { return a.num - b.num; });
  var GROUPS = window.UI_GROUPS;

  function dedent(text) {
    var lines = String(text).replace(/^\n+/, '').replace(/\s+$/, '').split('\n');
    var min = Infinity;
    lines.forEach(function (l) {
      if (l.trim()) min = Math.min(min, l.match(/^ */)[0].length);
    });
    if (min === Infinity) min = 0;
    return lines.map(function (l) { return l.slice(min); }).join('\n');
  }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  var BASE = dedent(window.UI_BASE_CSS);
  MODULES.forEach(function (m) {
    m.code = { html: dedent(m.html), css: dedent(m.css), js: dedent(m.js) };
  });

  function standalone(m) {
    return [
      '<!-- ' + m.num + '. ' + m.ko + ' (' + m.en + ') — 공통 토큰 포함 단일 스니펫 -->',
      '<style>',
      BASE,
      '',
      m.code.css,
      '</style>',
      '',
      m.code.html,
      '',
      '<script>',
      m.code.js,
      '</' + 'script>'
    ].join('\n');
  }

  /* ---------- 복사 ---------- */
  var toastEl = document.getElementById('copy-toast');
  var toastTimer;
  function notify(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1600);
  }
  function copy(text, label) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* noop */ }
      ta.remove();
      notify(label + ' 복사했어요');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { notify(label + ' 복사했어요'); }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- 스타일 주입 ---------- */
  var style = document.createElement('style');
  style.id = 'ui-module-styles';
  style.textContent = BASE + '\n' + MODULES.map(function (m) { return m.code.css; }).join('\n');
  document.head.appendChild(style);

  document.getElementById('base-code').textContent = BASE;
  document.querySelector('[data-copy="base"]').addEventListener('click', function () { copy(BASE, '공통 토큰 CSS'); });

  /* ---------- 사이드 내비 ---------- */
  var nav = document.getElementById('sidenav');
  GROUPS.forEach(function (g) {
    nav.appendChild(el('h3', { text: g.title }));
    MODULES.filter(function (m) { return m.group === g.id; }).forEach(function (m) {
      nav.appendChild(el('a', { href: '#' + m.id, 'data-id': m.id }, [
        el('span', { class: 'n', text: m.num }),
        el('span', { text: m.ko }),
        el('small', { text: m.en })
      ]));
    });
  });

  /* ---------- 카드 ---------- */
  function codeBlock(m) {
    var wrap = el('details', { class: 'code-wrap' });
    wrap.appendChild(el('summary', { text: '코드 보기' }));
    var tabs = el('div', { class: 'code-tabs', role: 'tablist', 'aria-label': m.ko + ' 코드' });
    var pre = el('pre', { class: 'code' });
    var code = el('code');
    pre.appendChild(code);
    var current = 'html';
    ['html', 'css', 'js'].forEach(function (lang) {
      var t = el('button', { type: 'button', class: 'code-tab', role: 'tab', 'aria-selected': String(lang === 'html'), text: lang.toUpperCase() });
      t.addEventListener('click', function () {
        current = lang;
        tabs.querySelectorAll('.code-tab').forEach(function (b) { b.setAttribute('aria-selected', String(b === t)); });
        code.textContent = m.code[lang];
      });
      tabs.appendChild(t);
    });
    tabs.appendChild(el('span', { class: 'spacer' }));
    var copyTab = el('button', { type: 'button', class: 'copy-btn', text: '탭 복사' });
    copyTab.addEventListener('click', function () { copy(m.code[current], m.ko + ' ' + current.toUpperCase()); });
    var copyAll = el('button', { type: 'button', class: 'copy-btn', text: '전체 복사' });
    copyAll.addEventListener('click', function () { copy(standalone(m), m.ko + ' 전체 코드'); });
    tabs.appendChild(copyTab);
    tabs.appendChild(copyAll);
    code.textContent = m.code.html;
    wrap.appendChild(tabs);
    wrap.appendChild(pre);
    wrap.appendChild(el('p', { class: 'code-note', text: '전체 복사는 공통 토큰 + CSS + HTML + JS를 한 덩어리로 복사해요. 빈 HTML 파일에 붙여 넣으면 바로 동작해요.' }));
    return wrap;
  }

  var groupsBox = document.getElementById('groups');
  GROUPS.forEach(function (g) {
    var section = el('section', { class: 'group', id: 'group-' + g.id, 'aria-labelledby': 'gh-' + g.id });
    section.appendChild(el('div', { class: 'group-head' }, [
      el('h2', { id: 'gh-' + g.id, text: g.title }),
      el('p', { text: g.desc })
    ]));
    var grid = el('div', { class: 'grid' });
    MODULES.filter(function (m) { return m.group === g.id; }).forEach(function (m) {
      var card = el('article', { class: 'module', id: m.id, 'data-search': (m.ko + ' ' + m.en + ' ' + m.desc + ' ' + m.id).toLowerCase() });
      var promptCopy = el('button', { type: 'button', class: 'mini-copy', text: '복사' });
      promptCopy.addEventListener('click', function () { copy(m.prompt, '프롬프트'); });
      card.appendChild(el('header', { class: 'module-head' }, [
        el('span', { class: 'num', text: m.num }),
        el('div', {}, [
          el('h3', { html: '' }, [document.createTextNode(m.ko + ' '), el('small', { text: m.en })]),
          el('p', { text: m.desc })
        ]),
        el('a', { class: 'anchor', href: '#' + m.id, 'aria-label': m.ko + ' 링크', text: '#' })
      ]));
      card.appendChild(el('div', { class: 'demo', html: m.code.html }));
      card.appendChild(el('div', { class: 'prompt' }, [
        el('div', { class: 'prompt-label' }, [el('span', { text: '💬 AI에게 이렇게 말해 보세요' }), promptCopy]),
        el('p', { text: m.prompt })
      ]));
      card.appendChild(codeBlock(m));
      grid.appendChild(card);
    });
    section.appendChild(grid);
    groupsBox.appendChild(section);
  });

  /* ---------- 모듈 JS 실행 (화면의 코드와 동일) ---------- */
  MODULES.forEach(function (m) {
    try { new Function(m.code.js)(); } catch (e) { console.error('[' + m.id + ']', e); }
  });

  /* ---------- 테마 ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  function syncThemeBtn() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ui24-theme', next); } catch (e) { /* noop */ }
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ---------- 검색 ---------- */
  var search = document.getElementById('search');
  var empty = document.getElementById('empty');
  search.addEventListener('input', function () {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    document.querySelectorAll('.module').forEach(function (card) {
      var hit = !q || card.dataset.search.indexOf(q) !== -1;
      card.hidden = !hit;
      if (hit) shown++;
      var link = nav.querySelector('[data-id="' + card.id + '"]');
      if (link) link.hidden = !hit;
    });
    document.querySelectorAll('.group').forEach(function (g) {
      g.hidden = !g.querySelector('.module:not([hidden])');
    });
    empty.hidden = shown > 0;
  });

  /* ---------- 현재 위치 표시 ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll('a').forEach(function (a) {
          var on = a.dataset.id === entry.target.id;
          a.classList.toggle('is-active', on);
          if (on && window.innerWidth <= 900) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.module').forEach(function (card) { io.observe(card); });
  }

  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
  }
})();
