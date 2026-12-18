/* 13~18: 상태 · 피드백 컴포넌트 */
window.UI_MODULES.push(
{
  id: 'skeleton', num: 13, group: 'feedback',
  ko: '스켈레톤', en: 'Skeleton',
  desc: '콘텐츠가 들어갈 자리를 미리 표시',
  prompt: '목록을 불러오는 동안 스켈레톤(Skeleton) UI를 보여 줘. 썸네일 사각형과 텍스트 줄 모양의 회색 블록에 반짝이는(shimmer) 애니메이션.',
  html: `
    <div class="ui-panel ui-skeleton">
      <div class="ui-row">
        <h4>추천 콘텐츠</h4>
        <button type="button" class="ui-btn sk-reload">다시 불러오기</button>
      </div>
      <p class="ui-sub">잠시만 기다려 주세요</p>
      <ul class="sk-list" aria-live="polite"></ul>
    </div>`,
  css: `
    .ui-skeleton .sk-list { list-style: none; margin: 0; padding: 0; min-height: 136px; }
    .ui-skeleton .sk-row { display: flex; align-items: center; gap: 12px; padding: 8px 0; }
    .ui-skeleton .sk-thumb {
      flex: none; width: 52px; height: 52px; border-radius: 12px;
      display: grid; place-items: center; font-size: 24px; background: var(--ui-surface-2);
    }
    .ui-skeleton .sk-lines { flex: 1; }
    .ui-skeleton .sk-line { height: 10px; border-radius: 6px; margin: 7px 0; }
    .ui-skeleton .sk-shimmer {
      background: linear-gradient(90deg, var(--ui-surface-2) 25%, var(--ui-border) 50%, var(--ui-surface-2) 75%);
      background-size: 200% 100%; animation: sk-shine 1.2s linear infinite;
    }
    .ui-skeleton .sk-row b { display: block; }
    .ui-skeleton .sk-row small { color: var(--ui-muted); font-size: 12px; }
    @keyframes sk-shine { to { background-position: -200% 0; } }
    @media (prefers-reduced-motion: reduce) { .ui-skeleton .sk-shimmer { animation: none; } }`,
  js: `
    document.querySelectorAll('.ui-skeleton').forEach(function (root) {
      var list = root.querySelector('.sk-list');
      var items = [
        { icon: '🌿', title: '반려식물 처음 키우기', sub: '초보자를 위한 가이드' },
        { icon: '☕', title: '홈카페 레시피 5가지', sub: '주말에 따라 해 보세요' }
      ];
      function skeletonRow() {
        return '<li class="sk-row" aria-hidden="true"><span class="sk-thumb sk-shimmer"></span>' +
          '<span class="sk-lines"><span class="sk-line sk-shimmer" style="display:block;width:70%"></span>' +
          '<span class="sk-line sk-shimmer" style="display:block;width:90%"></span>' +
          '<span class="sk-line sk-shimmer" style="display:block;width:45%"></span></span></li>';
      }
      function load() {
        list.setAttribute('aria-busy', 'true');
        list.innerHTML = skeletonRow() + skeletonRow();
        setTimeout(function () {
          list.innerHTML = items.map(function (it) {
            return '<li class="sk-row"><span class="sk-thumb">' + it.icon + '</span>' +
              '<span class="sk-lines"><b>' + it.title + '</b><small>' + it.sub + '</small></span></li>';
          }).join('');
          list.setAttribute('aria-busy', 'false');
        }, 1600);
      }
      root.querySelector('.sk-reload').addEventListener('click', load);
      load();
    });`
},
{
  id: 'progress-bar', num: 14, group: 'feedback',
  ko: '프로그레스 바', en: 'Progress Bar',
  desc: '작업이 얼마나 진행됐는지 표시',
  prompt: '저축 목표 달성률을 프로그레스 바(Progress Bar)로 보여 줘. 금액과 퍼센트를 위에, 남은 금액을 아래에 표시하고, 값이 바뀌면 막대가 부드럽게 늘어나게.',
  html: `
    <div class="ui-panel ui-progress" data-goal="100">
      <h4>목표를 향해 가고 있어요</h4>
      <p class="ui-sub">이번 달 저축 목표 100만원</p>
      <div class="ui-row pg-top"><strong class="pg-amount"></strong><span class="pg-pct"></span></div>
      <div class="pg-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="저축 진행률">
        <div class="pg-fill"></div>
      </div>
      <p class="pg-left" aria-live="polite"></p>
      <div class="pg-actions">
        <button type="button" class="ui-btn is-primary" data-add="10">+10만원 저축</button>
        <button type="button" class="ui-btn" data-reset>처음부터</button>
      </div>
    </div>`,
  css: `
    .ui-progress .pg-amount { font-size: 22px; }
    .ui-progress .pg-pct { color: var(--ui-primary); font-weight: 700; }
    .ui-progress .pg-track {
      height: 10px; margin-top: 10px; border-radius: 999px;
      background: var(--ui-surface-2); overflow: hidden;
    }
    .ui-progress .pg-fill {
      height: 100%; width: 0; border-radius: inherit; background: var(--ui-primary);
      transition: width .45s cubic-bezier(.2, .8, .2, 1);
    }
    .ui-progress .pg-left { margin: 10px 0 14px; font-size: 13px; color: var(--ui-muted); }
    .ui-progress .pg-actions { display: flex; gap: 8px; }`,
  js: `
    document.querySelectorAll('.ui-progress').forEach(function (root) {
      var goal = Number(root.dataset.goal);
      var saved = 30;
      var track = root.querySelector('.pg-track');
      function render() {
        var pct = Math.round(saved / goal * 100);
        root.querySelector('.pg-fill').style.width = pct + '%';
        root.querySelector('.pg-amount').textContent = saved + '만원';
        root.querySelector('.pg-pct').textContent = pct + '%';
        track.setAttribute('aria-valuenow', pct);
        root.querySelector('.pg-left').textContent = saved >= goal
          ? '목표 달성! 🎉'
          : goal + '만원까지 ' + (goal - saved) + '만원 남았어요';
      }
      root.querySelector('[data-add]').addEventListener('click', function (e) {
        saved = Math.min(goal, saved + Number(e.currentTarget.dataset.add));
        render();
      });
      root.querySelector('[data-reset]').addEventListener('click', function () { saved = 0; render(); });
      render();
    });`
},
{
  id: 'spinner', num: 15, group: 'feedback',
  ko: '스피너', en: 'Spinner',
  desc: '작업이 진행 중임을 표시',
  prompt: '거래 내역을 불러오는 동안 가운데에 원형 스피너(Spinner)와 "불러오고 있어요" 문구를 보여 주고, 다 불러오면 목록으로 바꿔 줘.',
  html: `
    <div class="ui-panel ui-spinner">
      <div class="ui-row">
        <h4>계좌 내역</h4>
        <button type="button" class="ui-btn spn-btn">새로고침</button>
      </div>
      <p class="ui-sub">최근 거래를 확인해 보세요</p>
      <div class="spn-area" aria-live="polite"></div>
    </div>`,
  css: `
    .ui-spinner .spn-area {
      min-height: 140px; display: grid; place-items: center; align-content: center; gap: 10px;
      border-radius: 12px; background: var(--ui-surface-2); font-size: 13px; color: var(--ui-muted);
    }
    .ui-spinner .spn {
      width: 30px; height: 30px; border-radius: 50%;
      border: 3px solid var(--ui-primary-weak); border-top-color: var(--ui-primary);
      animation: spn-rot .8s linear infinite;
    }
    .ui-spinner .spn-list { width: 100%; margin: 0; padding: 4px 14px; list-style: none; color: var(--ui-text); }
    .ui-spinner .spn-list li { display: flex; justify-content: space-between; padding: 9px 0; }
    .ui-spinner .spn-list .plus { color: var(--ui-primary); font-weight: 700; }
    @keyframes spn-rot { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .ui-spinner .spn { animation-duration: 2.4s; } }`,
  js: `
    document.querySelectorAll('.ui-spinner').forEach(function (root) {
      var area = root.querySelector('.spn-area');
      function load() {
        area.setAttribute('aria-busy', 'true');
        area.innerHTML = '<span class="spn" role="img" aria-label="로딩 중"></span><span>거래 내역을 불러오고 있어요</span>';
        setTimeout(function () {
          area.innerHTML = '<ul class="spn-list">' +
            '<li><span>커피 결제</span><span>−5,800원</span></li>' +
            '<li><span>급여 입금</span><span class="plus">+3,000,000원</span></li>' +
            '<li><span>편의점</span><span>−12,400원</span></li></ul>';
          area.setAttribute('aria-busy', 'false');
        }, 1600);
      }
      root.querySelector('.spn-btn').addEventListener('click', load);
      load();
    });`
},
{
  id: 'toast', num: 16, group: 'feedback',
  ko: '토스트', en: 'Toast',
  desc: '짧은 안내가 나타났다가 사라짐',
  prompt: '하트를 누르면 화면 아래에 "컬렉션에 저장했어요" 토스트(Toast) 메시지를 2초 동안 띄웠다가 자연스럽게 사라지게 해 줘. 버튼은 없이 안내만.',
  html: `
    <div class="ui-panel ui-toast">
      <h4>컬렉션</h4>
      <p class="ui-sub">마음에 드는 콘텐츠를 저장해요</p>
      <div class="ts-item">
        <span class="ts-icon" aria-hidden="true">✨</span>
        <span class="ts-text"><b>나를 위한 아이디어</b><small>마음에 드는 항목을 저장해 보세요</small></span>
        <button type="button" class="ts-heart" aria-pressed="false" aria-label="나를 위한 아이디어 저장">♡</button>
      </div>
      <div class="ts-item">
        <span class="ts-icon" aria-hidden="true">📖</span>
        <span class="ts-text"><b>주말에 읽을 글</b><small>나중에 읽으려고 저장한 콘텐츠</small></span>
        <button type="button" class="ts-heart" aria-pressed="false" aria-label="주말에 읽을 글 저장">♡</button>
      </div>
      <div class="ts-stack" role="status" aria-live="polite"></div>
    </div>`,
  css: `
    .ui-toast { overflow: hidden; padding-bottom: 72px; }
    .ui-toast .ts-item {
      display: flex; align-items: center; gap: 12px; margin-top: 8px;
      padding: 10px 12px; border-radius: 12px; background: var(--ui-surface-2);
    }
    .ui-toast .ts-icon { font-size: 20px; }
    .ui-toast .ts-text { flex: 1; }
    .ui-toast .ts-text b { display: block; font-size: 13px; }
    .ui-toast .ts-text small { font-size: 12px; color: var(--ui-muted); }
    .ui-toast .ts-heart {
      border: 0; background: none; cursor: pointer; font-size: 20px; color: var(--ui-muted);
      transition: transform .15s;
    }
    .ui-toast .ts-heart[aria-pressed="true"] { color: var(--ui-danger); }
    .ui-toast .ts-heart:active { transform: scale(1.3); }
    .ui-toast .ts-stack {
      position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none;
    }
    .ui-toast .ts {
      padding: 10px 16px; border-radius: 999px; white-space: nowrap; font-size: 13px;
      background: var(--ui-text); color: var(--ui-surface);
      animation: ts-in .25s ease-out; transition: opacity .25s, transform .25s;
    }
    .ui-toast .ts.is-out { opacity: 0; transform: translateY(8px); }
    @keyframes ts-in { from { opacity: 0; transform: translateY(8px); } }`,
  js: `
    document.querySelectorAll('.ui-toast').forEach(function (root) {
      var stack = root.querySelector('.ts-stack');
      function showToast(message) {
        var t = document.createElement('div');
        t.className = 'ts';
        t.textContent = message;
        stack.appendChild(t);
        setTimeout(function () {
          t.classList.add('is-out');
          setTimeout(function () { t.remove(); }, 250);
        }, 2000);
      }
      root.querySelectorAll('.ts-heart').forEach(function (heart) {
        heart.addEventListener('click', function () {
          var on = heart.getAttribute('aria-pressed') !== 'true';
          heart.setAttribute('aria-pressed', String(on));
          heart.textContent = on ? '♥' : '♡';
          showToast(on ? '컬렉션에 저장했어요' : '저장을 취소했어요');
        });
      });
    });`
},
{
  id: 'snackbar', num: 17, group: 'feedback',
  ko: '스낵바', en: 'Snackbar',
  desc: '안내와 함께 바로 실행할 동작 제공',
  prompt: '항목을 삭제하면 하단에 스낵바(Snackbar)를 띄워 줘. "삭제했어요" 문구 오른쪽에 "실행 취소" 버튼이 있고, 4초 뒤 자동으로 사라지게.',
  html: `
    <div class="ui-panel ui-snackbar">
      <div class="ui-row">
        <h4>저장한 콘텐츠</h4>
        <button type="button" class="ui-btn snb-reset">초기화</button>
      </div>
      <p class="ui-sub">휴지통 버튼을 눌러 보세요</p>
      <ul class="snb-list"></ul>
      <div class="snb" role="status" aria-live="polite" hidden>
        <span class="snb-msg"></span>
        <button type="button" class="snb-action">실행 취소</button>
      </div>
    </div>`,
  css: `
    .ui-snackbar { overflow: hidden; padding-bottom: 80px; }
    .ui-snackbar .snb-list { list-style: none; margin: 0; padding: 0; min-height: 132px; }
    .ui-snackbar .snb-list li {
      display: flex; align-items: center; gap: 10px; margin-top: 8px;
      padding: 10px 12px; border-radius: 12px; background: var(--ui-surface-2);
    }
    .ui-snackbar .snb-list li > span:nth-child(2) { flex: 1; }
    .ui-snackbar .snb-list b { display: block; font-size: 13px; }
    .ui-snackbar .snb-list small { font-size: 12px; color: var(--ui-muted); }
    .ui-snackbar .snb-del { border: 0; background: none; cursor: pointer; font-size: 16px; }
    .ui-snackbar .snb-empty { justify-content: center; color: var(--ui-muted); }
    .ui-snackbar .snb {
      position: absolute; left: 16px; right: 16px; bottom: 16px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border-radius: 12px; font-size: 13px;
      background: var(--ui-text); color: var(--ui-surface);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .2); animation: snb-in .25s ease-out;
    }
    .ui-snackbar .snb-action {
      border: 0; background: none; cursor: pointer; padding: 4px;
      color: var(--ui-snack-accent); font-weight: 700; font-size: 13px;
    }
    @keyframes snb-in { from { opacity: 0; transform: translateY(12px); } }`,
  js: `
    document.querySelectorAll('.ui-snackbar').forEach(function (root) {
      var DATA = [
        { icon: '💡', title: '오늘의 영감', sub: '방금 저장한 콘텐츠' },
        { icon: '📖', title: '주말에 읽을 글', sub: '나중에 읽으려고 저장' },
        { icon: '🎧', title: '출근길 플레이리스트', sub: '어제 저장' }
      ];
      var items = DATA.slice();
      var list = root.querySelector('.snb-list');
      var bar = root.querySelector('.snb');
      var lastRemoved = null, timer;

      function render() {
        list.innerHTML = items.length ? '' : '<li class="snb-empty">저장한 항목이 없어요</li>';
        items.forEach(function (it, i) {
          var li = document.createElement('li');
          li.innerHTML = '<span>' + it.icon + '</span><span><b>' + it.title + '</b><small>' + it.sub + '</small></span>';
          var del = document.createElement('button');
          del.type = 'button';
          del.className = 'snb-del';
          del.textContent = '🗑️';
          del.setAttribute('aria-label', it.title + ' 삭제');
          del.addEventListener('click', function () { remove(i); });
          li.appendChild(del);
          list.appendChild(li);
        });
      }
      function remove(i) {
        lastRemoved = { item: items[i], index: i };
        items.splice(i, 1);
        render();
        root.querySelector('.snb-msg').textContent = '"' + lastRemoved.item.title + '"을(를) 삭제했어요';
        bar.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(function () { bar.hidden = true; }, 4000);
      }
      root.querySelector('.snb-action').addEventListener('click', function () {
        if (lastRemoved) items.splice(lastRemoved.index, 0, lastRemoved.item);
        lastRemoved = null;
        bar.hidden = true;
        render();
      });
      root.querySelector('.snb-reset').addEventListener('click', function () {
        items = DATA.slice();
        bar.hidden = true;
        render();
      });
      render();
    });`
},
{
  id: 'tooltip', num: 18, group: 'feedback',
  ko: '툴팁', en: 'Tooltip',
  desc: '요소 옆에 짧은 도움말 표시',
  prompt: '설정 항목 이름 옆에 작은 ? 아이콘을 두고, 마우스를 올리거나 탭하면 위쪽에 말풍선 툴팁(Tooltip)으로 짧은 설명이 나오게 해 줘.',
  html: `
    <div class="ui-panel ui-tooltip">
      <h4>계정 설정</h4>
      <p class="ui-sub">? 아이콘에 마우스를 올리거나 탭해 보세요</p>
      <div class="tt-row">
        <span class="tt-label">프로필 공개
          <span class="tt">
            <button type="button" class="tt-trigger" aria-describedby="ui-tt-1" aria-label="프로필 공개 도움말">?</button>
            <span role="tooltip" id="ui-tt-1" class="tt-bubble">다른 사람에게 내 프로필과 활동을 보여줘요</span>
          </span>
        </span>
        <small>공개 중</small>
      </div>
      <div class="tt-row">
        <span class="tt-label">검색 노출
          <span class="tt">
            <button type="button" class="tt-trigger" aria-describedby="ui-tt-2" aria-label="검색 노출 도움말">?</button>
            <span role="tooltip" id="ui-tt-2" class="tt-bubble">검색 결과에 내 이름이 나타나요</span>
          </span>
        </span>
        <small>꺼짐</small>
      </div>
    </div>`,
  css: `
    .ui-tooltip .tt-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 0; border-bottom: 1px solid var(--ui-border);
    }
    .ui-tooltip .tt-row:first-of-type { margin-top: 30px; }
    .ui-tooltip .tt-row:last-child { border-bottom: 0; }
    .ui-tooltip .tt-row small { color: var(--ui-muted); }
    .ui-tooltip .tt-label { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
    .ui-tooltip .tt { position: relative; display: inline-flex; }
    .ui-tooltip .tt-trigger {
      width: 18px; height: 18px; padding: 0; border: 0; border-radius: 50%; cursor: help;
      background: var(--ui-primary-weak); color: var(--ui-primary); font-size: 11px; font-weight: 800;
    }
    .ui-tooltip .tt-bubble {
      position: absolute; bottom: calc(100% + 8px); left: 50%; z-index: 10;
      width: max-content; max-width: 200px; padding: 8px 10px; border-radius: 8px;
      background: var(--ui-text); color: var(--ui-surface); font-size: 12px; font-weight: 400;
      opacity: 0; pointer-events: none; transform: translate(-50%, 4px); transition: .15s;
    }
    .ui-tooltip .tt-bubble::after {
      content: ""; position: absolute; top: 100%; left: 50%; margin-left: -5px;
      border: 5px solid transparent; border-top-color: var(--ui-text);
    }
    .ui-tooltip .tt:hover .tt-bubble,
    .ui-tooltip .tt-trigger:focus-visible + .tt-bubble,
    .ui-tooltip .tt.is-open .tt-bubble { opacity: 1; transform: translate(-50%, 0); }`,
  js: `
    document.querySelectorAll('.ui-tooltip').forEach(function (root) {
      var tips = root.querySelectorAll('.tt');
      tips.forEach(function (tt) {
        tt.querySelector('.tt-trigger').addEventListener('click', function (e) {
          e.stopPropagation();
          var open = !tt.classList.contains('is-open');
          tips.forEach(function (t) { t.classList.remove('is-open'); });
          tt.classList.toggle('is-open', open);
        });
      });
      document.addEventListener('click', function () {
        tips.forEach(function (t) { t.classList.remove('is-open'); });
      });
      root.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') tips.forEach(function (t) { t.classList.remove('is-open'); });
      });
    });`
}
);
