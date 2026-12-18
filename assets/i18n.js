/*
 * 화면 문구 사전 (한국어 / English).
 * 모듈 이름은 각 모듈의 ko / en 필드를 쓰고, 영어 설명과 프롬프트는 아래 modules에 있어요.
 * 샘플 안의 문구와 코드는 복사해서 쓰는 코드라 언어를 바꿔도 그대로 둡니다.
 */
window.UI_I18N = {
  ko: {
    htmlLang: 'ko',
    title: 'UI 용어 24 · 모듈 샘플 & 코드 레퍼런스',
    metaDesc: 'AI에게 정확히 말하기 위한 24가지 대표 UX/UI 컴포넌트. 동작하는 샘플과 복사 가능한 HTML/CSS/JS 코드.',
    skip: '본문으로 건너뛰기',
    brandTitle: 'UI 용어 24',
    brandSub: '모듈 샘플 & 코드 레퍼런스',
    searchLabel: '모듈 검색',
    searchPlaceholder: '검색: 토스트, Slider, 날짜…',
    navLabel: '모듈 목록',
    langBtn: 'EN',
    langBtnLabel: 'Switch to English',
    themeToDark: '다크 모드로 전환',
    themeToLight: '라이트 모드로 전환',
    eyebrow: 'AI로 앱/웹 만들 때 바로 쓰는',
    heroTitle: '24가지 대표 UX/UI 컴포넌트',
    heroLead: '"왜 그거 있잖아, 슬롯머신처럼 날짜 고르는 거" 대신 <strong>"타임 피커"</strong>라고 말하면 됩니다. 각 모듈은 실제로 동작하는 샘플, AI에게 그대로 붙여 넣을 프롬프트 예시, 복사해서 쓸 수 있는 HTML · CSS · JS 코드로 구성돼 있어요. 오른쪽 위 버튼으로 한국어/영어와 라이트/다크 모드를 바꿔 볼 수 있어요.',
    meta1: '프레임워크 없이 순수 HTML/CSS/JS',
    meta2: '라이트 · 다크 모드',
    meta3: '키보드 · 스크린리더 고려',
    baseTitle: '0. 공통 디자인 토큰',
    baseDesc: '모든 모듈이 이 CSS 변수와 <code>.ui-panel</code> 스타일을 씁니다. 모듈 코드를 가져갈 때 함께 넣으세요.',
    copyCss: 'CSS 복사',
    showCode: '코드 보기',
    empty: '검색 결과가 없어요. 다른 이름으로 찾아보세요.',
    footer: '용어 목록 출처: <a href="https://www.threads.com/@hoodi_ux/post/DhC972YiRyM" target="_blank" rel="noopener">Threads @hoodi_ux 게시물</a>의 24가지 UX/UI 디자인 용어. 샘플과 코드는 이 사이트에서 새로 구현했어요.',
    promptLabel: '💬 AI에게 이렇게 말해 보세요',
    copy: '복사',
    copyTab: '탭 복사',
    copyAll: '전체 복사',
    codeNote: '전체 복사는 공통 토큰 + CSS + HTML + JS를 한 덩어리로 복사해요. 빈 HTML 파일에 붙여 넣으면 바로 동작해요.',
    codeOf: function (name) { return name + ' 코드'; },
    linkOf: function (name) { return name + ' 링크'; },
    copied: function (what) { return what + ' 복사했어요'; },
    whatBase: '공통 토큰 CSS',
    whatPrompt: '프롬프트',
    whatAll: function (name) { return name + ' 전체 코드'; },
    groups: {
      input: { title: '선택 · 입력', desc: '사용자가 값을 고르거나 입력하는 컴포넌트' },
      feedback: { title: '상태 · 피드백', desc: '로딩, 진행, 알림처럼 상태를 알려 주는 컴포넌트' },
      structure: { title: '탐색 · 구조', desc: '화면을 나누고 이동하게 해 주는 컴포넌트' }
    },
    modules: {}
  },

  en: {
    htmlLang: 'en',
    title: 'UI Terms 24 · Component Samples & Code Reference',
    metaDesc: '24 common UX/UI components, named precisely so you can ask AI for them. Working samples with copyable HTML/CSS/JS.',
    skip: 'Skip to content',
    brandTitle: 'UI Terms 24',
    brandSub: 'Component samples & code',
    searchLabel: 'Search components',
    searchPlaceholder: 'Search: toast, slider, date…',
    navLabel: 'Component list',
    langBtn: '한',
    langBtnLabel: '한국어로 보기',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    eyebrow: 'For building apps and sites with AI',
    heroTitle: '24 Essential UX/UI Components',
    heroLead: 'Instead of "you know, that slot-machine thing for picking a time", just say <strong>"time picker"</strong>. Each component comes with a working sample, a prompt you can paste straight into an AI tool, and HTML · CSS · JS code you can copy. Use the buttons at the top right to switch between Korean and English, and between light and dark mode.',
    meta1: 'Plain HTML/CSS/JS, no framework',
    meta2: 'Light · dark mode',
    meta3: 'Keyboard · screen reader friendly',
    baseTitle: '0. Shared design tokens',
    baseDesc: 'Every component uses these CSS variables and the <code>.ui-panel</code> styles. Include them when you take a component\'s code.',
    copyCss: 'Copy CSS',
    showCode: 'View code',
    empty: 'No matches. Try another name.',
    footer: 'Term list from <a href="https://www.threads.com/@hoodi_ux/post/DhC972YiRyM" target="_blank" rel="noopener">this Threads post by @hoodi_ux</a> (24 UX/UI design terms). The samples and code were written from scratch for this site.',
    promptLabel: '💬 Try saying this to your AI',
    copy: 'Copy',
    copyTab: 'Copy tab',
    copyAll: 'Copy all',
    codeNote: 'Copy all gives you the shared tokens + CSS + HTML + JS in one block. Paste it into an empty HTML file and it works as is. The sample text inside the code is in Korean.',
    codeOf: function (name) { return name + ' code'; },
    linkOf: function (name) { return 'Link to ' + name; },
    copied: function (what) { return 'Copied ' + what; },
    whatBase: 'shared token CSS',
    whatPrompt: 'prompt',
    whatAll: function (name) { return 'all ' + name + ' code'; },
    groups: {
      input: { title: 'Selection · Input', desc: 'Components for choosing or entering a value' },
      feedback: { title: 'Status · Feedback', desc: 'Components that show loading, progress and notices' },
      structure: { title: 'Navigation · Structure', desc: 'Components that divide a screen and move between parts' }
    },
    modules: {
      'checkbox': {
        desc: 'Turn several options on or off independently',
        prompt: 'Make the interests list with checkboxes. Users can pick several at once, and a checked item gets a highlighted background.'
      },
      'radio': {
        desc: 'Pick exactly one of several options',
        prompt: 'Use radio buttons for the shipping method. Only one can be selected at a time, and each option shows its price and arrival date as helper text.'
      },
      'chip': {
        desc: 'Tap a short label to choose an option',
        prompt: 'Use three rounded chips for the size choice. The selected chip has a blue background and a check mark, the others are gray.'
      },
      'dropdown': {
        desc: 'Open a menu of related actions under a button',
        prompt: 'When the ⋯ button next to a file is pressed, open a dropdown menu with Rename, Share and Delete (in red). It should close on an outside click or Esc.'
      },
      'select': {
        desc: 'Choose one value from a list',
        prompt: 'Use a select box for the app language setting. Keep the native browser select, but customize only the arrow icon on the right.'
      },
      'combobox': {
        desc: 'Type to narrow the options, then pick one',
        prompt: 'Make the destination search a combo box. Typing filters the suggestion list below in real time, and the arrow keys and Enter also work for picking.'
      },
      'toggle-switch': {
        desc: 'Turn a setting on or off right away',
        prompt: 'Put a toggle switch at the right of each notification setting row. A tap flips it on or off immediately, and the round knob slides across.'
      },
      'slider': {
        desc: 'Drag along a bar to set a value within a range',
        prompt: 'Let users set the maximum price with a slider from 10K to 100K. As the thumb moves, the filled part of the bar and the amount above update in real time.'
      },
      'stepper': {
        desc: 'Press buttons to change a value one step at a time',
        prompt: 'Make the quantity a stepper in the form − number +, from 1 to 10, with the − button disabled at the minimum. The total price updates along with it.'
      },
      'color-picker': {
        desc: 'Choose a color',
        prompt: 'Make the accent color a color picker with 5 round swatches. Show a check mark and an outer ring on the selected color, and add a custom option (a rainbow circle) at the end.'
      },
      'time-picker': {
        desc: 'Choose the hour and minute',
        prompt: 'Use a wheel-style time picker for the booking time: three columns for AM/PM, hour and minute that snap to the middle row as you scroll, with the chosen time shown above.'
      },
      'date-picker': {
        desc: 'Pick a date or range on a calendar',
        prompt: 'Use a calendar date picker for the visit date. ‹ Month Year › at the top to change months, today outlined, the selected day in a blue circle, past dates disabled.'
      },
      'skeleton': {
        desc: 'Show where content will appear before it loads',
        prompt: 'While the list loads, show a skeleton UI: gray blocks shaped like a thumbnail and lines of text, with a shimmer animation.'
      },
      'progress-bar': {
        desc: 'Show how far a task has progressed',
        prompt: 'Show the savings goal with a progress bar. Put the amount and percentage above it and the amount left below, and make the bar grow smoothly when the value changes.'
      },
      'spinner': {
        desc: 'Show that work is in progress',
        prompt: 'While transactions load, show a circular spinner in the center with a "Loading" message, then swap it for the list once it\'s loaded.'
      },
      'toast': {
        desc: 'A short notice that appears and fades away',
        prompt: 'When the heart is tapped, show a "Saved to your collection" toast at the bottom of the screen for 2 seconds, then let it fade out. Just the message, no button.'
      },
      'snackbar': {
        desc: 'A notice with an action you can take right away',
        prompt: 'When an item is deleted, show a snackbar at the bottom with "Deleted" and an "Undo" button on the right. It disappears by itself after 4 seconds.'
      },
      'tooltip': {
        desc: 'Show a short hint next to an element',
        prompt: 'Put a small ? icon next to each setting name. On hover or tap, show a short explanation in a tooltip bubble above it.'
      },
      'tab': {
        desc: 'Switch between content areas on the same screen',
        prompt: 'Add "Recommended / Nearby" tabs above the place list, and change the list when one is tapped. Underline the selected tab and support the left and right arrow keys.'
      },
      'segmented-control': {
        desc: 'Pick one of a few related view options',
        prompt: 'Make the period filter a segmented control: "Daily / Weekly / Monthly". A white knob slides inside a gray track and the amount below updates.'
      },
      'accordion': {
        desc: 'Expand only the content you need',
        prompt: 'Make the FAQ an accordion. Tapping a question expands its answer and rotates the arrow on the right, with only one open at a time.'
      },
      'divider': {
        desc: 'Separate areas of content',
        prompt: 'Separate the home screen sections with a thick gray band divider, and the items in the transaction list with a thin 1px line divider.'
      },
      'badge': {
        desc: 'Mark an item\'s status or something new',
        prompt: 'Put a red number badge at the top right of the notification icon, and NEW, count and status badges on each notification. Tapping an item marks it read and removes its badge.'
      },
      'indicator': {
        desc: 'Show which of several screens you\'re on',
        prompt: 'Add page indicator dots under the recommended card carousel. The current card\'s dot is a long blue pill, and tapping a dot moves to that card.'
      }
    }
  }
};
