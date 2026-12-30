// Caption language of the film. To add a language: put film-xx.mp4 and film-xx.jpg in img, and one more link in .langs
for (const row of document.querySelectorAll('.langs')) {
  const film = row.parentElement.querySelector('video');
  row.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const at = film.currentTime, playing = !film.paused;
    for (const x of row.children) x.toggleAttribute('aria-current', x === a);
    a.setAttribute('aria-current', 'true');
    film.poster = a.dataset.poster;
    film.src = a.href;
    if (at) film.addEventListener('loadedmetadata', () => { film.currentTime = at; if (playing) film.play().catch(() => {}); }, { once: true });
    if (at) film.preload = 'metadata';
  });
}
