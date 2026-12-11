// ---- Settings: edit these, then run ./scripts/publish-site.sh ----
const CONFIG = {
  // Turn on once the app is live on Google Play (until then the button says "Coming soon").
  playStoreLive: false,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.oanlabs.glidepad',
  // Your Buy Me a Coffee / Ko-fi page. Empty = the tip link is hidden.
  tipUrl: '',
  // Where the desktop helpers are downloaded from (GitHub Releases of the public repo).
  releases: 'https://github.com/oan001/glidepad/releases',
};
// -------------------------------------------------------------------

const latest = (file) => `${CONFIG.releases}/latest/download/${file}`;
const FILES = {
  mac: latest('Glidepad-Helper-macOS.zip'),
  winX64: latest('Glidepad-Helper-Windows-x64.exe'),
  winArm: latest('Glidepad-Helper-Windows-ARM64.exe'),
};

function detectOs() {
  const p = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (p.includes('mac')) return 'mac';
  if (p.includes('win')) return 'windows';
  return 'other';
}

document.addEventListener('DOMContentLoaded', () => {
  for (const el of document.querySelectorAll('[data-file]')) {
    el.href = FILES[el.dataset.file];
  }
  for (const el of document.querySelectorAll('[data-releases]')) {
    el.href = CONFIG.releases;
  }

  // Google Play buttons.
  for (const el of document.querySelectorAll('[data-play]')) {
    if (CONFIG.playStoreLive) {
      el.href = CONFIG.playStoreUrl;
    } else {
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
      const small = el.querySelector('small');
      if (small) small.textContent = 'Coming soon on';
    }
  }

  // Tip links.
  for (const el of document.querySelectorAll('[data-tip]')) {
    if (CONFIG.tipUrl) el.href = CONFIG.tipUrl;
    else el.hidden = true;
  }
  for (const el of document.querySelectorAll('[data-tip-only]')) {
    el.hidden = !CONFIG.tipUrl;
  }

  // Highlight the right download for this visitor.
  const os = detectOs();
  const card = document.querySelector(`[data-os-card="${os}"]`);
  if (card) card.classList.add('recommended');
  const hero = document.querySelector('#hero-desktop');
  if (hero && (os === 'mac' || os === 'windows')) {
    hero.dataset.file = os === 'mac' ? 'mac' : 'winX64';
    hero.href = FILES[hero.dataset.file];
    hero.querySelector('strong').textContent =
      os === 'mac' ? 'Download for Mac' : 'Download for Windows';
  }
  const yr = document.querySelector('#year');
  if (yr) yr.textContent = new Date().getFullYear();
});
