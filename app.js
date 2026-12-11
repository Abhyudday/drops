const form = document.querySelector('#link-form');
const input = document.querySelector('#post-url');
const message = document.querySelector('#link-error');
const dialog = document.querySelector('#follow-dialog');
const linkStep = document.querySelector('#link-step');
const followStep = document.querySelector('#follow-step');
const confirmFollow = document.querySelector('#confirm-follow');
const sessionKey = 'abhyuddayy-builder-pack-unlocked';

function showMessage(text, invalid = false) {
  message.textContent = text;
  message.hidden = !text;
  input.setAttribute('aria-invalid', String(invalid));
}

function isProfilePost(value) {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`);
    const allowedHosts = ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com'];
    return ['https:', 'http:'].includes(url.protocol)
      && !url.username && !url.password && !url.port
      && allowedHosts.includes(url.hostname)
      && /^\/abhyuddayy\/status\/\d+\/?$/i.test(url.pathname);
  } catch {
    return false;
  }
}

input.addEventListener('input', () => showMessage(''));
document.querySelector('#paste').addEventListener('click', async () => {
  try {
    const clipboard = (await navigator.clipboard.readText()).trim();
    if (clipboard) {
      input.value = clipboard;
      showMessage('');
    } else {
      showMessage('Copy a post link on X, then paste it here.');
    }
  } catch {
    showMessage('Use your keyboard or press and hold the field to paste.');
  }
  input.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!isProfilePost(input.value.trim())) {
    showMessage('Paste a post link from @abhyuddayy to continue.', true);
    input.focus();
    return;
  }
  showMessage('');
  linkStep.removeAttribute('aria-current');
  linkStep.classList.add('complete');
  followStep.setAttribute('aria-current', 'step');
  dialog.showModal();
});

dialog.addEventListener('close', () => {
  linkStep.setAttribute('aria-current', 'step');
  linkStep.classList.remove('complete');
  followStep.removeAttribute('aria-current');
});

function showPack(focusHeading = false) {
  document.querySelector('#gate').hidden = true;
  document.querySelector('#unlocked').hidden = false;
  document.querySelector('#pack-details').hidden = false;
  if (focusHeading) document.querySelector('#unlock-heading').focus();
}

document.querySelector('#follow-link').addEventListener('click', () => {
  confirmFollow.disabled = false;
});

confirmFollow.addEventListener('click', () => {
  try {
    sessionStorage.setItem(sessionKey, '1');
  } catch {
    // The download is still available when browser storage is disabled.
  }
  dialog.close();
  showPack(true);
});

try {
  if (sessionStorage.getItem(sessionKey) === '1') showPack();
} catch {
  // Start at the link form when browser storage is disabled.
}

const heroVideo = document.querySelector('#hero-video');
const videoToggle = document.querySelector('.video-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function playHeroVideo() {
  heroVideo.play().catch(() => {
    // The poster stays visible if the browser blocks playback.
  });
}

heroVideo.addEventListener('play', () => {
  videoToggle.setAttribute('aria-label', 'Pause animation');
});
heroVideo.addEventListener('pause', () => {
  videoToggle.setAttribute('aria-label', 'Play animation');
});
videoToggle.addEventListener('click', () => {
  if (heroVideo.paused) playHeroVideo();
  else heroVideo.pause();
});
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) heroVideo.pause();
});
videoToggle.hidden = false;
if (!reducedMotion.matches) playHeroVideo();
