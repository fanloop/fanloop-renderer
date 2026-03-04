// SNS HTMLテンプレート
// プレビュー（fanloop_sns_preview.jsx）の270×480pxデザインを4倍スケールして
// 1080×1920px（Instagram Stories）で出力する
// 全フォントサイズ・余白・サイズ値はプレビュー値 ×4

// hex + 2桁透過をrgbaに変換
function hexAlpha(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

// ── シンプル（clean）1080×1920px ────────────────────────────
// プレビューの TemplateClean をそのまま4倍スケール
function snsCleanHtml({ accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  const lightBg     = hexAlpha(accent, 0.07)
  const lightBorder = hexAlpha(accent, 0.2)

  return `
    <div style="
      width:1080px; height:1920px;
      background:#fff;
      display:flex; flex-direction:column;
      font-family:'Noto Sans JP', sans-serif;
      overflow:hidden;
    ">
      <!-- ヘッダー帯 (padding 18×4=72px 20×4=80px) -->
      <div style="
        background:${accent};
        padding:72px 80px;
        display:flex; flex-direction:column; align-items:center;
        flex-shrink:0;
      ">
        <div style="font-size:28px; color:rgba(255,255,255,0.7); letter-spacing:0.22em; margin-bottom:24px;">
          FRIEND REFERRAL
        </div>
        <div style="
          font-size:64px;
          font-family:'Cormorant Garamond', serif;
          font-weight:600; color:#fff; letter-spacing:0.12em; text-align:center;
        ">${storeName}</div>
      </div>

      <!-- ボディ (flex:1, padding 72px 72px 56px) -->
      <div style="
        flex:1; display:flex; flex-direction:column; align-items:center;
        padding:72px 72px 56px;
        justify-content:space-between;
      ">
        <!-- キャッチ (font 12×4=48px) -->
        <div style="
          font-size:48px;
          font-family:'Noto Serif JP', serif;
          font-weight:700; color:#1a1a1a; text-align:center;
          letter-spacing:0.06em; line-height:1.8;
        ">
          お友達をご紹介いただくと<br>
          <span style="color:${accent}">双方に特典をプレゼント</span>
        </div>

        <!-- 特典カード -->
        <div style="width:100%; display:flex; flex-direction:column; gap:32px;">

          <!-- 紹介した方 (padding 10×4=40px 12×4=48px) -->
          <div style="
            background:${lightBg};
            border:1px solid ${lightBorder};
            padding:40px 48px;
            display:flex; align-items:center; gap:40px;
          ">
            <div style="
              background:${accent}; color:#fff; font-size:32px;
              padding:12px 28px; letter-spacing:0.06em; flex-shrink:0;
            ">紹介した方</div>
            <div style="font-size:44px; font-weight:700; color:#1a1a1a; letter-spacing:0.03em;">
              ${referrerReward}
            </div>
          </div>

          <!-- 紹介された方 -->
          <div style="
            background:${lightBg};
            border:1px solid ${lightBorder};
            padding:40px 48px;
            display:flex; align-items:center; gap:40px;
          ">
            <div style="
              background:${accent}; color:#fff; font-size:32px;
              padding:12px 28px; letter-spacing:0.06em; flex-shrink:0;
            ">紹介された方</div>
            <div style="font-size:44px; font-weight:700; color:#1a1a1a; letter-spacing:0.03em;">
              ${refereeReward}
            </div>
          </div>
        </div>

        <!-- QR (size 80×4=320px) -->
        <div style="display:flex; flex-direction:column; align-items:center; gap:28px;">
          <img src="${qrDataUrl}" width="320" height="320" style="display:block;">
          <div style="font-size:32px; color:#bbb; letter-spacing:0.05em;">${referralUrl}</div>
          <div style="font-size:30px; color:#ccc;">スマートフォンで読み取り登録</div>
        </div>
      </div>
    </div>
  `
}

// ── インパクト（bold）1080×1920px ────────────────────────────
// プレビューの TemplateBold をそのまま4倍スケール
function snsBoldHtml({ accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  const accentBorder = hexAlpha(accent, 0.4)
  const accentBorder25 = hexAlpha(accent, 0.25)

  return `
    <div style="
      width:1080px; height:1920px;
      background:#1a1a1a;
      display:flex; flex-direction:column; align-items:center;
      padding:80px 72px 64px;
      box-sizing:border-box;
      font-family:'Noto Sans JP', sans-serif;
      overflow:hidden;
      justify-content:space-between;
    ">
      <!-- 上部: 店名 + 横線 + キャッチ -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:40px; width:100%;">
        <div style="font-size:32px; color:${accent}; letter-spacing:0.22em; font-family:'Cormorant Garamond', serif;">
          — ${storeName} —
        </div>
        <div style="width:100%; height:1px; background:${accentBorder};"></div>
        <div style="
          font-size:88px;
          font-family:'Noto Serif JP', serif;
          font-weight:700; color:#fff; text-align:center;
          letter-spacing:0.04em; line-height:1.6;
        ">
          友達紹介で<br>
          <span style="color:${accent}">W特典プレゼント</span>
        </div>
      </div>

      <!-- 特典ボックス -->
      <div style="width:100%; border:1px solid ${accentBorder};">

        <!-- 紹介した方 (padding 11×4=44px 14×4=56px) -->
        <div style="padding:44px 56px; border-bottom:1px solid ${accentBorder25};">
          <div style="font-size:32px; color:${accent}; letter-spacing:0.16em; margin-bottom:16px;">紹介した方</div>
          <div style="font-size:48px; color:#fff; font-weight:700; letter-spacing:0.03em;">${referrerReward}</div>
        </div>

        <!-- 紹介された方 -->
        <div style="padding:44px 56px;">
          <div style="font-size:32px; color:${accent}; letter-spacing:0.16em; margin-bottom:16px;">紹介された方</div>
          <div style="font-size:48px; color:#fff; font-weight:700; letter-spacing:0.03em;">${refereeReward}</div>
        </div>
      </div>

      <!-- QR (white bg, size 76×4=304px) -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:28px;">
        <div style="background:#fff; padding:32px;">
          <img src="${qrDataUrl}" width="304" height="304" style="display:block;">
        </div>
        <div style="font-size:32px; color:#777; letter-spacing:0.06em;">${referralUrl}</div>
        <div style="font-size:30px; color:#555;">QRを読み取って今すぐ登録</div>
      </div>

      <!-- フッター -->
      <div style="display:flex; flex-direction:column; align-items:center; gap:32px; width:100%;">
        <div style="width:100%; height:1px; background:${accentBorder};"></div>
        <div style="font-size:28px; color:#444; letter-spacing:0.14em;">FRIEND REFERRAL PROGRAM</div>
      </div>
    </div>
  `
}

// ── 上品（elegant）1080×1920px ───────────────────────────────
// プレビューの TemplateElegant をそのまま4倍スケール
function snsElegantHtml({ accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  const accentLine = hexAlpha(accent, 0.5)

  return `
    <div style="
      width:1080px; height:1920px;
      background:#faf9f7;
      display:flex; flex-direction:column; align-items:center;
      box-sizing:border-box; overflow:hidden;
      font-family:'Noto Sans JP', sans-serif;
      position:relative;
    ">
      <!-- 左右装飾ライン (left/right 40px) -->
      <div style="
        position:absolute; left:40px; top:0; bottom:0; width:1px;
        background:linear-gradient(180deg, transparent, ${accentLine}, transparent);
      "></div>
      <div style="
        position:absolute; right:40px; top:0; bottom:0; width:1px;
        background:linear-gradient(180deg, transparent, ${accentLine}, transparent);
      "></div>

      <!-- コンテンツ全体 (padding 96px 112px 72px) -->
      <div style="
        flex:1; display:flex; flex-direction:column; align-items:center;
        padding:96px 112px 72px;
        justify-content:space-between; width:100%; box-sizing:border-box;
      ">
        <!-- 上部: ラベル + 店名 -->
        <div style="display:flex; flex-direction:column; align-items:center; gap:40px;">
          <div style="font-size:28px; color:${accent}; letter-spacing:0.28em;">FRIEND REFERRAL PROGRAM</div>
          <div style="width:144px; height:1px; background:${accent}; opacity:0.4;"></div>
          <div style="
            font-size:64px;
            font-family:'Cormorant Garamond', serif;
            font-weight:600; color:#1a1a1a; letter-spacing:0.14em; text-align:center;
          ">${storeName}</div>
          <div style="width:144px; height:1px; background:#ddd;"></div>
        </div>

        <!-- キャッチ -->
        <div style="display:flex; flex-direction:column; align-items:center; gap:32px;">
          <div style="font-size:38px; color:#666; letter-spacing:0.1em; text-align:center; line-height:1.8;">
            ご来店のお客様へ
          </div>
          <div style="
            font-size:52px;
            font-family:'Noto Serif JP', serif;
            font-weight:700; color:#1a1a1a; text-align:center;
            letter-spacing:0.07em; line-height:1.8;
          ">
            お友達のご紹介で<br>
            <span style="color:${accent}">双方に特典をご用意</span>
          </div>
        </div>

        <!-- 特典リスト (padding 44px 0) -->
        <div style="width:100%;">

          <!-- 紹介いただいた方 -->
          <div style="
            padding:44px 0; text-align:center;
            border-top:1px solid #eee; border-bottom:1px solid #eee;
          ">
            <div style="font-size:32px; color:#aaa; letter-spacing:0.16em; margin-bottom:16px;">ご紹介いただいた方</div>
            <div style="font-size:48px; color:#1a1a1a; font-weight:700; letter-spacing:0.05em;">${referrerReward}</div>
          </div>

          <!-- 紹介されたお友達 -->
          <div style="padding:44px 0; text-align:center; border-bottom:1px solid #eee;">
            <div style="font-size:32px; color:#aaa; letter-spacing:0.16em; margin-bottom:16px;">ご紹介されたお友達</div>
            <div style="font-size:48px; color:#1a1a1a; font-weight:700; letter-spacing:0.05em;">${refereeReward}</div>
          </div>
        </div>

        <!-- QR (size 78×4=312px) -->
        <div style="display:flex; flex-direction:column; align-items:center; gap:28px;">
          <img src="${qrDataUrl}" width="312" height="312" style="display:block;">
          <div style="font-size:32px; color:#ccc; letter-spacing:0.05em;">${referralUrl}</div>
          <div style="font-size:30px; color:#ccc;">スマートフォンでご登録いただけます</div>
        </div>

        <!-- フッター -->
        <div style="font-size:28px; color:#ccc; letter-spacing:0.16em;">— THANK YOU FOR YOUR VISIT —</div>
      </div>
    </div>
  `
}

// ── メイン生成関数 ────────────────────────────────────────────
function generateSnsHtml({ template, accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }) {
  const params = { accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }

  const bodyHtml = template === 'bold'    ? snsBoldHtml(params)
                 : template === 'elegant' ? snsElegantHtml(params)
                 : snsCleanHtml(params)

  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Noto+Sans+JP:wght@400;700&family=Noto+Serif+JP:wght@700&display=swap" rel="stylesheet">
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

module.exports = { generateSnsHtml }
