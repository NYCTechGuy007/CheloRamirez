import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const url = process.argv[2] || 'http://localhost:3000';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screenshotDir = path.join(__dirname, '..', 'temporary screenshots');

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
await new Promise(r => setTimeout(r, 800));

// Dismiss any visible modal/popup by clicking X buttons
await page.evaluate(() => {
  const allButtons = [...document.querySelectorAll('button')];
  allButtons.forEach(b => {
    const text = b.textContent.trim();
    if (text === '×' || text === 'X' || text === '✕' || text === 'Close' || b.getAttribute('aria-label') === 'Close') {
      b.click();
    }
  });
});
await new Promise(r => setTimeout(r, 500));

const sections = ['hero', 'about', 'music', 'videos', 'gallery', 'events', 'contact'];

for (const id of sections) {
  await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'instant' });
  }, id);
  await new Promise(r => setTimeout(r, 300));
  const file = path.join(screenshotDir, `nodal-${id}.png`);
  await page.screenshot({ path: file });
  console.log(`Saved: ${file}`);
}

await browser.close();
