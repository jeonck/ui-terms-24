/*
 * 공통 디자인 토큰 + 공통 패널 스타일.
 * 모든 모듈이 이 변수를 사용합니다. 각 모듈 코드를 복사할 때 이 블록도 함께 넣으세요.
 * 라이트/다크 모드는 <html data-theme="dark"> 로 전환합니다.
 */
window.UI_MODULES = [];

window.UI_GROUPS = [
  { id: 'input', title: '선택 · 입력', desc: '사용자가 값을 고르거나 입력하는 컴포넌트' },
  { id: 'feedback', title: '상태 · 피드백', desc: '로딩, 진행, 알림처럼 상태를 알려 주는 컴포넌트' },
  { id: 'structure', title: '탐색 · 구조', desc: '화면을 나누고 이동하게 해 주는 컴포넌트' }
];

window.UI_BASE_CSS = `
:root {
  --ui-bg: #f2f4f6;
  --ui-surface: #ffffff;
  --ui-surface-2: #f2f4f6;
  --ui-text: #191f28;
  --ui-muted: #6b7684;
  --ui-border: #e5e8eb;
  --ui-primary: #3182f6;
  --ui-primary-weak: #e8f3ff;
  --ui-danger: #f04452;
  --ui-snack-accent: #6aaeff;
  --ui-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  --ui-font: "Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
}
[data-theme="dark"] {
  --ui-bg: #101113;
  --ui-surface: #1c1d21;
  --ui-surface-2: #26282d;
  --ui-text: #f2f4f6;
  --ui-muted: #9aa1ab;
  --ui-border: #363940;
  --ui-primary: #4c9aff;
  --ui-primary-weak: #1b2b44;
  --ui-danger: #ff6b76;
  --ui-snack-accent: #1b64da;
  --ui-shadow: none;
}

/* 모듈 공통 카드(패널) */
.ui-panel {
  position: relative;
  box-sizing: border-box;
  background: var(--ui-surface);
  color: var(--ui-text);
  border-radius: 18px;
  padding: 20px;
  box-shadow: var(--ui-shadow);
  font-family: var(--ui-font);
  font-size: 14px;
  line-height: 1.45;
}
.ui-panel *, .ui-panel *::before, .ui-panel *::after { box-sizing: border-box; }
.ui-panel h4 { margin: 0; font-size: 17px; font-weight: 700; }
.ui-panel .ui-sub { margin: 4px 0 14px; font-size: 13px; color: var(--ui-muted); }
.ui-panel button { font-family: inherit; }
.ui-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ui-btn {
  border: 0; border-radius: 10px; padding: 8px 12px;
  background: var(--ui-surface-2); color: var(--ui-text);
  font-size: 13px; font-weight: 600; cursor: pointer;
}
.ui-btn:hover { filter: brightness(0.97); }
.ui-btn.is-primary { background: var(--ui-primary); color: #fff; }
.ui-panel :focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
`;
