// Keep the journal page's native controls and play one clip at a time.
let current = null;
document.addEventListener('play', event => {
  if (!(event.target instanceof HTMLAudioElement)) return;
  if (current && current !== event.target) current.pause();
  current = event.target;
}, true);
window.addEventListener('pagehide', () => current?.pause());
