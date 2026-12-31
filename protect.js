// Blocks right click and drag on Marc's own photos. Links, text and badges work as usual.
(() => {
  const photo = 'img[src^="images/"][src$=".jpg"]';
  const block = e => { if (e.target.closest?.(photo)) e.preventDefault(); };
  document.addEventListener('contextmenu', block);
  document.addEventListener('dragstart', block);
  document.querySelectorAll(photo).forEach(img => { img.style.webkitTouchCallout = 'none'; });
})();
