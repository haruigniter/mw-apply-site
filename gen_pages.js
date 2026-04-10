const fs = require('fs');

const head = (title) => `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>`;

const nav = `<nav class="navbar">
  <a class="navbar-brand" href="home.html"><div class="brand-mark"><svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" fill="white" opacity="0.9"/><rect x="9" y="2" width="5" height="5" rx="1" fill="white" opacity="0.6"/><rect x="2" y="9" width="5" height="5" rx="1" fill="white" opacity="0.6"/><rect x="9" y="9" width="5" height="5" rx="1" fill="white" opacity="0.3"/></svg></div><span class="brand-name">MW 申請サイト</span></a>
  <div class="navbar-right"><span class="user-badge">山田建設　田中 太郎</span></div>
</nav>`;

const backLink = (label, href='home.html') => `<div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
  <a href="${href}" style="color:var(--blue);font-size:12px;text-decoration:none;display:flex;align-items:center;gap:4px;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style="width:14px;height:14px;"><path d="M10 4L6 8l4 4"/></svg>${label}</a>
</div>`;

const stepper2 = (steps, cur) => {
  let h = '<div class="stepper">';
  steps.forEach((s,i) => {
    const cls = i < cur ? 'done' : i === cur ? 'active' : '';
    h += `<div class="step ${cls}"><div class="step-num">${i < cur ? '✓' : i+1}</div><span class="step-label">${s}</span></div>`;
    if (i < steps.length-1) h += '<div class="step-sep"></div>';
  });
  return h + '</div>';
};

const submitBtn = (msg) => `<div class="btn-row" style="justify-content:space-between;">
  <a href="home.html" class="btn btn-ghost">キャンセル</a>
  <button class="btn btn-primary" onclick="alert('${msg}');location.href='home.html'">承認依頼を提出する <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style="width:14px;height:14px;"><polyline points="3 8 6 11 13 4"/></svg></button>
</div>`;

// ===== 個人登録情報確認・修正 =====
fs.writeFileSync('personal_mgmt.html', `${head('個人登録情報の確認・修正')}
<body>${nav}<div class="main">
${backLink('ホームへ戻る')}
<div class="card">
  <div class="card-title">個人情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">氏名<span class="req">※</span></label><input type="text" class="form-input" value="田中 太郎"></div>
    <div class="form-group"><label class="form-label">氏名（読み）</label><input type="text" class="form-input" value="たなか たろう"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">メールアドレス<span class="req">※</span></label><input type="email" class="form-input" value="tanaka@yamada-const.co.jp"></div>
    <div class="form-group"><label class="form-label">電話番号<span class="req">※</span></label><input type="tel" class="form-input" value="090-1234-5678"></div>
  </div>
  <div style="background:var(--gray-50);border-radius:6px;padding:10px 12px;font-size:12px;color:var(--gray-500);margin-top:4px;">個人ID：0000000000000042　/ 業者：山田建設株式会社</div>
</div>
<div class="card">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--gray-100);">
    <div class="card-title" style="margin-bottom:0;border-bottom:none;padding-bottom:0;">資格情報</div>
    <button class="btn btn-outline" style="font-size:11px;padding:5px 12px;" onclick="alert('資格を追加しました。')">追加する</button>
  </div>
  <div style="display:flex;flex-direction:column;gap:8px;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border:1px solid var(--gray-200);border-radius:8px;">
      <div><div style="font-size:13px;font-weight:500;">冷媒フロン取扱技術者</div><div style="font-size:11px;color:var(--gray-400);">登録番号：FR-2024-001234　取得：2024/03/15</div></div>
      <button style="font-size:11px;color:var(--red);background:none;border:none;cursor:pointer;">削除</button>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border:1px solid var(--gray-200);border-radius:8px;">
      <div><div style="font-size:13px;font-weight:500;">空調設備施工管理技士（1級）</div><div style="font-size:11px;color:var(--gray-400);">登録番号：AC-1-20220567　取得：2022/09/01</div></div>
      <button style="font-size:11px;color:var(--red);background:none;border:none;cursor:pointer;">削除</button>
    </div>
  </div>
</div>
<div class="btn-row"><a href="home.html" class="btn btn-ghost">キャンセル</a><button class="btn btn-primary" onclick="alert('個人情報を保存しました。')">保存する</button></div>
</div></body></html>`);

