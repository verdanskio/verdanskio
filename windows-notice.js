(() => {
  'use strict';
  const notice = document.getElementById('windows-version-notice');
  const keepPlaying = document.getElementById('continue-browser');
  if (!notice || !keepPlaying) return;
  keepPlaying.addEventListener('click', () => {
    if (typeof notice.close === 'function') notice.close();
    else notice.removeAttribute('open');
  });
  notice.addEventListener('close', () => {
    const intro = document.getElementById('intro');
    const target = intro && !intro.classList.contains('hidden')
      ? document.getElementById('username') : document.getElementById('canvas');
    if (target) target.focus({preventScroll: true});
  });
  if (typeof notice.showModal === 'function') notice.showModal();
  else notice.setAttribute('open', '');
})();
