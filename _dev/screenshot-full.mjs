import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const url = process.argv[2] || 'http://localhost:3000';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
await new Promise(r => setTimeout(r, 800));

// Dismiss popup
await page.evaluate(() => {
  const allButtons = [...document.querySelectorAll('button')];
  allButtons.forEach(b => {
    const text = b.textContent.trim();
    if (text === '×' || text === 'X' || text === '✕' || b.getAttribute('aria-label') === 'Close') b.click();
  });
});
await new Promise(r => setTimeout(r, 400));

// Full page screenshot
const file = path.join(__dirname, '..', 'temporary screenshots', 'full-page.png');
await page.screenshot({ path: file, fullPage: true });
console.log(`Saved: ${file}`);

await browser.close();