// ===== 納品・引取・出荷（業者IDあり）=====
fs.writeFileSync('delivery_id.html', `${head('納品・引取・出荷申請（業者IDあり）')}
<body>${nav}
${stepper2(['基本情報入力','確認・提出'],0)}
<div class="main">
${backLink('ホームへ戻る')}
<div class="card">
  <div class="card-title">基本情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">来場日<span class="req">※</span></label><input type="date" class="form-input" value="2025-06-11"></div>
    <div class="form-group"><label class="form-label">来場時刻<span class="req">※</span></label><input type="time" class="form-input" value="10:00"></div>
  </div>
  <div class="form-group"><label class="form-label">申請種別<span class="req">※</span></label>
    <select class="form-select"><option>納品</option><option>引取</option><option>出荷</option></select></div>
  <div class="form-group"><label class="form-label">品目・内容<span class="req">※</span></label><input type="text" class="form-input" placeholder="例：設備部品 10箱" value="空調フィルター 5箱"></div>
  <div class="form-group"><label class="form-label">訪問先部署<span class="req">※</span></label>
    <select class="form-select"><option>購買部</option><option selected>製造部</option><option>設備管理部</option></select></div>
  <div class="form-group"><label class="form-label">MW社担当者名<span class="req">※</span></label><input type="text" class="form-input" value="山本 次郎"></div>
</div>
<div class="card">
  <div class="card-title">来場者情報</div>
  <div class="form-group"><label class="form-label">来場者氏名<span class="req">※</span></label>
    <select class="form-select"><option>田中 太郎（個人ID: 0000000000000042）</option><option>佐藤 健二（個人ID: 0000000000000043）</option></select></div>
  <div class="form-hint">個人IDに登録されているメンバーから選択します</div>
</div>
<div class="card">
  <div class="card-title">車両情報<span style="font-size:11px;font-weight:400;color:var(--gray-400);margin-left:8px;text-transform:none;letter-spacing:0;">任意</span></div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">車両番号</label><input type="text" class="form-input" placeholder="品川 500 あ 1234"></div>
    <div class="form-group"><label class="form-label">車種・備考</label><input type="text" class="form-input" placeholder="軽トラ（白）"></div>
  </div>
</div>
${submitBtn('承認依頼を提出しました。\\n\\n申請番号：2025-0611-018\\n\\n承認完了後に入退館QRが届きます。')}
</div></body></html>`);

// ===== 納品（業者IDなし）=====
fs.writeFileSync('delivery_noid.html', `${head('納品・引取・出荷申請（業者IDなし）')}
<body>${nav}
${stepper2(['基本情報入力','確認・提出'],0)}
<div class="main">
${backLink('ホームへ戻る')}
<div class="info-box">業者IDなしの場合、グループ承認のみのルートで処理されます。</div>
<div class="card">
  <div class="card-title">来場者・会社情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">氏名<span class="req">※</span></label><input type="text" class="form-input" placeholder="氏名"></div>
    <div class="form-group"><label class="form-label">会社名<span class="req">※</span></label><input type="text" class="form-input" placeholder="会社名"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">電話番号<span class="req">※</span></label><input type="tel" class="form-input" placeholder="090-0000-0000"></div>
    <div class="form-group"><label class="form-label">メールアドレス<span class="req">※</span></label><input type="email" class="form-input" placeholder="email@example.com"></div>
  </div>
</div>
<div class="card">
  <div class="card-title">来場情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">来場日<span class="req">※</span></label><input type="date" class="form-input"></div>
    <div class="form-group"><label class="form-label">来場時刻<span class="req">※</span></label><input type="time" class="form-input"></div>
  </div>
  <div class="form-group"><label class="form-label">申請種別<span class="req">※</span></label><select class="form-select"><option>納品</option><option>引取</option><option>出荷</option></select></div>
  <div class="form-group"><label class="form-label">品目・内容<span class="req">※</span></label><input type="text" class="form-input" placeholder="例：設備部品 10箱"></div>
  <div class="form-group"><label class="form-label">訪問先部署<span class="req">※</span></label><select class="form-select"><option>購買部</option><option>製造部</option><option>設備管理部</option></select></div>
  <div class="form-group"><label class="form-label">MW社担当者名<span class="req">※</span></label><input type="text" class="form-input" placeholder="担当者名"></div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">車両番号<span class="opt">任意</span></label><input type="text" class="form-input" placeholder="品川 500 あ 1234"></div>
    <div class="form-group"><label class="form-label">車種<span class="opt">任意</span></label><input type="text" class="form-input" placeholder="軽トラ（白）"></div>
  </div>
</div>
${submitBtn('承認依頼を提出しました。\\n\\nグループ承認のみのルートで処理されます。\\n承認完了後に入退館QRが届きます。')}
</div></body></html>`);

