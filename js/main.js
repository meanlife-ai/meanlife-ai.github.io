// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

// Approval step in the hero diagram (a sample, nothing is sent)
const flow = document.querySelector('.flow');
const approve = flow.querySelector('.approve');
const gateText = flow.querySelector('.gate-text');
approve.hidden = false;
approve.addEventListener('click', () => {
  const done = flow.classList.toggle('done');
  gateText.textContent = done
    ? 'Approved. You send the reply yourself.'
    : 'The workflow stops here and waits.';
  approve.textContent = done ? 'Start again' : 'Approve this sample';
});

// Studio screen viewer
const img = document.getElementById('studio-img');
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
  const src = `assets/img/${tab.dataset.img}.webp`;
  img.src = src;
  img.alt = tab.dataset.alt;
  img.closest('a').href = src;
}));

// Keep section headings clear of the sticky bar, also when text is enlarged
const bar = document.querySelector('.top');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--bar', `${bar.offsetHeight}px`);
}).observe(bar);

// Full-screen certificate. Without JavaScript the links open the image itself.
const certView = document.getElementById('certificate-view');
document.querySelectorAll('[data-certificate]').forEach((link) => link.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || !certView.showModal) return;
  e.preventDefault();
  certView.showModal();
}));
certView.querySelector('button').addEventListener('click', () => certView.close());
