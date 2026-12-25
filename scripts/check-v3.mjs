import { chromium } from 'playwright';
import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

async function waitForServer(url, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      await new Promise((resolve, reject) => {
        http.get(url, (res) => {
          if (res.statusCode === 200) resolve(true);
          else reject(new Error(`Status ${res.statusCode}`));
        }).on('error', reject);
      });
      return;
    } catch {
      await new Promise(r => setTimeout(r, 500));
    }
  }
  throw new Error('Server did not start in time');
}

async function run() {
  fs.mkdirSync('screenshots', { recursive: true });

  // Start vite preview or dev server
  const server = spawn('npx', ['vite', 'preview', '--port', '4173'], {
    cwd: 'D:/bt-designer',
    shell: true,
    stdio: 'ignore'
  });

  try {
    console.log('Waiting for preview server...');
    await waitForServer('http://localhost:4173');
    console.log('Server is up!');

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    // 1. Collections Light
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('http://localhost:4173/collections');
    await page.waitForTimeout(1000);
    // Ensure light theme
    await page.evaluate(() => {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('bt-theme', 'light');
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/collections-light.png', fullPage: true });

    // 2. Collections Dark
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
      localStorage.setItem('bt-theme', 'dark');
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'screenshots/collections-dark.png', fullPage: true });

    // 3. Category 390px (Mobile)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://localhost:4173/collections?category=blazer');
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'screenshots/category-390.png', fullPage: true });

    // Measure columns and card heights
    const metrics = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.grid-cols-3 > div'));
      if (cards.length === 0) return { error: 'No cards found' };
      const firstRowCards = cards.slice(0, 3);
      const xs = firstRowCards.map(c => c.getBoundingClientRect().x);
      const heights = cards.map(c => c.getBoundingClientRect().height);
      const distinctXs = new Set(xs).size;
      const heightDiff = Math.max(...heights) - Math.min(...heights);
      return { distinctXs, heightDiff, cardCount: cards.length };
    });
    console.log('Category Grid Metrics:', metrics);

    // 4. Style Panel Desktop
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('http://localhost:4173/');
    await page.waitForTimeout(1000);
    // Click style panel button
    const styleBtn = await page.$('button[aria-label="Open style options"]');
    if (styleBtn) {
      await styleBtn.click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: 'screenshots/style-panel-desktop.png', fullPage: true });
    }

    // 5. Back flow test
    await page.goto('http://localhost:4173/collections?category=blazer');
    await page.waitForTimeout(500);
    const backBtn = await page.$('button:has-text("Back")');
    if (backBtn) {
      await backBtn.click();
      await page.waitForTimeout(500);
      console.log('Current URL after Back click:', page.url());
    }

    // 6. Broken images check
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs.filter(img => img.naturalWidth === 0 && !img.src.includes('placeholder')).length;
    });
    console.log('Broken images count (naturalWidth 0):', brokenImages);

    // 7. No horizontal overflow check
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    console.log('Horizontal overflow:', hasOverflow);

    await browser.close();
  } finally {
    server.kill();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
