import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

const errors = [];
const failed = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('pageerror', err => errors.push('PAGE ERROR: ' + err.message));
page.on('requestfailed', req => failed.push(req.url() + ' — ' + req.failure().errorText));

await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 15000 });
await new Promise(r => setTimeout(r, 1000));

// Check if Tailwind loaded
const tailwindLoaded = await page.evaluate(() => typeof tailwind !== 'undefined');
// Check if any stylesheet rules mention 'flex'
const hasFlexRule = await page.evaluate(() => {
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (rule.cssText && rule.cssText.includes('.flex')) return true;
      }
    } catch(e) {}
  }
  return false;
});

console.log('Tailwind global loaded:', tailwindLoaded);
console.log('Has .flex CSS rule:', hasFlexRule);
console.log('Console errors:', errors);
console.log('Failed requests:', failed);

await browser.close();