// ===== 採用面接訪問申請 =====
fs.writeFileSync('interview.html', `${head('採用面接訪問申請')}
<body>${nav}
${stepper2(['基本情報入力','確認・提出'],0)}
<div class="main">
${backLink('ホームへ戻る')}
<div class="info-box">採用面接の場合、グループ承認のみのルートで処理されます。</div>
<div class="card">
  <div class="card-title">面接情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">面接日<span class="req">※</span></label><input type="date" class="form-input"></div>
    <div class="form-group"><label class="form-label">面接時刻<span class="req">※</span></label><input type="time" class="form-input"></div>
  </div>
  <div class="form-group"><label class="form-label">MW社担当者・面接官<span class="req">※</span></label><input type="text" class="form-input" placeholder="担当者名（人事部）"></div>
</div>
<div class="card">
  <div class="card-title">応募者情報</div>
  <div id="interviewee-list">
    <div style="border:1px solid var(--gray-200);border-radius:8px;padding:12px;margin-bottom:8px;">
      <div class="form-row">
        <div class="form-group" style="margin-bottom:8px;"><label class="form-label">氏名<span class="req">※</span></label><input type="text" class="form-input" placeholder="氏名"></div>
        <div class="form-group" style="margin-bottom:8px;"><label class="form-label">電話番号<span class="req">※</span></label><input type="tel" class="form-input" placeholder="090-0000-0000"></div>
      </div>
      <div class="form-group" style="margin-bottom:0;"><label class="form-label">メールアドレス<span class="req">※</span></label><input type="email" class="form-input" placeholder="email@example.com"></div>
    </div>
  </div>
  <button onclick="addRow()" style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--blue);background:none;border:none;cursor:pointer;padding:4px 0;"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style="width:14px;height:14px;"><line x1="8" y1="3" x2="8" y2="13"/><line x1="3" y1="8" x2="13" y2="8"/></svg>応募者を追加</button>
</div>
${submitBtn('承認依頼を提出しました。\\n\\n担当者の承認後、応募者に入退館QRが送付されます。')}
</div>
<script>
function addRow() {
  const l = document.getElementById('interviewee-list');
  const d = document.createElement('div');
  d.style.cssText='border:1px solid var(--gray-200);border-radius:8px;padding:12px;margin-bottom:8px;';
  d.innerHTML='<div class="form-row"><div class="form-group" style="margin-bottom:8px;"><label class="form-label">氏名<span class=\\"req\\">※</span></label><input type="text" class="form-input" placeholder="氏名"></div><div class="form-group" style="margin-bottom:8px;"><label class="form-label">電話番号<span class=\\"req\\">※</span></label><input type="tel" class="form-input" placeholder="090-0000-0000"></div></div><div class="form-group" style="margin-bottom:0;"><label class="form-label">メールアドレス<span class=\\"req\\">※</span></label><input type="email" class="form-input" placeholder="email@example.com"></div>';
  l.appendChild(d);
}
</script>
</body></html>`);

