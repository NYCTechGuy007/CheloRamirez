import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 15000 });
await new Promise(r => setTimeout(r, 1000));

const info = await page.evaluate(() => {
  const socialDiv = document.querySelector('#main-nav .hidden');
  const navInner = document.querySelector('#main-nav > div');
  const hamburger = document.getElementById('hamburger');

  const cs = el => el ? window.getComputedStyle(el).display : 'NOT FOUND';
  const cl = el => el ? el.className : 'NOT FOUND';

  // Find the social icons container specifically
  const allHiddenDivs = [...document.querySelectorAll('#main-nav div')].map(d => ({
    class: d.className,
    display: window.getComputedStyle(d).display,
    childCount: d.children.length
  }));

  return {
    navInnerClass: cl(navInner),
    navInnerDisplay: cs(navInner),
    hamburgerClass: cl(hamburger),
    hamburgerDisplay: cs(hamburger),
    allNavDivs: allHiddenDivs
  };
});

console.log(JSON.stringify(info, null, 2));

await browser.close();
