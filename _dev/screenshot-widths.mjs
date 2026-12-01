import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const url = process.argv[2] || 'http://localhost:3000';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, '..', 'temporary screenshots');

const widths = [1024, 1200, 1280, 1366, 1440];

const browser = await puppeteer.launch({ headless: true });

for (const w of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 800 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
  await new Promise(r => setTimeout(r, 1200));
  // dismiss popup if shown
  await page.evaluate(() => {
    document.querySelectorAll('button').forEach(b => {
      if (b.textContent.trim() === '×') b.click();
    });
  });
  await new Promise(r => setTimeout(r, 300));
  const file = path.join(dir, `nav-${w}.png`);
  await page.screenshot({ path: file });
  console.log(`Saved nav-${w}.png`);
  await page.close();
}

await browser.close();