// ===== 派遣会社訪問申請 =====
fs.writeFileSync('dispatch.html', `${head('派遣会社訪問申請')}
<body>${nav}
${stepper2(['基本情報入力','確認・提出'],0)}
<div class="main">
${backLink('ホームへ戻る')}
<div class="info-box">派遣会社の場合、グループ承認のみのルートで処理されます。</div>
<div class="card">
  <div class="card-title">来場情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">来場日<span class="req">※</span></label><input type="date" class="form-input"></div>
    <div class="form-group"><label class="form-label">来場時刻<span class="req">※</span></label><input type="time" class="form-input"></div>
  </div>
  <div class="form-group"><label class="form-label">来場目的<span class="req">※</span></label><select class="form-select"><option>派遣スタッフの送り出し・打ち合わせ</option><option>契約更新・条件変更の打ち合わせ</option><option>スタッフのフォローアップ訪問</option><option>その他</option></select></div>
  <div class="form-group"><label class="form-label">MW社担当者<span class="req">※</span></label><input type="text" class="form-input" placeholder="担当者名（人事部）"></div>
</div>
<div class="card">
  <div class="card-title">来場者情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">氏名<span class="req">※</span></label><input type="text" class="form-input" placeholder="氏名"></div>
    <div class="form-group"><label class="form-label">会社名<span class="req">※</span></label><input type="text" class="form-input" placeholder="派遣会社名"></div>
  </div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">電話番号<span class="req">※</span></label><input type="tel" class="form-input" placeholder="090-0000-0000"></div>
    <div class="form-group"><label class="form-label">メールアドレス<span class="req">※</span></label><input type="email" class="form-input" placeholder="email@example.com"></div>
  </div>
</div>
${submitBtn('承認依頼を提出しました。\\n\\n担当者の承認後、来場者に入退館QRが送付されます。')}
</div></body></html>`);

// ===== 廃棄物基本情報入力 =====
fs.writeFileSync('waste_input.html', `${head('廃棄物申請 — 基本情報入力')}
<body>${nav}
${stepper2(['廃棄物種別選択','基本情報入力','確認・提出'],1)}
<div class="main">
<div style="background:var(--teal-pale);border:1px solid rgba(13,148,136,0.2);border-radius:8px;padding:12px;margin-bottom:16px;font-size:12px;color:var(--teal);">
  選択された種別：<strong>産業廃棄物・廃液（廃油・廃液・廃溶剤）</strong><br>
  担当管轄：管理部管轄（自動決定）
</div>
<div class="card">
  <div class="card-title">搬出情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">搬出日<span class="req">※</span></label><input type="date" class="form-input"></div>
    <div class="form-group"><label class="form-label">搬出時刻<span class="req">※</span></label><input type="time" class="form-input"></div>
  </div>
  <div class="form-group"><label class="form-label">数量・重量<span class="req">※</span></label><input type="text" class="form-input" placeholder="例：ドラム缶 3本（約600kg）"></div>
  <div class="form-group"><label class="form-label">搬出元（構内場所）<span class="req">※</span></label><input type="text" class="form-input" placeholder="例：第1工場 廃液保管庫"></div>
  <div class="form-group"><label class="form-label">MW社担当者<span class="req">※</span></label><input type="text" class="form-input" placeholder="担当者名（管理部）"></div>
  <div class="form-group"><label class="form-label">マニフェスト番号<span class="req">※</span></label><input type="text" class="form-input" placeholder="マニフェスト番号を入力"></div>
  <div class="form-group"><label class="form-label">処理業者名<span class="req">※</span></label><input type="text" class="form-input" placeholder="廃棄物処理業者名"></div>
</div>
<div class="card">
  <div class="card-title">来場者・車両情報</div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">ドライバー氏名<span class="req">※</span></label><input type="text" class="form-input" placeholder="氏名"></div>
    <div class="form-group"><label class="form-label">車両番号<span class="req">※</span></label><input type="text" class="form-input" placeholder="品川 500 あ 1234"></div>
  </div>
</div>
<div class="btn-row btn-row-spread">
  <a href="waste.html" class="btn btn-ghost"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style="width:14px;height:14px;"><path d="M10 4L6 8l4 4"/></svg>戻る</a>
  <button class="btn btn-primary" onclick="alert('承認依頼を提出しました。\\n\\n管理部担当者の承認後に入退館QRが届きます。');location.href='home.html'">承認依頼を提出する <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" style="width:14px;height:14px;"><polyline points="3 8 6 11 13 4"/></svg></button>
</div>
</div></body></html>`);

console.log('All files generated.');
