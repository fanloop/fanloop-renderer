const express = require('express')
const puppeteer = require('puppeteer')
const { generatePopHtml } = require('./templates/pop')
const { generateSnsHtml } = require('./templates/sns')

const app = express()
app.use(express.json({ limit: '2mb' }))

const PORT = process.env.PORT || 3000
const RENDER_SECRET = process.env.RENDER_SECRET

// ── ヘルスチェック ──────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// ── POP PNG生成 ─────────────────────────────────────────────
// POST /pop
// body: { secret, size, theme, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }
app.post('/pop', async (req, res) => {
  if (req.body.secret !== RENDER_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { size = 'a4', theme, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl } = req.body

  const SIZES = {
    a4: { width: 595, height: 842 },
    a5: { width: 595, height: 420 },
    a6: { width: 298, height: 420 },
  }

  const viewport = SIZES[size] || SIZES.a4
  const html = generatePopHtml({ size, theme, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl })

  let browser
  try {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    })
    const page = await browser.newPage()
    await page.setViewport({ ...viewport, deviceScaleFactor: 2 })
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 30000 })
    const png = await page.screenshot({
      type: 'png',
      clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
    })
    res.set('Content-Type', 'image/png')
    res.set('Cache-Control', 'no-store')
    res.send(png)
  } catch (err) {
    console.error('POP render error:', err)
    res.status(500).json({ error: err.message })
  } finally {
    if (browser) await browser.close()
  }
})

// ── SNS PNG生成 ─────────────────────────────────────────────
// POST /sns
// body: { secret, template, accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl }
app.post('/sns', async (req, res) => {
  if (req.body.secret !== RENDER_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const { template = 'clean', accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl } = req.body

  // 1080×1920 で直接レンダリング（4倍スケールで設計）
  const viewport = { width: 1080, height: 1920 }
  const html = generateSnsHtml({ template, accent, storeName, referrerReward, refereeReward, referralUrl, qrDataUrl })

  let browser
  try {
    browser = await puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    })
    const page = await browser.newPage()
    await page.setViewport({ ...viewport, deviceScaleFactor: 1 })
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 30000 })
    const png = await page.screenshot({
      type: 'png',
      clip: { x: 0, y: 0, width: viewport.width, height: viewport.height },
    })
    res.set('Content-Type', 'image/png')
    res.set('Cache-Control', 'no-store')
    res.send(png)
  } catch (err) {
    console.error('SNS render error:', err)
    res.status(500).json({ error: err.message })
  } finally {
    if (browser) await browser.close()
  }
})

app.listen(PORT, () => {
  console.log(`fanloop-renderer listening on port ${PORT}`)
})
