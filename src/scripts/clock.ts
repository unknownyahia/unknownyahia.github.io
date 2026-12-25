/** Sets the watch: Qatar’s time, a new code every 30 seconds, and the second at which the turning parts begin. */
const HALF_MINUTE = 30_000;
const qatar = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit' });
const code = (now: number) =>
  String((Math.imul(Math.floor(now / HALF_MINUTE), 2654435761) >>> 3) % 1_000_000).padStart(6, '0').replace(/^.../, '$& ');

/** Puts the digits on a dial. Whoever has the page read aloud hears them after its name. */
function show(digits: Element, text: string) {
  digits.textContent = text;
  const link = digits.closest<HTMLElement>('[data-name-of]');
  link?.setAttribute('aria-label', `${link.dataset['nameOf']} ${text}`);
}

let timer = 0;
function set() {
  const now = Date.now();
  for (const digits of document.querySelectorAll('[data-clock]')) show(digits, qatar.format(now));
  for (const digits of document.querySelectorAll('[data-code]')) show(digits, code(now));
  clearTimeout(timer);
  timer = window.setTimeout(set, HALF_MINUTE - (now % HALF_MINUTE));
}

/** An animation that began earlier is in the middle of its turn now. */
function start() {
  const since = Date.now() - Number(document.timeline.currentTime ?? 0);
  document.documentElement.style.setProperty('--minute', `${-(since % 60_000) / 1000}s`);
  document.documentElement.style.setProperty('--half-minute', `${-(since % HALF_MINUTE) / 1000}s`);
  set();
}

start();

// Once, when somebody opens the site: the bead runs from the top to the second, as when a watch is set.
const bead = document.querySelector('.second circle');
if (bead && !document.referrer.startsWith(location.origin) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const angle = ((Date.now() / 1000) % 60) * 6;
  bead.animate({ transform: [`rotate(${-angle}deg)`, 'rotate(0deg)'] }, { duration: 700 + angle * 3, easing: 'cubic-bezier(.35, 0, .15, 1)' });
}

// After a sleep of the computer, or a visit to another tab, the watch is set again.
document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
addEventListener('pageshow', (event) => { if (event.persisted) start(); });
