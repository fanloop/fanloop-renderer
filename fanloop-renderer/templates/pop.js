// POP HTMLテンプレート
// プレビュー（fanloop_pop_preview.jsx）のデザインをそのままHTMLに変換
// 各サイズはプレビューと同じピクセル値で設計。Puppeteer側でdeviceScaleFactor:2により2倍解像度出力。

const THEMES = {
  mint:     { bg: '#E8F5F0', accent: '#2D9D78', text: '#1a3d2e' },
  sky:      { bg: '#E8F0FA', accent: '#3A6BC9', text: '#1a2a4d' },
  rose:     { bg: '#FAE8EE', accent: '#C94E6B', text: '#4d1a27' },
  sand:     { bg: '#F5F0E8', accent: '#B07D3A', text: '#3d2a10' },
  charcoal: { bg: '#EFEFEF', accent: '#2D2D2D', text: '#1a1a1a' },
}

// ── A4縦 595×842px ───────────────────────────────────────────
function popA4Html({ bg, accent, text, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  return `
    <div style="
      width:595px; height:842px;
      background:${bg};
      display:flex; flex-direction:column; align-items:center;
      padding:56px 60px 48px;
      box-sizing:border-box;
      font-family:'Noto Sans JP', sans-serif;
    ">
      <!-- 店名 -->
      <div style="
        font-size:22px; color:${accent};
        letter-spacing:0.22em; margin-bottom:32px; font-weight:400;
      ">${storeName}</div>

      <!-- メインCTA -->
      <div style="
        font-size:42px;
        font-family:'Noto Serif JP', serif;
        font-weight:700; color:${text};
        letter-spacing:0.04em; text-align:center;
        line-height:1.6; margin-bottom:40px;
      ">
        友達を紹介して<br>
        <span style="color:${accent}">特典をもらおう</span>
      </div>

      <!-- QR -->
      <div style="
        background:#fff; padding:28px;
        border-radius:6px; margin-bottom:24px;
        box-shadow:0 4px 24px rgba(0,0,0,0.10);
      ">
        <img src="${qrDataUrl}" width="220" height="220" style="display:block;">
      </div>

      <!-- CTA矢印 -->
      <div style="
        font-size:20px; color:${accent}; font-weight:700;
        letter-spacing:0.12em; margin-bottom:40px;
        display:flex; align-items:center; gap:10px;
      ">
        <span>↑</span><span>QRを読み取って今すぐ登録</span><span>↑</span>
      </div>

      <!-- 特典ボックス -->
      <div style="
        width:100%; background:#fff; border-radius:6px;
        padding:22px 28px;
        margin-bottom:24px;
      ">
        <div style="font-size:13px; color:#aaa; letter-spacing:0.2em; text-align:center; margin-bottom:20px;">BENEFIT</div>

        <!-- 紹介した方 -->
        <div style="display:flex; align-items:center; gap:18px;">
          <div style="
            background:${accent}; color:#fff;
            font-size:14px; padding:5px 14px;
            border-radius:3px; flex-shrink:0; letter-spacing:0.06em;
          ">紹介した方</div>
          <div style="font-size:20px; font-weight:700; color:${text}; letter-spacing:0.04em;">
            ${referrerReward}
          </div>
        </div>

        <div style="height:1px; background:#f0f0f0; margin:16px 0;"></div>

        <!-- 紹介された方 -->
        <div style="display:flex; align-items:center; gap:18px;">
          <div style="
            background:${accent}; color:#fff;
            font-size:14px; padding:5px 14px;
            border-radius:3px; flex-shrink:0; letter-spacing:0.06em;
          ">紹介された方</div>
          <div style="font-size:20px; font-weight:700; color:${text}; letter-spacing:0.04em;">
            ${refereeReward}
          </div>
        </div>
      </div>

      <div style="font-size:14px; color:#bbb; letter-spacing:0.08em;">${referralUrl}</div>
    </div>
  `
}

// ── A5横 595×420px ───────────────────────────────────────────
function popA5Html({ bg, accent, text, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  return `
    <div style="
      width:595px; height:420px;
      background:${bg};
      display:flex; flex-direction:row; align-items:center;
      padding:36px 48px;
      box-sizing:border-box;
      font-family:'Noto Sans JP', sans-serif;
      gap:44px;
    ">
      <!-- 左: QR -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:14px; flex-shrink:0;">
        <div style="background:#fff; padding:18px; border-radius:6px; box-shadow:0 4px 20px rgba(0,0,0,0.08);">
          <img src="${qrDataUrl}" width="160" height="160" style="display:block;">
        </div>
        <div style="font-size:14px; color:${accent}; font-weight:700; letter-spacing:0.1em;">↑ QRで今すぐ登録</div>
        <div style="font-size:11px; color:#bbb; letter-spacing:0.05em;">${referralUrl}</div>
      </div>

      <!-- 縦線 -->
      <div style="width:1px; align-self:stretch; background:${accent}30; flex-shrink:0;"></div>

      <!-- 右: テキスト -->
      <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:18px;">
        <div style="font-size:13px; color:${accent}; letter-spacing:0.2em;">${storeName}</div>
        <div style="
          font-size:26px; font-family:'Noto Serif JP', serif;
          font-weight:700; color:${text}; letter-spacing:0.04em; line-height:1.7;
        ">
          友達を紹介して<br><span style="color:${accent}">特典をもらおう</span>
        </div>
        <div style="background:#fff; border-radius:6px; padding:14px 18px;">

          <!-- 紹介した方 -->
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="background:${accent}; color:#fff; font-size:12px; padding:3px 10px; border-radius:3px; flex-shrink:0;">紹介した方</div>
            <div style="font-size:17px; font-weight:700; color:${text};">${referrerReward}</div>
          </div>

          <div style="height:1px; background:#f0f0f0; margin:10px 0;"></div>

          <!-- 紹介された方 -->
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="background:${accent}; color:#fff; font-size:12px; padding:3px 10px; border-radius:3px; flex-shrink:0;">紹介された方</div>
            <div style="font-size:17px; font-weight:700; color:${text};">${refereeReward}</div>
          </div>
        </div>
      </div>
    </div>
  `
}

// ── A6縦 298×420px ───────────────────────────────────────────
function popA6Html({ bg, accent, text, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  return `
    <div style="
      width:298px; height:420px;
      background:${bg};
      display:flex; flex-direction:column; align-items:center;
      padding:28px 24px 22px;
      box-sizing:border-box;
      font-family:'Noto Sans JP', sans-serif;
    ">
      <div style="font-size:11px; color:${accent}; letter-spacing:0.18em; margin-bottom:16px;">${storeName}</div>

      <div style="
        font-size:20px; font-family:'Noto Serif JP', serif;
        font-weight:700; color:${text}; letter-spacing:0.04em;
        text-align:center; line-height:1.7; margin-bottom:18px;
      ">
        友達を紹介して<br><span style="color:${accent}">特典をもらおう</span>
      </div>

      <div style="background:#fff; padding:14px; border-radius:4px; box-shadow:0 2px 10px rgba(0,0,0,0.08); margin-bottom:12px;">
        <img src="${qrDataUrl}" width="120" height="120" style="display:block;">
      </div>

      <div style="font-size:12px; color:${accent}; font-weight:700; letter-spacing:0.1em; margin-bottom:14px;">
        ↑ QRを読み取って登録
      </div>

      <div style="width:100%; background:#fff; border-radius:4px; padding:12px 14px;">

        <!-- 紹介した方 -->
        <div style="display:flex; align-items:center; gap:9px;">
          <div style="background:${accent}; color:#fff; font-size:10px; padding:3px 8px; border-radius:2px; flex-shrink:0;">紹介した方</div>
          <div style="font-size:13px; font-weight:700; color:${text};">${referrerReward}</div>
        </div>

        <div style="height:1px; background:#f0f0f0; margin:9px 0;"></div>

        <!-- 紹介された方 -->
        <div style="display:flex; align-items:center; gap:9px;">
          <div style="background:${accent}; color:#fff; font-size:10px; padding:3px 8px; border-radius:2px; flex-shrink:0;">紹介された方</div>
          <div style="font-size:13px; font-weight:700; color:${text};">${refereeReward}</div>
        </div>
      </div>
    </div>
  `
}

// ── メイン生成関数 ────────────────────────────────────────────
function generatePopHtml({ size, theme, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  const t = THEMES[theme] || THEMES.mint
  const params = { ...t, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }

  const bodyHtml = size === 'a4' ? popA4Html(params)
                 : size === 'a5' ? popA5Html(params)
                 : popA6Html(params)

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&family=Noto+Serif+JP:wght@700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { margin: 0; padding: 0; overflow: hidden; }
  </style>
</head>
<body>
  ${bodyHtml}
</body>
</html>`
}

module.exports = { generatePopHtml }
