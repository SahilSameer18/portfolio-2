// Review artifacts only. Native links and readable content work without this file.
const lifetime = new AbortController();
const { signal } = lifetime;
const chapters = [...document.querySelectorAll('main > section[id][data-theme]')];
let pendingFrame = 0;
function updateNavigation() {
  pendingFrame = 0;
  const active = chapters.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).at(-1) || chapters[0];
  if (!active) return;
  document.body.dataset.navTheme = active.dataset.theme;
  document.querySelectorAll('nav a').forEach(link => {
    const destination = new URL(link.href);
    const current = destination.pathname === location.pathname && destination.hash === `#${active.id}`;
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleNavigation() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(updateNavigation);
}
addEventListener('scroll', scheduleNavigation, { passive: true, signal });
addEventListener('resize', scheduleNavigation, { signal });
document.fonts?.ready.then(scheduleNavigation);
updateNavigation();
const menu = document.querySelector('.mobile-nav details');
if (menu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }, { signal });
  document.addEventListener('pointerdown', event => {
    if (!menu.contains(event.target)) menu.open = false;
  }, { signal });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  }, { signal });
}
document.addEventListener('focusin', event => {
  const dock = document.querySelector('.mobile-nav');
  if (!dock || dock.contains(event.target) || !dock.getClientRects().length) return;
  const bounds = event.target.getBoundingClientRect();
  if (bounds.bottom > dock.getBoundingClientRect().top - 12) {
    event.target.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
}, { signal });
if (new URLSearchParams(location.search).get('export') === 'work') document.body.dataset.export = 'work';
// Only the isolated, unchanged settled hero can report its own reserved height.
addEventListener('message', event => {
  const frame = document.querySelector('#protected-hero');
  if (event.origin !== location.origin || event.source !== frame?.contentWindow) return;
  if (event.data?.type !== 'hero-height' || !Number.isFinite(event.data.height)) return;
  if (event.data.height >= 300 && event.data.height <= 2500) frame.style.height = `${Math.ceil(event.data.height)}px`;
}, { signal });
let copyTimer;
document.querySelector('[data-copy-email]')?.addEventListener('click', async event => {
  const control = event.currentTarget;
  const status = document.querySelector('#copy-status');
  clearTimeout(copyTimer);
  control.disabled = true;
  try {
    await navigator.clipboard.writeText('sahilsameer.dev18@gmail.com');
    status.textContent = 'Email copied.';
  } catch {
    status.textContent = 'Copy unavailable. Select the visible email address or use the email link.';
  } finally {
    control.disabled = false;
    copyTimer = setTimeout(() => { status.textContent = ''; }, 5000);
  }
}, { signal });
addEventListener('pagehide', () => {
  lifetime.abort();
  cancelAnimationFrame(pendingFrame);
  clearTimeout(copyTimer);
}, { once: true });
addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
