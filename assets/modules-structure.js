/* 19~24: 탐색 · 구조 컴포넌트 */
window.UI_MODULES.push(
{
  id: 'tab', num: 19, group: 'structure',
  ko: '탭', en: 'Tab',
  desc: '같은 화면의 콘텐츠 영역 전환',
  prompt: '장소 목록 위에 "추천 / 내 주변" 탭(Tab)을 두고, 누르면 아래 목록이 바뀌게 해 줘. 선택된 탭은 밑줄로 표시하고 좌우 방향키로도 이동되게.',
  html: `
    <div class="ui-panel ui-tabs">
      <h4>장소를 둘러보세요</h4>
      <div class="tab-list" role="tablist" aria-label="장소 분류">
        <button type="button" role="tab" id="ui-tab-1" aria-controls="ui-tab-p1" aria-selected="true">추천</button>
        <button type="button" role="tab" id="ui-tab-2" aria-controls="ui-tab-p2" aria-selected="false" tabindex="-1">내 주변</button>
      </div>
      <div role="tabpanel" id="ui-tab-p1" class="tab-panel" aria-labelledby="ui-tab-1">
        <div class="tab-item"><span>☕</span><span><b>브루클린 카페</b><small>인기 장소</small></span></div>
        <div class="tab-item"><span>🏛️</span><span><b>어반 스튜디오</b><small>새로 오픈</small></span></div>
      </div>
      <div role="tabpanel" id="ui-tab-p2" class="tab-panel" aria-labelledby="ui-tab-2" hidden>
        <div class="tab-item"><span>🍜</span><span><b>골목 국숫집</b><small>걸어서 5분</small></span></div>
        <div class="tab-item"><span>🌳</span><span><b>동네 공원</b><small>걸어서 8분</small></span></div>
      </div>
    </div>`,
  css: `
    .ui-tabs .tab-list { display: flex; margin: 14px 0 6px; border-bottom: 1px solid var(--ui-border); }
    .ui-tabs [role="tab"] {
      flex: 1; padding: 10px 0; border: 0; background: none; cursor: pointer;
      color: var(--ui-muted); font-size: 14px; font-weight: 600;
      box-shadow: inset 0 -2px 0 transparent; transition: .2s;
    }
    .ui-tabs [role="tab"][aria-selected="true"] { color: var(--ui-text); box-shadow: inset 0 -2px 0 var(--ui-text); }
    .ui-tabs .tab-panel { animation: tab-in .2s ease-out; }
    .ui-tabs .tab-item { display: flex; align-items: center; gap: 12px; padding: 10px 0; }
    .ui-tabs .tab-item > span:first-child {
      width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center;
      background: var(--ui-surface-2); font-size: 22px;
    }
    .ui-tabs .tab-item b { display: block; }
    .ui-tabs .tab-item small { color: var(--ui-muted); font-size: 12px; }
    @keyframes tab-in { from { opacity: 0; transform: translateY(4px); } }`,
  js: `
    document.querySelectorAll('.ui-tabs').forEach(function (root) {
      var tabs = Array.from(root.querySelectorAll('[role="tab"]'));
      function select(tab) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on));
          t.tabIndex = on ? 0 : -1;
          root.querySelector('#' + t.getAttribute('aria-controls')).hidden = !on;
        });
        tab.focus();
      }
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () { select(tab); });
        tab.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]);
          if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]);
        });
      });
    });`
},
{
  id: 'segmented-control', num: 20, group: 'structure',
  ko: '세그먼트 컨트롤', en: 'Segmented Control',
  desc: '관련된 보기 옵션 중 하나를 선택',
  prompt: '기간 필터는 세그먼트 컨트롤(Segmented Control)로 "일간 / 주간 / 월간". 회색 트랙 안에서 흰 배경 손잡이가 미끄러지듯 이동하고 아래 금액이 바뀌게.',
  html: `
    <div class="ui-panel ui-segment">
      <h4>소비 내역</h4>
      <p class="ui-sub">기간별 소비를 확인해 보세요</p>
      <div class="seg" role="radiogroup" aria-label="기간">
        <span class="seg-thumb" aria-hidden="true"></span>
        <button type="button" role="radio" aria-checked="true" data-amount="54,000원">일간</button>
        <button type="button" role="radio" aria-checked="false" data-amount="780,000원">주간</button>
        <button type="button" role="radio" aria-checked="false" data-amount="2,340,000원">월간</button>
      </div>
      <p class="seg-cap">선택한 기간의 소비</p>
      <strong class="seg-amount" aria-live="polite">54,000원</strong>
    </div>`,
  css: `
    .ui-segment .seg {
      position: relative; display: grid; grid-template-columns: repeat(3, 1fr);
      padding: 4px; border-radius: 12px; background: var(--ui-surface-2); --i: 0;
    }
    .ui-segment .seg-thumb {
      position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 3);
      border-radius: 9px; background: var(--ui-surface); box-shadow: 0 1px 4px rgba(0, 0, 0, .12);
      transform: translateX(calc(100% * var(--i))); transition: transform .25s cubic-bezier(.2, .8, .2, 1);
    }
    .ui-segment .seg button {
      position: relative; z-index: 1; padding: 9px 0; border: 0; background: none; cursor: pointer;
      color: var(--ui-muted); font-size: 14px; font-weight: 600;
    }
    .ui-segment .seg button[aria-checked="true"] { color: var(--ui-primary); }
    .ui-segment .seg-cap { margin: 18px 0 2px; font-size: 13px; color: var(--ui-muted); }
    .ui-segment .seg-amount { font-size: 26px; }`,
  js: `
    document.querySelectorAll('.ui-segment').forEach(function (root) {
      var seg = root.querySelector('.seg');
      var buttons = seg.querySelectorAll('button');
      var amount = root.querySelector('.seg-amount');
      buttons.forEach(function (btn, i) {
        btn.addEventListener('click', function () {
          buttons.forEach(function (b) { b.setAttribute('aria-checked', String(b === btn)); });
          seg.style.setProperty('--i', i);
          amount.textContent = btn.dataset.amount;
        });
      });
    });`
},
{
  id: 'accordion', num: 21, group: 'structure',
  ko: '아코디언', en: 'Accordion',
  desc: '필요한 내용만 펼쳐서 확인',
  prompt: 'FAQ는 아코디언(Accordion)으로. 질문을 누르면 답변이 펼쳐지고 오른쪽 화살표가 회전, 한 번에 하나만 열리게 해 줘.',
  html: `
    <div class="ui-panel ui-accordion">
      <h4>자주 묻는 질문</h4>
      <p class="ui-sub">궁금한 질문을 눌러 보세요</p>
      <div class="acc-group">
        <details class="acc" open>
          <summary>배송은 얼마나 걸리나요?</summary>
          <div class="acc-body">결제 후 보통 2~3일 안에 도착해요. 일부 지역은 하루 이틀 더 걸릴 수 있어요.</div>
        </details>
        <details class="acc">
          <summary>주문을 취소할 수 있나요?</summary>
          <div class="acc-body">상품이 출발하기 전이라면 주문 내역에서 바로 취소할 수 있어요.</div>
        </details>
        <details class="acc">
          <summary>교환은 어떻게 하나요?</summary>
          <div class="acc-body">받은 날부터 7일 안에 마이페이지에서 교환을 신청해 주세요.</div>
        </details>
      </div>
    </div>`,
  css: `
    .ui-accordion .acc-group { border: 1px solid var(--ui-border); border-radius: 12px; overflow: hidden; }
    .ui-accordion .acc + .acc { border-top: 1px solid var(--ui-border); }
    .ui-accordion summary {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px; cursor: pointer; list-style: none; font-weight: 600;
    }
    .ui-accordion summary::-webkit-details-marker { display: none; }
    .ui-accordion summary::after {
      content: ""; width: 7px; height: 7px; margin-left: 12px;
      border: solid var(--ui-muted); border-width: 0 2px 2px 0;
      transform: rotate(45deg); transition: transform .2s;
    }
    .ui-accordion .acc[open] summary::after { transform: rotate(-135deg); }
    .ui-accordion .acc[open] summary { background: var(--ui-surface-2); }
    .ui-accordion .acc-body {
      padding: 4px 14px 14px; font-size: 13px; color: var(--ui-muted);
      background: var(--ui-surface-2); animation: acc-in .2s ease-out;
    }
    @keyframes acc-in { from { opacity: 0; transform: translateY(-4px); } }`,
  js: `
    document.querySelectorAll('.ui-accordion').forEach(function (root) {
      var items = root.querySelectorAll('.acc');
      items.forEach(function (d) {
        d.addEventListener('toggle', function () {
          if (!d.open) return;
          items.forEach(function (other) { if (other !== d) other.open = false; });
        });
      });
    });`
},
{
  id: 'divider', num: 22, group: 'structure',
  ko: '디바이더', en: 'Divider',
  desc: '콘텐츠 영역 사이를 구분',
  prompt: '홈 화면 섹션 사이는 두꺼운 회색 띠 디바이더(Divider)로, 거래 목록 항목 사이는 1px 얇은 선 디바이더로 나눠 줘.',
  html: `
    <div class="ui-panel ui-divider">
      <div class="ui-row">
        <h4>홈</h4>
        <button type="button" class="ui-btn dv-toggle" aria-pressed="false">구분선 강조</button>
      </div>
      <p class="ui-sub">오늘의 내 활동을 살펴보세요</p>
      <div class="dv-card"><small>나의 자산</small><strong>2,480,000원</strong></div>
      <hr class="dv-section">
      <div class="ui-row dv-head"><b>최근 거래</b><span>전체 보기</span></div>
      <div class="dv-item"><span>커피 결제</span><span>−5,800원</span></div>
      <hr class="dv-line">
      <div class="dv-item"><span>급여 입금</span><span class="plus">+3,000,000원</span></div>
      <hr class="dv-line">
      <div class="dv-item"><span>교통비</span><span>−1,450원</span></div>
    </div>`,
  css: `
    .ui-divider .dv-card { padding: 14px; border-radius: 12px; background: var(--ui-primary-weak); }
    .ui-divider .dv-card small { display: block; color: var(--ui-muted); }
    .ui-divider .dv-card strong { font-size: 20px; }
    .ui-divider .dv-section { height: 8px; margin: 18px -20px; border: 0; background: var(--ui-surface-2); transition: background .2s; }
    .ui-divider .dv-line { height: 1px; margin: 0; border: 0; background: var(--ui-border); transition: background .2s; }
    .ui-divider .dv-head { margin-bottom: 4px; }
    .ui-divider .dv-head span { color: var(--ui-primary); font-size: 13px; }
    .ui-divider .dv-item { display: flex; justify-content: space-between; padding: 10px 0; font-size: 13px; }
    .ui-divider .plus { color: var(--ui-primary); font-weight: 700; }
    .ui-divider.is-highlight .dv-section, .ui-divider.is-highlight .dv-line { background: var(--ui-danger); }`,
  js: `
    document.querySelectorAll('.ui-divider').forEach(function (root) {
      var btn = root.querySelector('.dv-toggle');
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        root.classList.toggle('is-highlight', on);
      });
    });`
},
{
  id: 'badge', num: 23, group: 'structure',
  ko: '뱃지', en: 'Badge',
  desc: '항목의 상태나 새 소식 표시',
  prompt: '알림 아이콘 오른쪽 위에 빨간 숫자 뱃지(Badge), 각 알림 항목에는 NEW·숫자·상태 뱃지를 달아 줘. 항목을 누르면 읽음 처리되어 뱃지가 사라지게.',
  html: `
    <div class="ui-panel ui-badge">
      <div class="ui-row">
        <h4>알림</h4>
        <span class="bd-bell" aria-hidden="true">🔔<span class="bd-count"></span></span>
      </div>
      <p class="ui-sub">항목을 누르면 읽음 처리돼요 · 종을 두 번 누르면 초기화</p>
      <button type="button" class="bd-item" data-count="1">
        <span><b>새로운 소식</b><small>업데이트를 확인해 보세요</small></span>
        <span class="bd-tag">NEW</span>
      </button>
      <button type="button" class="bd-item" data-count="2">
        <span><b>댓글</b><small>새로운 댓글이 달렸어요</small></span>
        <span class="bd-num">2</span>
      </button>
      <button type="button" class="bd-item" data-count="0">
        <span><b>주문 내역</b><small>배송이 끝났어요</small></span>
        <span class="bd-status">배송 완료</span>
      </button>
      <p class="bd-total sr-only" aria-live="polite"></p>
    </div>`,
  css: `
    .ui-badge .bd-bell { position: relative; font-size: 22px; }
    .ui-badge .bd-count {
      position: absolute; top: -6px; right: -10px; min-width: 18px; height: 18px; padding: 0 5px;
      display: grid; place-items: center; border-radius: 999px;
      background: var(--ui-danger); color: #fff; font-size: 11px; font-weight: 800;
      box-shadow: 0 0 0 2px var(--ui-surface);
    }
    .ui-badge .bd-count:empty { display: none; }
    .ui-badge .bd-item {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      width: 100%; margin-top: 8px; padding: 12px 14px; border: 0; border-radius: 12px;
      background: var(--ui-surface-2); color: var(--ui-text); text-align: left; cursor: pointer;
    }
    .ui-badge .bd-item b { display: block; font-size: 13px; }
    .ui-badge .bd-item small { font-size: 12px; color: var(--ui-muted); }
    .ui-badge .bd-tag, .ui-badge .bd-num, .ui-badge .bd-status {
      flex: none; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 800;
    }
    .ui-badge .bd-tag { background: var(--ui-primary); color: #fff; }
    .ui-badge .bd-num { background: var(--ui-danger); color: #fff; }
    .ui-badge .bd-status { background: var(--ui-border); color: var(--ui-muted); }
    .ui-badge .is-read .bd-tag, .ui-badge .is-read .bd-num { display: none; }`,
  js: `
    document.querySelectorAll('.ui-badge').forEach(function (root) {
      var count = root.querySelector('.bd-count');
      var total = root.querySelector('.bd-total');
      function render() {
        var n = 0;
        root.querySelectorAll('.bd-item:not(.is-read)').forEach(function (it) { n += Number(it.dataset.count); });
        count.textContent = n > 0 ? (n > 99 ? '99+' : n) : '';
        total.textContent = '읽지 않은 알림 ' + n + '개';
      }
      root.querySelectorAll('.bd-item').forEach(function (it) {
        it.addEventListener('click', function () { it.classList.add('is-read'); render(); });
      });
      root.querySelector('.bd-bell').addEventListener('dblclick', function () {
        root.querySelectorAll('.bd-item').forEach(function (it) { it.classList.remove('is-read'); });
        render();
      });
      render();
    });`
},
{
  id: 'indicator', num: 24, group: 'structure',
  ko: '인디케이터', en: 'Indicator',
  desc: '여러 화면 중 현재 위치를 표시',
  prompt: '추천 카드 캐러셀 아래에 페이지 인디케이터(Indicator) 점을 넣어 줘. 현재 카드의 점은 길쭉한 파란색, 점을 누르면 해당 카드로 이동하게.',
  html: `
    <div class="ui-panel ui-indicator">
      <h4>추천 콘텐츠</h4>
      <p class="ui-sub">옆으로 넘기거나 점을 눌러 보세요</p>
      <div class="ind-track" tabindex="0" aria-label="추천 카드 목록">
        <div class="ind-slide" style="--g1:#2f6b4f;--g2:#7fb28f"><span>🪴</span><b>새로운 발견</b><small>일상에 초록을 더하는 방법</small></div>
        <div class="ind-slide" style="--g1:#3b4fa8;--g2:#8aa0f0"><span>🚶</span><b>주말 산책 코스</b><small>도심 속 걷기 좋은 길 5곳</small></div>
        <div class="ind-slide" style="--g1:#8a4b2a;--g2:#d79a6b"><span>☕</span><b>홈카페 시작하기</b><small>집에서 즐기는 라떼 한 잔</small></div>
        <div class="ind-slide" style="--g1:#6a2d7a;--g2:#c07ad0"><span>🎧</span><b>오늘의 플레이리스트</b><small>집중할 때 듣기 좋은 곡</small></div>
      </div>
      <div class="ind-dots" role="tablist" aria-label="슬라이드 위치"></div>
    </div>`,
  css: `
    .ui-indicator .ind-track {
      display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth;
      border-radius: 14px; scrollbar-width: none;
    }
    .ui-indicator .ind-track::-webkit-scrollbar { display: none; }
    .ui-indicator .ind-slide {
      flex: 0 0 100%; height: 150px; padding: 18px; scroll-snap-align: start;
      display: flex; flex-direction: column; justify-content: flex-end; color: #fff;
      background: linear-gradient(135deg, var(--g1), var(--g2));
    }
    .ui-indicator .ind-slide span { font-size: 30px; margin-bottom: auto; }
    .ui-indicator .ind-slide b { font-size: 17px; }
    .ui-indicator .ind-slide small { opacity: .85; font-size: 12px; }
    .ui-indicator .ind-dots { display: flex; justify-content: center; gap: 6px; margin-top: 12px; }
    .ui-indicator .ind-dot {
      width: 8px; height: 8px; padding: 0; border: 0; border-radius: 999px; cursor: pointer;
      background: var(--ui-border); transition: width .25s, background .25s;
    }
    .ui-indicator .ind-dot[aria-selected="true"] { width: 22px; background: var(--ui-primary); }`,
  js: `
    document.querySelectorAll('.ui-indicator').forEach(function (root) {
      var track = root.querySelector('.ind-track');
      var slides = track.querySelectorAll('.ind-slide');
      var dotsBox = root.querySelector('.ind-dots');
      var dots = [];
      slides.forEach(function (slide, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'ind-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', (i + 1) + '번째 카드');
        dot.addEventListener('click', function () { track.scrollTo({ left: i * track.clientWidth }); });
        dotsBox.appendChild(dot);
        dots.push(dot);
      });
      function update() {
        var current = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach(function (d, i) { d.setAttribute('aria-selected', String(i === current)); });
      }
      track.addEventListener('scroll', update, { passive: true });
      update();
    });`
}
);
