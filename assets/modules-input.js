/* 1~12: 선택 · 입력 컴포넌트 */
window.UI_MODULES.push(
{
  id: 'checkbox', num: 1, group: 'input',
  ko: '체크박스', en: 'Checkbox',
  desc: '여러 옵션을 각각 켜거나 끄기',
  prompt: '관심사 목록은 체크박스(Checkbox)로 만들어 줘. 여러 개를 동시에 고를 수 있고, 선택된 항목은 배경색이 바뀌게.',
  html: `
    <div class="ui-panel ui-checkbox">
      <h4>관심사를 선택하세요</h4>
      <p class="ui-sub">여러 개를 골라도 돼요</p>
      <label class="cb-item"><input type="checkbox" checked><span class="cb-box" aria-hidden="true"></span>프로덕트 디자인</label>
      <label class="cb-item"><input type="checkbox"><span class="cb-box" aria-hidden="true"></span>모션 그래픽</label>
      <label class="cb-item"><input type="checkbox"><span class="cb-box" aria-hidden="true"></span>브랜딩</label>
      <p class="cb-result" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-checkbox .cb-item {
      position: relative; display: flex; align-items: center; gap: 10px;
      margin-top: 8px; padding: 12px 14px; border-radius: 12px;
      background: var(--ui-surface-2); cursor: pointer; transition: background .2s;
    }
    .ui-checkbox .cb-item:has(input:checked) { background: var(--ui-primary-weak); }
    .ui-checkbox input { position: absolute; opacity: 0; pointer-events: none; }
    .ui-checkbox .cb-box {
      flex: none; width: 20px; height: 20px; border-radius: 6px;
      border: 2px solid var(--ui-border); display: grid; place-items: center;
      background: var(--ui-surface); transition: .2s;
    }
    .ui-checkbox input:checked + .cb-box { background: var(--ui-primary); border-color: var(--ui-primary); }
    .ui-checkbox input:checked + .cb-box::after {
      content: ""; width: 5px; height: 10px; margin-top: -2px;
      border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg);
    }
    .ui-checkbox input:focus-visible + .cb-box { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .ui-checkbox .cb-result { margin: 12px 0 0; font-size: 13px; color: var(--ui-muted); }`,
  js: `
    document.querySelectorAll('.ui-checkbox').forEach(function (root) {
      var out = root.querySelector('.cb-result');
      function update() {
        var picked = Array.from(root.querySelectorAll('input:checked')).map(function (input) {
          return input.parentElement.textContent.trim();
        });
        out.textContent = picked.length ? '선택: ' + picked.join(', ') : '아직 선택하지 않았어요';
      }
      root.addEventListener('change', update);
      update();
    });`
},
{
  id: 'radio', num: 2, group: 'input',
  ko: '라디오 버튼', en: 'Radio Button',
  desc: '여러 옵션 중 하나만 고르기',
  prompt: '배송 방법은 라디오 버튼(Radio Button)으로. 한 번에 하나만 선택되고, 각 옵션에 가격과 도착일을 보조 텍스트로 넣어 줘.',
  html: `
    <div class="ui-panel ui-radio">
      <h4>배송 방법을 선택하세요</h4>
      <p class="ui-sub">하나만 고를 수 있어요</p>
      <label class="rd-item">
        <input type="radio" name="ui-radio-ship" value="일반 배송" checked>
        <span class="rd-dot" aria-hidden="true"></span>
        <span class="rd-text"><b>일반 배송</b><small>무료 · 2~3일</small></span>
      </label>
      <label class="rd-item">
        <input type="radio" name="ui-radio-ship" value="빠른 배송">
        <span class="rd-dot" aria-hidden="true"></span>
        <span class="rd-text"><b>빠른 배송</b><small>3,000원 · 내일 도착</small></span>
      </label>
      <p class="rd-result" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-radio .rd-item {
      position: relative; display: flex; align-items: center; gap: 12px;
      margin-top: 8px; padding: 14px; border-radius: 12px; cursor: pointer;
      border: 1.5px solid var(--ui-border); transition: .2s;
    }
    .ui-radio .rd-item:has(input:checked) { border-color: var(--ui-primary); background: var(--ui-primary-weak); }
    .ui-radio input { position: absolute; opacity: 0; pointer-events: none; }
    .ui-radio .rd-dot {
      flex: none; width: 20px; height: 20px; border-radius: 50%;
      border: 2px solid var(--ui-border); background: var(--ui-surface); transition: .2s;
    }
    .ui-radio input:checked + .rd-dot {
      border-color: var(--ui-primary); background: var(--ui-primary);
      box-shadow: inset 0 0 0 4px var(--ui-surface);
    }
    .ui-radio input:focus-visible + .rd-dot { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .ui-radio .rd-text b { display: block; font-size: 14px; }
    .ui-radio .rd-text small { font-size: 12px; color: var(--ui-muted); }
    .ui-radio .rd-result { margin: 12px 0 0; font-size: 13px; color: var(--ui-muted); }`,
  js: `
    document.querySelectorAll('.ui-radio').forEach(function (root) {
      var out = root.querySelector('.rd-result');
      function update() {
        var picked = root.querySelector('input:checked');
        out.textContent = '선택: ' + picked.value;
      }
      root.addEventListener('change', update);
      update();
    });`
},
{
  id: 'chip', num: 3, group: 'input',
  ko: '칩', en: 'Chip',
  desc: '짧은 라벨을 눌러 옵션 선택',
  prompt: '용량 선택은 둥근 칩(Chip) 3개로. 선택된 칩은 파란 배경에 체크 표시, 나머지는 회색.',
  html: `
    <div class="ui-panel ui-chip">
      <h4>용량 선택</h4>
      <p class="ui-sub">원하는 용량을 하나 골라 주세요</p>
      <div class="chip-row" role="group" aria-label="용량">
        <button type="button" class="chip" aria-pressed="true">소형</button>
        <button type="button" class="chip" aria-pressed="false">중형</button>
        <button type="button" class="chip" aria-pressed="false">대형</button>
      </div>
    </div>`,
  css: `
    .ui-chip .chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .ui-chip .chip {
      border: 0; border-radius: 999px; padding: 9px 16px; cursor: pointer;
      background: var(--ui-surface-2); color: var(--ui-text);
      font-size: 14px; font-weight: 600; transition: background .2s, transform .1s;
    }
    .ui-chip .chip:active { transform: scale(0.95); }
    .ui-chip .chip[aria-pressed="true"] { background: var(--ui-primary); color: #fff; }
    .ui-chip .chip[aria-pressed="true"]::after { content: " ✓"; }`,
  js: `
    document.querySelectorAll('.ui-chip').forEach(function (root) {
      var chips = root.querySelectorAll('.chip');
      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        });
      });
    });`
},
{
  id: 'dropdown', num: 4, group: 'input',
  ko: '드롭다운', en: 'Dropdown',
  desc: '버튼 아래에 관련 메뉴 열기',
  prompt: '파일 옆 ⋯ 버튼을 누르면 드롭다운(Dropdown) 메뉴가 열리게 해 줘. 이름 변경, 공유, 삭제(빨간색). 바깥을 누르거나 Esc로 닫혀야 해.',
  html: `
    <div class="ui-panel ui-dropdown">
      <h4>내 파일</h4>
      <p class="ui-sub">프로젝트 파일을 관리해요</p>
      <div class="dd-row">
        <span>📄 기획서.pdf</span>
        <div class="dd">
          <button type="button" class="dd-trigger" aria-haspopup="menu" aria-expanded="false" aria-label="더보기">⋯</button>
          <ul class="dd-menu" role="menu" hidden>
            <li><button type="button" role="menuitem">✏️ 이름 변경</button></li>
            <li><button type="button" role="menuitem">🔗 공유</button></li>
            <li><button type="button" role="menuitem" class="is-danger">🗑️ 삭제</button></li>
          </ul>
        </div>
      </div>
      <p class="dd-result" aria-live="polite">⋯ 버튼을 눌러 보세요</p>
    </div>`,
  css: `
    .ui-dropdown { min-height: 230px; }
    .ui-dropdown .dd-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 12px; border-radius: 12px; background: var(--ui-surface-2);
    }
    .ui-dropdown .dd { position: relative; }
    .ui-dropdown .dd-trigger {
      width: 32px; height: 32px; border: 0; border-radius: 8px; cursor: pointer;
      background: var(--ui-surface); color: var(--ui-text); font-size: 16px;
    }
    .ui-dropdown .dd-menu {
      position: absolute; right: 0; top: calc(100% + 6px); z-index: 10;
      min-width: 150px; margin: 0; padding: 6px; list-style: none;
      background: var(--ui-surface); border: 1px solid var(--ui-border);
      border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, .15);
      animation: dd-in .15s ease-out;
    }
    .ui-dropdown .dd-menu button {
      width: 100%; padding: 9px 10px; border: 0; border-radius: 8px; text-align: left;
      background: transparent; color: var(--ui-text); font-size: 13px; cursor: pointer;
    }
    .ui-dropdown .dd-menu button:hover, .ui-dropdown .dd-menu button:focus-visible { background: var(--ui-surface-2); }
    .ui-dropdown .dd-menu .is-danger { color: var(--ui-danger); }
    .ui-dropdown .dd-result { margin: 12px 0 0; font-size: 13px; color: var(--ui-muted); }
    @keyframes dd-in { from { opacity: 0; transform: translateY(-4px); } }`,
  js: `
    document.querySelectorAll('.ui-dropdown').forEach(function (root) {
      var trigger = root.querySelector('.dd-trigger');
      var menu = root.querySelector('.dd-menu');
      var out = root.querySelector('.dd-result');
      function setOpen(open) {
        menu.hidden = !open;
        trigger.setAttribute('aria-expanded', String(open));
        if (open) menu.querySelector('button').focus();
      }
      trigger.addEventListener('click', function () { setOpen(menu.hidden); });
      menu.addEventListener('click', function (e) {
        var item = e.target.closest('button');
        if (!item) return;
        out.textContent = '"' + item.textContent.trim() + '" 을(를) 선택했어요';
        setOpen(false);
        trigger.focus();
      });
      document.addEventListener('click', function (e) {
        if (!root.querySelector('.dd').contains(e.target)) setOpen(false);
      });
      root.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !menu.hidden) { setOpen(false); trigger.focus(); }
      });
    });`
},
{
  id: 'select', num: 5, group: 'input',
  ko: '셀렉트', en: 'Select',
  desc: '목록에서 하나의 값 선택',
  prompt: '앱 언어 설정은 셀렉트(Select) 박스로. 기본 브라우저 select를 쓰되 오른쪽에 화살표 아이콘만 커스텀해 줘.',
  html: `
    <div class="ui-panel ui-select">
      <h4>앱 언어</h4>
      <p class="ui-sub">앱에서 사용할 언어를 선택해 주세요</p>
      <label class="sel-wrap">
        <span class="sr-only">언어</span>
        <select>
          <option>한국어</option>
          <option>English</option>
          <option>日本語</option>
          <option>Español</option>
        </select>
      </label>
      <p class="sel-result" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-select .sel-wrap { position: relative; display: block; }
    .ui-select select {
      width: 100%; appearance: none; -webkit-appearance: none; cursor: pointer;
      padding: 12px 40px 12px 14px; border-radius: 12px;
      border: 1.5px solid var(--ui-border); background: var(--ui-surface);
      color: var(--ui-text); font: inherit; font-size: 14px;
    }
    .ui-select select:focus { border-color: var(--ui-primary); outline: none; }
    .ui-select .sel-wrap::after {
      content: ""; position: absolute; right: 16px; top: 50%; pointer-events: none;
      width: 8px; height: 8px; border: solid var(--ui-muted); border-width: 0 2px 2px 0;
      transform: translateY(-70%) rotate(45deg);
    }
    .ui-select .sel-result { margin: 12px 0 0; font-size: 13px; color: var(--ui-muted); }`,
  js: `
    document.querySelectorAll('.ui-select').forEach(function (root) {
      var select = root.querySelector('select');
      var out = root.querySelector('.sel-result');
      function update() { out.textContent = '현재 언어: ' + select.value; }
      select.addEventListener('change', update);
      update();
    });`
},
{
  id: 'combobox', num: 6, group: 'input',
  ko: '콤보박스', en: 'Combo Box',
  desc: '입력으로 후보를 좁혀 선택',
  prompt: '여행지 검색은 콤보박스(Combo Box)로. 입력하면 아래 후보 목록이 실시간으로 걸러지고, 방향키와 Enter로도 고를 수 있게.',
  html: `
    <div class="ui-panel ui-combobox">
      <h4>여행지 찾기</h4>
      <p class="ui-sub">도시 이름을 입력해 검색해 보세요</p>
      <div class="cbx">
        <input type="text" role="combobox" aria-expanded="false" aria-controls="ui-cbx-list"
               aria-autocomplete="list" aria-label="도시 검색" placeholder="🔍 예: 런던" autocomplete="off">
        <ul id="ui-cbx-list" class="cbx-list" role="listbox" hidden></ul>
      </div>
      <p class="cbx-result" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-combobox { min-height: 250px; }
    .ui-combobox .cbx { position: relative; }
    .ui-combobox input {
      width: 100%; padding: 12px 14px; border-radius: 12px;
      border: 1.5px solid var(--ui-border); background: var(--ui-surface);
      color: var(--ui-text); font: inherit; font-size: 14px;
    }
    .ui-combobox input:focus { border-color: var(--ui-primary); outline: none; }
    .ui-combobox .cbx-list {
      position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 10;
      max-height: 168px; overflow-y: auto; margin: 0; padding: 6px; list-style: none;
      background: var(--ui-surface); border: 1px solid var(--ui-border);
      border-radius: 12px; box-shadow: 0 10px 30px rgba(0, 0, 0, .15);
    }
    .ui-combobox .cbx-list li { padding: 9px 10px; border-radius: 8px; cursor: pointer; }
    .ui-combobox .cbx-list li[aria-selected="true"], .ui-combobox .cbx-list li:hover { background: var(--ui-primary-weak); }
    .ui-combobox .cbx-list li.is-empty { color: var(--ui-muted); cursor: default; background: none; }
    .ui-combobox .cbx-result { margin: 12px 0 0; font-size: 13px; color: var(--ui-muted); }`,
  js: `
    document.querySelectorAll('.ui-combobox').forEach(function (root) {
      var cities = ['서울', '부산', '제주', '도쿄', '오사카', '런던', '파리', '뉴욕', '바르셀로나', '방콕', '싱가포르', '로마'];
      var input = root.querySelector('input');
      var list = root.querySelector('.cbx-list');
      var out = root.querySelector('.cbx-result');
      var matches = [];
      var active = -1;

      function render() {
        var q = input.value.trim();
        matches = cities.filter(function (c) { return c.indexOf(q) !== -1; });
        list.innerHTML = '';
        if (!matches.length) {
          var empty = document.createElement('li');
          empty.className = 'is-empty';
          empty.textContent = '일치하는 도시가 없어요';
          list.appendChild(empty);
        }
        matches.forEach(function (city, i) {
          var li = document.createElement('li');
          li.id = 'ui-cbx-opt-' + i;
          li.setAttribute('role', 'option');
          li.setAttribute('aria-selected', String(i === active));
          li.textContent = city;
          li.addEventListener('mousedown', function (e) { e.preventDefault(); choose(city); });
          list.appendChild(li);
        });
        input.setAttribute('aria-activedescendant', active >= 0 ? 'ui-cbx-opt-' + active : '');
      }
      function open() { list.hidden = false; input.setAttribute('aria-expanded', 'true'); render(); }
      function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
      function choose(city) { input.value = city; out.textContent = '선택한 여행지: ' + city; close(); }

      input.addEventListener('focus', open);
      input.addEventListener('input', function () { active = -1; open(); });
      input.addEventListener('blur', close);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) open(); active = Math.min(active + 1, matches.length - 1); render(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(active - 1, 0); render(); }
        else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); choose(matches[active]); }
        else if (e.key === 'Escape') { close(); }
      });
    });`
},
{
  id: 'toggle-switch', num: 7, group: 'input',
  ko: '토글 스위치', en: 'Toggle Switch',
  desc: '설정을 즉시 켜거나 끄기',
  prompt: '알림 설정 각 줄 오른쪽에 토글 스위치(Toggle Switch)를 넣어 줘. 누르면 즉시 켜짐/꺼짐이 바뀌고 동그란 손잡이가 미끄러지듯 움직이게.',
  html: `
    <div class="ui-panel ui-switch">
      <h4>알림 설정</h4>
      <p class="ui-sub">누르는 즉시 적용돼요</p>
      <div class="sw-row"><span>새 메시지</span><button type="button" class="sw" role="switch" aria-checked="true" aria-label="새 메시지 알림"></button></div>
      <div class="sw-row"><span>주간 리포트</span><button type="button" class="sw" role="switch" aria-checked="false" aria-label="주간 리포트 알림"></button></div>
      <div class="sw-row"><span>마케팅 소식</span><button type="button" class="sw" role="switch" aria-checked="false" aria-label="마케팅 소식 알림"></button></div>
    </div>`,
  css: `
    .ui-switch .sw-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 0; border-bottom: 1px solid var(--ui-border);
    }
    .ui-switch .sw-row:last-child { border-bottom: 0; }
    .ui-switch .sw {
      position: relative; flex: none; width: 48px; height: 28px; padding: 0;
      border: 0; border-radius: 999px; cursor: pointer;
      background: var(--ui-border); transition: background .2s;
    }
    .ui-switch .sw::after {
      content: ""; position: absolute; top: 3px; left: 3px;
      width: 22px; height: 22px; border-radius: 50%; background: #fff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, .25); transition: transform .2s;
    }
    .ui-switch .sw[aria-checked="true"] { background: var(--ui-primary); }
    .ui-switch .sw[aria-checked="true"]::after { transform: translateX(20px); }`,
  js: `
    document.querySelectorAll('.ui-switch .sw').forEach(function (sw) {
      sw.addEventListener('click', function () {
        var on = sw.getAttribute('aria-checked') === 'true';
        sw.setAttribute('aria-checked', String(!on));
      });
    });`
},
{
  id: 'slider', num: 8, group: 'input',
  ko: '슬라이더', en: 'Slider',
  desc: '막대를 밀어 범위 안에서 값 조절',
  prompt: '최대 가격은 슬라이더(Slider)로 10K~100K 사이에서 조절하게 해 줘. 손잡이를 움직이면 채워진 막대 색과 위쪽 금액이 실시간으로 바뀌게.',
  html: `
    <div class="ui-panel ui-slider">
      <div class="ui-row">
        <h4>가격을 설정하세요</h4>
        <strong class="sl-value">₩40K</strong>
      </div>
      <p class="ui-sub">최대 가격을 정해 주세요</p>
      <input type="range" min="10" max="100" step="5" value="40" aria-label="최대 가격(천 원)">
      <div class="sl-scale"><span>₩10K</span><span>₩100K</span></div>
      <p class="sl-result" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-slider .sl-value { color: var(--ui-primary); font-size: 18px; }
    .ui-slider input[type="range"] {
      width: 100%; height: 6px; margin: 10px 0; border-radius: 999px;
      appearance: none; -webkit-appearance: none; cursor: pointer;
      background: linear-gradient(to right, var(--ui-primary) var(--fill, 33%), var(--ui-border) var(--fill, 33%));
    }
    .ui-slider input[type="range"]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%;
      background: #fff; border: 0; box-shadow: 0 1px 6px rgba(0, 0, 0, .3);
    }
    .ui-slider input[type="range"]::-moz-range-thumb {
      width: 24px; height: 24px; border-radius: 50%; border: 0;
      background: #fff; box-shadow: 0 1px 6px rgba(0, 0, 0, .3);
    }
    .ui-slider .sl-scale { display: flex; justify-content: space-between; font-size: 12px; color: var(--ui-muted); }
    .ui-slider .sl-result {
      margin: 14px 0 0; padding: 10px; border-radius: 10px; text-align: center;
      background: var(--ui-surface-2); font-size: 13px;
    }`,
  js: `
    document.querySelectorAll('.ui-slider').forEach(function (root) {
      var range = root.querySelector('input[type="range"]');
      var value = root.querySelector('.sl-value');
      var out = root.querySelector('.sl-result');
      function update() {
        var v = Number(range.value);
        var pct = (v - range.min) / (range.max - range.min) * 100;
        range.style.setProperty('--fill', pct + '%');
        value.textContent = '₩' + v + 'K';
        out.textContent = '예산에 맞는 상품 ' + Math.round(v * 1.8) + '개';
      }
      range.addEventListener('input', update);
      update();
    });`
},
{
  id: 'stepper', num: 9, group: 'input',
  ko: '스테퍼', en: 'Stepper',
  desc: '버튼을 눌러 값을 한 단계씩 조절',
  prompt: '수량은 스테퍼(Stepper)로 만들어 줘. − 숫자 + 형태, 최소 1개 최대 10개, 최소일 때 − 버튼은 비활성. 총 금액도 같이 바뀌게.',
  html: `
    <div class="ui-panel ui-stepper" data-price="18000">
      <h4>상품 수량을 선택하세요</h4>
      <div class="st-product">
        <span class="st-thumb" aria-hidden="true">☕</span>
        <span><b>오브제 머그컵</b><small>18,000원</small></span>
      </div>
      <div class="ui-row st-line">
        <span>수량</span>
        <div class="st" role="group" aria-label="수량">
          <button type="button" class="st-btn" data-step="-1" aria-label="수량 빼기">−</button>
          <output class="st-val" aria-live="polite">1</output>
          <button type="button" class="st-btn" data-step="1" aria-label="수량 더하기">+</button>
        </div>
      </div>
      <div class="ui-row st-total-row"><span>총 상품금액</span><strong class="st-total">18,000원</strong></div>
    </div>`,
  css: `
    .ui-stepper .st-product { display: flex; align-items: center; gap: 12px; margin: 14px 0; }
    .ui-stepper .st-thumb {
      width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center;
      background: var(--ui-surface-2); font-size: 24px;
    }
    .ui-stepper .st-product b { display: block; }
    .ui-stepper .st-product small { color: var(--ui-muted); font-size: 12px; }
    .ui-stepper .st-line { padding: 10px 0; border-bottom: 1px solid var(--ui-border); }
    .ui-stepper .st {
      display: inline-flex; align-items: center; border-radius: 999px;
      background: var(--ui-surface-2); padding: 3px;
    }
    .ui-stepper .st-btn {
      width: 32px; height: 32px; border: 0; border-radius: 50%; cursor: pointer;
      background: var(--ui-surface); color: var(--ui-primary); font-size: 18px; line-height: 1;
    }
    .ui-stepper .st-btn:disabled { color: var(--ui-muted); opacity: .5; cursor: not-allowed; }
    .ui-stepper .st-val { min-width: 36px; text-align: center; font-weight: 700; }
    .ui-stepper .st-total-row { padding-top: 12px; }
    .ui-stepper .st-total { font-size: 18px; }`,
  js: `
    document.querySelectorAll('.ui-stepper').forEach(function (root) {
      var MIN = 1, MAX = 10;
      var price = Number(root.dataset.price);
      var count = 1;
      var val = root.querySelector('.st-val');
      var total = root.querySelector('.st-total');
      var minus = root.querySelector('[data-step="-1"]');
      var plus = root.querySelector('[data-step="1"]');
      function render() {
        val.textContent = count;
        total.textContent = (count * price).toLocaleString('ko-KR') + '원';
        minus.disabled = count <= MIN;
        plus.disabled = count >= MAX;
      }
      root.querySelectorAll('.st-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          count = Math.min(MAX, Math.max(MIN, count + Number(btn.dataset.step)));
          render();
        });
      });
      render();
    });`
},
{
  id: 'color-picker', num: 10, group: 'input',
  ko: '컬러 피커', en: 'Color Picker',
  desc: '원하는 색상 선택',
  prompt: '포인트 컬러는 동그란 색상 견본 5개짜리 컬러 피커(Color Picker)로. 선택한 색에 체크와 바깥 링을 보여 주고, 마지막에 직접 고르기(무지개 원)도 넣어 줘.',
  html: `
    <div class="ui-panel ui-color">
      <h4>프로필 꾸미기</h4>
      <p class="ui-sub">나만의 컬러를 골라 보세요</p>
      <div class="ui-row"><span>포인트 컬러</span><span class="cp-name">파란색</span></div>
      <div class="cp-swatches" role="radiogroup" aria-label="포인트 컬러">
        <button type="button" class="cp-swatch" role="radio" aria-checked="true" data-name="파란색" style="--c:#3182f6" aria-label="파란색"></button>
        <button type="button" class="cp-swatch" role="radio" aria-checked="false" data-name="보라색" style="--c:#7c4dff" aria-label="보라색"></button>
        <button type="button" class="cp-swatch" role="radio" aria-checked="false" data-name="분홍색" style="--c:#e84a7f" aria-label="분홍색"></button>
        <button type="button" class="cp-swatch" role="radio" aria-checked="false" data-name="노란색" style="--c:#f5a524" aria-label="노란색"></button>
        <button type="button" class="cp-swatch" role="radio" aria-checked="false" data-name="초록색" style="--c:#16a37a" aria-label="초록색"></button>
        <label class="cp-custom" title="직접 고르기"><input type="color" value="#ff7a00" aria-label="직접 색상 고르기"></label>
      </div>
      <div class="cp-preview">미리보기 버튼</div>
    </div>`,
  css: `
    .ui-color { --pick: #3182f6; }
    .ui-color .cp-name { color: var(--pick); font-weight: 700; }
    .ui-color .cp-swatches { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 12px; }
    .ui-color .cp-swatch, .ui-color .cp-custom {
      position: relative; width: 36px; height: 36px; border-radius: 50%; border: 0;
      cursor: pointer; transition: transform .15s;
    }
    .ui-color .cp-swatch { background: var(--c); }
    .ui-color .cp-swatch:hover, .ui-color .cp-custom:hover { transform: scale(1.08); }
    .ui-color .cp-swatch[aria-checked="true"] { box-shadow: 0 0 0 3px var(--ui-surface), 0 0 0 5px var(--c); }
    .ui-color .cp-swatch[aria-checked="true"]::after {
      content: ""; position: absolute; left: 13px; top: 9px; width: 7px; height: 13px;
      border: solid #fff; border-width: 0 3px 3px 0; transform: rotate(45deg);
    }
    .ui-color .cp-custom {
      display: block; overflow: hidden;
      background: conic-gradient(red, yellow, lime, cyan, blue, magenta, red);
    }
    .ui-color .cp-custom.is-on { box-shadow: 0 0 0 3px var(--ui-surface), 0 0 0 5px var(--pick); }
    .ui-color .cp-custom input { opacity: 0; width: 100%; height: 100%; cursor: pointer; }
    .ui-color .cp-preview {
      margin-top: 18px; padding: 12px; border-radius: 12px; text-align: center;
      background: var(--pick); color: #fff; font-weight: 700; transition: background .2s;
    }`,
  js: `
    document.querySelectorAll('.ui-color').forEach(function (root) {
      var swatches = root.querySelectorAll('.cp-swatch');
      var name = root.querySelector('.cp-name');
      var custom = root.querySelector('.cp-custom');
      function pick(color, label, activeSwatch) {
        root.style.setProperty('--pick', color);
        name.textContent = label;
        swatches.forEach(function (s) { s.setAttribute('aria-checked', String(s === activeSwatch)); });
        custom.classList.toggle('is-on', !activeSwatch);
      }
      swatches.forEach(function (s) {
        s.addEventListener('click', function () {
          pick(getComputedStyle(s).getPropertyValue('--c').trim(), s.dataset.name, s);
        });
      });
      custom.querySelector('input').addEventListener('input', function (e) {
        pick(e.target.value, e.target.value.toUpperCase(), null);
      });
    });`
},
{
  id: 'time-picker', num: 11, group: 'input',
  ko: '타임 피커', en: 'Time Picker',
  desc: '시와 분을 선택',
  prompt: '예약 시간은 휠 형태의 타임 피커(Time Picker)로. 오전/오후, 시, 분 3열을 위아래로 스크롤하면 가운데 칸에 스냅되고 선택값이 위에 표시되게.',
  html: `
    <div class="ui-panel ui-time">
      <h4>방문 예약</h4>
      <p class="ui-sub">방문할 시간을 선택해 주세요</p>
      <div class="ui-row"><span>예약 시간</span><strong class="tp-label" aria-live="polite"></strong></div>
      <div class="tp-wheel">
        <div class="tp-highlight" aria-hidden="true"></div>
        <div class="tp-col" data-type="ap" aria-label="오전/오후"></div>
        <div class="tp-col" data-type="h" aria-label="시"></div>
        <div class="tp-col" data-type="m" aria-label="분"></div>
      </div>
    </div>`,
  css: `
    .ui-time .tp-label { color: var(--ui-primary); }
    .ui-time .tp-wheel {
      position: relative; display: grid; grid-template-columns: repeat(3, 1fr);
      margin-top: 12px; border-radius: 12px; background: var(--ui-surface-2); overflow: hidden;
    }
    .ui-time .tp-highlight {
      position: absolute; left: 8px; right: 8px; top: 36px; height: 36px;
      border-radius: 8px; background: var(--ui-primary-weak); pointer-events: none;
    }
    .ui-time .tp-col {
      position: relative; height: 108px; padding: 36px 0; overflow-y: auto;
      scroll-snap-type: y mandatory; scrollbar-width: none; outline-offset: -2px;
      -webkit-mask-image: linear-gradient(transparent, #000 35%, #000 65%, transparent);
              mask-image: linear-gradient(transparent, #000 35%, #000 65%, transparent);
    }
    .ui-time .tp-col::-webkit-scrollbar { display: none; }
    .ui-time .tp-item {
      height: 36px; display: grid; place-items: center; scroll-snap-align: center;
      color: var(--ui-muted); font-size: 15px; cursor: pointer;
    }
    .ui-time .tp-item.is-on { color: var(--ui-primary); font-weight: 700; }`,
  js: `
    document.querySelectorAll('.ui-time').forEach(function (root) {
      var ITEM = 36;
      var data = {
        ap: ['오전', '오후'],
        h: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        m: ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55']
      };
      var state = { ap: 1, h: 2, m: 6 }; // 오후 3시 30분
      var label = root.querySelector('.tp-label');

      function render() {
        root.querySelectorAll('.tp-col').forEach(function (col) {
          col.querySelectorAll('.tp-item').forEach(function (item, i) {
            var on = i === state[col.dataset.type];
            item.classList.toggle('is-on', on);
            item.setAttribute('aria-selected', String(on));
          });
        });
        label.textContent = data.ap[state.ap] + ' ' + data.h[state.h] + '시 ' + data.m[state.m] + '분';
      }

      root.querySelectorAll('.tp-col').forEach(function (col) {
        var type = col.dataset.type;
        col.setAttribute('role', 'listbox');
        col.tabIndex = 0;
        data[type].forEach(function (v, i) {
          var item = document.createElement('div');
          item.className = 'tp-item';
          item.setAttribute('role', 'option');
          item.textContent = v;
          item.addEventListener('click', function () { col.scrollTo({ top: i * ITEM, behavior: 'smooth' }); });
          col.appendChild(item);
        });
        col.scrollTop = state[type] * ITEM;
        var timer;
        col.addEventListener('scroll', function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            state[type] = Math.max(0, Math.min(data[type].length - 1, Math.round(col.scrollTop / ITEM)));
            render();
          }, 80);
        });
        col.addEventListener('keydown', function (e) {
          var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          var next = Math.max(0, Math.min(data[type].length - 1, state[type] + d));
          col.scrollTo({ top: next * ITEM, behavior: 'smooth' });
        });
      });
      render();
    });`
},
{
  id: 'date-picker', num: 12, group: 'input',
  ko: '데이트 피커', en: 'Date Picker',
  desc: '달력에서 날짜나 기간 선택',
  prompt: '방문 날짜는 달력형 데이트 피커(Date Picker)로. 상단에 ‹ 2026년 12월 › 로 월 이동, 오늘은 테두리, 선택한 날은 파란 원, 지난 날짜는 비활성.',
  html: `
    <div class="ui-panel ui-date">
      <h4>방문 날짜를 선택해 주세요</h4>
      <div class="dp-head">
        <button type="button" class="dp-nav" data-dir="-1" aria-label="이전 달">‹</button>
        <strong class="dp-title" aria-live="polite"></strong>
        <button type="button" class="dp-nav" data-dir="1" aria-label="다음 달">›</button>
      </div>
      <div class="dp-grid"></div>
      <p class="dp-result" aria-live="polite">날짜를 눌러 보세요</p>
    </div>`,
  css: `
    .ui-date .dp-head { display: flex; align-items: center; justify-content: center; gap: 16px; margin: 12px 0 8px; }
    .ui-date .dp-nav {
      width: 32px; height: 32px; border: 0; border-radius: 50%; cursor: pointer;
      background: transparent; color: var(--ui-primary); font-size: 22px; line-height: 1;
    }
    .ui-date .dp-nav:hover { background: var(--ui-surface-2); }
    .ui-date .dp-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center; }
    .ui-date .dp-week { font-size: 12px; color: var(--ui-muted); padding: 4px 0; }
    .ui-date .dp-week:first-child { color: var(--ui-danger); }
    .ui-date .dp-day {
      aspect-ratio: 1; max-width: 38px; margin: 0 auto; width: 100%;
      border: 0; border-radius: 50%; cursor: pointer;
      background: transparent; color: var(--ui-text); font-size: 13px;
    }
    .ui-date .dp-day:hover:not(:disabled) { background: var(--ui-surface-2); }
    .ui-date .dp-day:disabled { color: var(--ui-muted); opacity: .4; cursor: default; }
    .ui-date .dp-day.is-today { box-shadow: inset 0 0 0 1.5px var(--ui-primary); }
    .ui-date .dp-day[aria-pressed="true"] { background: var(--ui-primary); color: #fff; font-weight: 700; }
    .ui-date .dp-result { margin: 10px 0 0; font-size: 13px; color: var(--ui-muted); text-align: center; }`,
  js: `
    document.querySelectorAll('.ui-date').forEach(function (root) {
      var WEEK = ['일', '월', '화', '수', '목', '금', '토'];
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      var view = new Date(today.getFullYear(), today.getMonth(), 1);
      var selected = null;
      var grid = root.querySelector('.dp-grid');
      var title = root.querySelector('.dp-title');
      var out = root.querySelector('.dp-result');

      function render() {
        var y = view.getFullYear(), m = view.getMonth();
        title.textContent = y + '년 ' + (m + 1) + '월';
        grid.innerHTML = '';
        WEEK.forEach(function (w) {
          var el = document.createElement('div');
          el.className = 'dp-week';
          el.textContent = w;
          grid.appendChild(el);
        });
        for (var b = 0; b < new Date(y, m, 1).getDay(); b++) grid.appendChild(document.createElement('div'));
        var last = new Date(y, m + 1, 0).getDate();
        for (var d = 1; d <= last; d++) {
          var date = new Date(y, m, d);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'dp-day';
          btn.textContent = d;
          btn.disabled = date < today;
          btn.classList.toggle('is-today', date.getTime() === today.getTime());
          btn.setAttribute('aria-pressed', String(!!selected && date.getTime() === selected.getTime()));
          btn.setAttribute('aria-label', y + '년 ' + (m + 1) + '월 ' + d + '일');
          btn.addEventListener('click', (function (dt) {
            return function () {
              selected = dt;
              out.textContent = '선택한 날짜: ' + dt.getFullYear() + '년 ' + (dt.getMonth() + 1) + '월 ' + dt.getDate() + '일 (' + WEEK[dt.getDay()] + ')';
              render();
            };
          })(date));
          grid.appendChild(btn);
        }
      }
      root.querySelectorAll('.dp-nav').forEach(function (nav) {
        nav.addEventListener('click', function () {
          view.setMonth(view.getMonth() + Number(nav.dataset.dir));
          render();
        });
      });
      render();
    });`
}
);
