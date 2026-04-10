const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">';

function navbar(user = '山田建設　田中 太郎') {
  return `<nav class="navbar">
    <a class="navbar-brand" href="home.html">
      <div class="brand-mark"><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" fill="white" opacity="0.9"/><rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity="0.6"/><rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity="0.6"/><rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity="0.3"/></svg></div>
      <span class="brand-name">MW 申請サイト</span>
      <span class="brand-sub">入退館管理システム</span>
    </a>
    <div class="navbar-right">
      <span class="user-badge">${user}</span>
      <a href="index.html" style="color:var(--gray-400);font-size:12px;text-decoration:none;">ログアウト</a>
    </div>
  </nav>`;
}

function stepper(steps, current) {
  let html = '<div class="stepper">';
  steps.forEach((s, i) => {
    const state = i < current ? 'done' : i === current ? 'active' : '';
    html += `<div class="step ${state}">
      <div class="step-num">${i < current ? '✓' : i + 1}</div>
      <span class="step-label">${s}</span>
    </div>`;
    if (i < steps.length - 1) html += '<div class="step-sep"></div>';
  });
  html += '</div>';
  return html;
}

function icon(name) {
  const icons = {
    construction: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 17h14M5 17V9l5-6 5 6v8M8 17v-4h4v4"/></svg>',
    delivery: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="12" height="10" rx="1.5"/><path d="M14 9h2l2 4v3h-4V9z"/><circle cx="6" cy="17" r="1.5"/><circle cx="15" cy="17" r="1.5"/></svg>',
    visitor: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="6" r="3.5"/><path d="M3 18c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
    interview: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5h14v9H3zM7 14v3M13 14v3"/></svg>',
    dispatch: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="3"/><circle cx="13" cy="7" r="3"/><path d="M1 18c0-3.3 2.7-6 6-6M13 12c3.3 0 6 2.7 6 6"/></svg>',
    waste: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="5 6 5 18 15 18 15 6"/><rect x="3" y="3" width="14" height="3" rx="1"/><line x1="8" y1="9" x2="8" y2="15"/><line x1="12" y1="9" x2="12" y2="15"/></svg>',
    vendor: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="16" height="11" rx="1.5"/><path d="M6 7V5a4 4 0 018 0v2"/></svg>',
    person: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="6" r="3.5"/><path d="M3 18c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>',
    history: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.5"/><polyline points="10 5 10 10 13 13"/></svg>',
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 10 8 14 16 6"/></svg>',
    arrow_r: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 4l4 4-4 4"/></svg>',
    plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/></svg>',
    save: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 13H3V3h7l3 3v7z"/><rect x="5" y="9" width="6" height="4"/><rect x="5" y="3" width="5" height="3"/></svg>',
  };
  return icons[name] || '';
}
