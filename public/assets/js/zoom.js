/* Click (or press Enter on) a project image to see it larger.
   Uses a native <dialog>: Esc closes it, focus goes back to the image,
   and the left and right arrow keys move between the images on the page. */
(function () {
  var imgs = Array.prototype.filter.call(
    document.querySelectorAll('.cs-hero img, .cs-body img'),
    function (img) { return !img.closest('a') && !img.closest('.cs-next'); }
  );
  if (!imgs.length || typeof HTMLDialogElement === 'undefined') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'zoom';
  dlg.setAttribute('aria-label', 'Enlarged image');
  dlg.innerHTML =
    '<button type="button" class="zoom-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="zoom-prev" aria-label="Previous image">&#8592;</button>' +
    '<button type="button" class="zoom-next" aria-label="Next image">&#8594;</button>' +
    '<figure class="zoom-fig"><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(dlg);

  var big = dlg.querySelector('.zoom-fig img');
  var cap = dlg.querySelector('figcaption');
  var prev = dlg.querySelector('.zoom-prev');
  var next = dlg.querySelector('.zoom-next');
  var current = 0;

  function show(i) {
    current = (i + imgs.length) % imgs.length;
    var img = imgs[current];
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    var fig = img.closest('figure');
    var c = fig && fig.querySelector('figcaption');
    cap.textContent = (c && c.textContent.trim()) || img.alt || '';
    var many = imgs.length > 1;
    prev.hidden = next.hidden = !many;
  }

  function open(i) {
    show(i);
    if (!dlg.open) dlg.showModal();
  }

  imgs.forEach(function (img, i) {
    img.classList.add('zoomable');
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-haspopup', 'dialog');
    img.setAttribute('aria-label', 'Enlarge image' + (img.alt ? ': ' + img.alt : ''));
    img.addEventListener('click', function () { open(i); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  dlg.querySelector('.zoom-close').addEventListener('click', function () { dlg.close(); });
  prev.addEventListener('click', function () { show(current - 1); });
  next.addEventListener('click', function () { show(current + 1); });
  // A click on the dark area around the picture closes it
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });
  dlg.addEventListener('close', function () { big.removeAttribute('src'); });
})();
