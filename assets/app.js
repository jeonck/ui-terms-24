/* 레퍼런스 사이트 렌더러: 모듈 데이터(html/css/js)를 그대로 화면에 실행하고, 같은 코드를 보여 줍니다. */
(function () {
  var MODULES = window.UI_MODULES.slice().sort(function (a, b) { return a.num - b.num; });
  var GROUPS = window.UI_GROUPS;
  var DICT = window.UI_I18N;
  var lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ko';
  var hooks = [];               /* 언어가 바뀔 때 다시 실행할 문구 갱신 함수 */
  function T(key) { return DICT[lang][key]; }
  function onLang(fn) { hooks.push(fn); fn(); }
  function name(m) { return lang === 'en' ? m.en : m.ko; }
  function altName(m) { return lang === 'en' ? m.ko : m.en; }
  function mText(m, key) {
    var tr = DICT[lang].modules[m.id];
    return (tr && tr[key]) || m[key];
  }
  function gText(g, key) { return DICT[lang].groups[g.id][key]; }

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
      notify(T('copied')(label));
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { notify(T('copied')(label)); }, fallback);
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
  document.querySelector('[data-copy="base"]').addEventListener('click', function () { copy(BASE, T('whatBase')); });

  /* ---------- 사이드 내비 ---------- */
  var nav = document.getElementById('sidenav');
  GROUPS.forEach(function (g) {
    var h = el('h3');
    nav.appendChild(h);
    onLang(function () { h.textContent = gText(g, 'title'); });
    MODULES.filter(function (m) { return m.group === g.id; }).forEach(function (m) {
      var main = el('span'), sub = el('small');
      nav.appendChild(el('a', { href: '#' + m.id, 'data-id': m.id }, [el('span', { class: 'n', text: m.num }), main, sub]));
      onLang(function () { main.textContent = name(m); sub.textContent = altName(m); });
    });
  });

  /* ---------- 카드 ---------- */
  function codeBlock(m) {
    var wrap = el('details', { class: 'code-wrap' });
    var summary = el('summary');
    wrap.appendChild(summary);
    var tabs = el('div', { class: 'code-tabs', role: 'tablist' });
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
    var copyTab = el('button', { type: 'button', class: 'copy-btn' });
    copyTab.addEventListener('click', function () { copy(m.code[current], name(m) + ' ' + current.toUpperCase()); });
    var copyAll = el('button', { type: 'button', class: 'copy-btn' });
    copyAll.addEventListener('click', function () { copy(standalone(m), T('whatAll')(name(m))); });
    tabs.appendChild(copyTab);
    tabs.appendChild(copyAll);
    code.textContent = m.code.html;
    wrap.appendChild(tabs);
    wrap.appendChild(pre);
    var note = el('p', { class: 'code-note' });
    wrap.appendChild(note);
    onLang(function () {
      summary.textContent = T('showCode');
      tabs.setAttribute('aria-label', T('codeOf')(name(m)));
      copyTab.textContent = T('copyTab');
      copyAll.textContent = T('copyAll');
      note.textContent = T('codeNote');
    });
    return wrap;
  }

  var groupsBox = document.getElementById('groups');
  GROUPS.forEach(function (g) {
    var section = el('section', { class: 'group', id: 'group-' + g.id, 'aria-labelledby': 'gh-' + g.id });
    var gh = el('h2', { id: 'gh-' + g.id }), gp = el('p');
    section.appendChild(el('div', { class: 'group-head' }, [gh, gp]));
    onLang(function () { gh.textContent = gText(g, 'title'); gp.textContent = gText(g, 'desc'); });
    var grid = el('div', { class: 'grid' });
    MODULES.filter(function (m) { return m.group === g.id; }).forEach(function (m) {
      var en = DICT.en.modules[m.id] || {};
      var searchText = [m.ko, m.en, m.desc, en.desc || '', m.id].join(' ').toLowerCase();
      var card = el('article', { class: 'module', id: m.id, 'data-search': searchText });
      var promptCopy = el('button', { type: 'button', class: 'mini-copy' });
      promptCopy.addEventListener('click', function () { copy(mText(m, 'prompt'), T('whatPrompt')); });
      var titleMain = document.createTextNode(''), titleSub = el('small'), descP = el('p');
      var anchor = el('a', { class: 'anchor', href: '#' + m.id, text: '#' });
      card.appendChild(el('header', { class: 'module-head' }, [
        el('span', { class: 'num', text: m.num }),
        el('div', {}, [el('h3', {}, [titleMain, titleSub]), descP]),
        anchor
      ]));
      card.appendChild(el('div', { class: 'demo', html: m.code.html }));
      var promptLabel = el('span'), promptP = el('p');
      card.appendChild(el('div', { class: 'prompt' }, [
        el('div', { class: 'prompt-label' }, [promptLabel, promptCopy]),
        promptP
      ]));
      onLang(function () {
        titleMain.textContent = name(m) + ' ';
        titleSub.textContent = altName(m);
        descP.textContent = mText(m, 'desc');
        anchor.setAttribute('aria-label', T('linkOf')(name(m)));
        promptLabel.textContent = T('promptLabel');
        promptCopy.textContent = T('copy');
        promptP.textContent = mText(m, 'prompt');
      });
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
    themeBtn.setAttribute('aria-label', dark ? T('themeToLight') : T('themeToDark'));
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ui24-theme', next); } catch (e) { /* noop */ }
    syncThemeBtn();
  });
  syncThemeBtn();
  hooks.push(syncThemeBtn);

  /* ---------- 언어 (한국어 / English) ---------- */
  var langBtn = document.getElementById('lang-toggle');
  var metaDesc = document.querySelector('meta[name="description"]');
  var searchBox = document.getElementById('search');
  function applyStatic() {
    document.documentElement.setAttribute('lang', T('htmlLang'));
    document.title = T('title');
    if (metaDesc) metaDesc.setAttribute('content', T('metaDesc'));
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = T(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function (n) { n.innerHTML = T(n.getAttribute('data-i18n-html')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', T(n.getAttribute('data-i18n-aria'))); });
    searchBox.setAttribute('placeholder', T('searchPlaceholder'));
    langBtn.textContent = T('langBtn');
    langBtn.setAttribute('aria-label', T('langBtnLabel'));
    langBtn.setAttribute('title', T('langBtnLabel'));
  }
  onLang(applyStatic);
  langBtn.addEventListener('click', function () {
    lang = lang === 'en' ? 'ko' : 'en';
    try { localStorage.setItem('ui24-lang', lang); } catch (e) { /* noop */ }
    hooks.forEach(function (fn) { fn(); });
  });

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
