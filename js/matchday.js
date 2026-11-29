// Set data-swing-src on the player only when a matching transparent clip is available.
const hero = document.querySelector('.matchday');
const nav = document.querySelector('.site-nav');
new ResizeObserver(() => hero.style.setProperty('--matchday-nav', nav.offsetHeight + 'px')).observe(nav);
const player = hero.querySelector('.matchday-player');
if (player.dataset.swingSrc) {
  const clip = document.createElement('video');
  clip.src = player.dataset.swingSrc;
  clip.muted = true;
  clip.playsInline = true;
  clip.preload = 'none';
  player.tabIndex = 0;
  player.setAttribute('role', 'button');
  player.setAttribute('aria-label', 'Play cricket swing');
  const still = player.querySelector('img');
  function reset() { clip.remove(); still.style.visibility = ''; }
  function playSwing() {
    if (clip.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    player.append(clip);
    clip.currentTime = 0;
    clip.play().catch(reset);
  }
  clip.addEventListener('playing', () => { still.style.visibility = 'hidden'; });
  clip.addEventListener('ended', reset);
  clip.addEventListener('error', reset);
  player.addEventListener('click', playSwing);
  player.addEventListener('keydown', event => {
    if (['Enter', ' '].includes(event.key)) { event.preventDefault(); playSwing(); }
  });
}
