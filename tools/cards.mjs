/**
 * Draws what the site cannot draw while it is built: the pictures that stand for a page where its link is shared
 * (public/cards) and the icons made from public/favicon.svg. Run it after a name, a colour or a dial has changed:
 *
 *   npm run build && npm run cards
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { serve } from './serve.mjs';

const WIDE = 1200;
const HIGH = 630;
const server = await serve(4399);
const browser = await chromium.launch();
// The cards need styles of their own, which the rules of the site would refuse.
const page = await browser.newPage({ viewport: { width: WIDE, height: HIGH }, bypassCSP: true, reducedMotion: 'reduce' });
mkdirSync('public/cards', { recursive: true });

const STYLE = `
  html { font-size: 16px !important; }
  body { display: block !important; }
  .card { position: relative; width: ${WIDE}px; height: ${HIGH}px; overflow: hidden; }
  .card > picture img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 100%; }
  .card h1 { position: absolute; left: 64px; top: 56px; margin: 0; line-height: .9; font-weight: 600; letter-spacing: -.045em; }
  .card p { position: absolute; left: 64px; bottom: 56px; margin: 0; font-size: 33px; line-height: 1.28; text-wrap: balance; }
  .card .watch, .card .seal { position: absolute; }`;

const draw = async (address, card, build) => {
  await page.goto(`http://localhost:4399${address}`);
  await page.addStyleTag({ content: STYLE });
  await page.evaluate(build, card);
  await page.evaluate(async () => { await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); await document.fonts.ready; });
  await page.locator('.card').screenshot({ path: `public/cards/${card}.png` });
};

await draw('/', 'home', () => {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.ground = 'silver';
  const name = document.createElement('h1');
  name.innerHTML = 'Yahia<br>Zagad';
  name.style.fontSize = '150px';
  const line = document.createElement('p');
  line.textContent = document.querySelector('.says').textContent;
  line.style.width = '400px';
  const watch = document.querySelector('.watch');
  watch.querySelector('[data-clock]').textContent = '10:15';
  watch.querySelector('[data-code]').textContent = '685 414';
  watch.style.cssText = 'width:760px;left:500px;top:-65px';
  watch.querySelector('.second').style.transform = 'rotate(312deg)';
  card.append(name, line, watch);
  document.body.replaceChildren(card);
});

const projects = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/\/projects\/([a-z]+)\//g)].map((found) => found[1]);
for (const id of projects) {
  await draw(`/projects/${id}/`, id, (project) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.ground = project;
    const name = document.createElement('h1');
    const text = document.querySelector('h1').textContent;
    name.innerHTML = text.replace(' ', '<br>');
    name.style.fontSize = text.includes(' ') ? '150px' : text.length > 8 ? '160px' : '190px';
    if (project === 'khalil') name.style.letterSpacing = '.03em';
    const about = document.createElement('p');
    about.textContent = document.querySelector('meta[name=description]').content;
    about.style.width = '640px';
    const seal = document.querySelector('.seal');
    const small = project === 'clearplate' || project === 'mingrove';
    seal.style.cssText = `width:${small ? 390 : 430}px;height:auto;right:48px;bottom:40px`;
    for (const el of seal.querySelectorAll('[data-clock]')) el.textContent = '10:15';
    for (const el of seal.querySelectorAll('[data-code]')) el.textContent = '685 414';
    const behind = document.querySelector('.behind picture');
    // Up there the sky is dark enough for white words.
    if (behind) {
      card.append(behind);
      about.textContent = `${about.textContent.split('. ')[0]}.`;
      about.style.cssText = 'width:560px;top:262px;bottom:auto';
    }
    card.append(name, about, seal);
    document.body.replaceChildren(card);
  });
}

// Icons: one for the start screen of a phone, and one small picture in the old format that some programs still ask for.
const icon = readFileSync('public/favicon.svg', 'utf8');
const picture = async (size, ground) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0;background:${ground ?? 'transparent'}}svg{display:block;width:100vw;height:100vh;${ground ? 'transform:scale(.86)' : ''}}</style>${icon}`);
  return page.screenshot({ omitBackground: !ground });
};
writeFileSync('public/apple-touch-icon.png', await picture(180, '#d7dcde'));
const png = await picture(32);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head.writeUInt8(32, 6); head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, png]));

await browser.close();
server.close();
console.log(`Drew ${projects.length + 1} cards and 2 icons.`);
