const express = require("express");
  const puppeteer = require("puppeteer");

  const app = express();
  const PORT = process.env.PORT || 3001;
  const RENDER_SECRET = process.env.RENDER_SECRET;

  app.use(express.json({ limit: "500kb" }));

  app.get("/health", function(_req, res) {
    res.json({ status: "ok" });
  });

  app.post("/render", async function(req, res) {
    var html = req.body.html;
    var width = req.body.width;
    var height = req.body.height;
    var secret = req.body.secret;

    if (secret !== RENDER_SECRET) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!html || !width || !height) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    var browser = null;
    try {
      browser = await puppeteer.launch({
        headless: "new",
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu"
        ]
      });

      var page = await browser.newPage();

      await page.setViewport({
        width: Number(width),
        height: Number(height),
        deviceScaleFactor: 2
      });

      await page.setContent(html, {
        waitUntil: "networkidle0",
        timeout: 30000
      });

      var screenshot = await page.screenshot({
        type: "png",
        clip: { x: 0, y: 0, width: Number(width), height: Number(height)
  }
      });

      res.set("Content-Type", "image/png");
      res.send(screenshot);
    } catch (err) {
      console.error("Render error:", err);
      res.status(500).json({ error: "Render failed", message: err.message
   });
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  });

  app.listen(PORT, function() {
    console.log("fanloop-renderer listening on port " + PORT);
  });
