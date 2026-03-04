const express = require('express');
  const puppeteer = require('puppeteer');

  const app = express();
  const PORT = process.env.PORT || 3001;
  const RENDER_SECRET = process.env.RENDER_SECRET;

  app.use(express.json({ limit: '500kb' }));

  // Health check
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Render HTML to PNG
  app.post('/render', async (req, res) => {
    const { html, width, height, secret } = req.body;

    if (secret !== RENDER_SECRET) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (!html || !width || !height) {
      return res.status(400).json({ error: 'Missing required fields:
  html, width, height' });
    }

    let browser = null;
    try {
      browser = await puppeteer.launch({
        headless: 'new',
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-gpu',
        ],
      });

      const page = await browser.newPage();

      await page.setViewport({
        width: Number(width),
        height: Number(height),
        deviceScaleFactor: 2,
      });

      await page.setContent(html, {
        waitUntil: 'networkidle0',
        timeout: 30000,
      });

      const screenshot = await page.screenshot({
        type: 'png',
        clip: { x: 0, y: 0, width: Number(width), height: Number(height)
  },
      });

      res.set('Content-Type', 'image/png');
      res.send(screenshot);
    } catch (err) {
      console.error('Render error:', err);
      res.status(500).json({ error: 'Render failed', message: err.message
   });
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  });

  app.listen(PORT, () => {
    console.log(`fanloop-renderer listening on port ${PORT}`);
  });

  他に必要なファイル:

  package.json:
  {
    "name": "fanloop-renderer",
    "version": "1.0.0",
    "description": "Puppeteer rendering service for FanLoop POP
  materials",
    "main": "index.js",
    "scripts": {
      "start": "node index.js"
    },
    "dependencies": {
      "express": "^4.18.2",
      "puppeteer": "^21.0.0"
    }
  }

  Dockerfile:
  FROM ghcr.io/puppeteer/puppeteer:21.0.0

  WORKDIR /app

  COPY package.json ./
  RUN npm install --production

  COPY index.js ./

  ENV PORT=3001
  EXPOSE 3001

  CMD ["node", "index.js"]
