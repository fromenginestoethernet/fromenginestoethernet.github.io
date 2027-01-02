// Phones only: Marc's photo, the rev bar and the icon tabs at the bottom. The phone styles are in style.css.
(() => {
  const header = document.querySelector('header');
  const links = [...header.querySelectorAll('nav a')];
  const names = ['Home', 'About', 'Certs', 'Fun Zone', 'Say Hi'];
  const icons = [
    '<path d="M3 11L12 4L21 11V20H14V14H10V20H3Z"/>',
    '<circle cx="12" cy="8" r="4"/><path d="M4 21C4 16 8 14 12 14S20 16 20 21"/>',
    '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22L12 19L17 22L15.5 14"/>',
    '', // Fun Zone uses the same checkered flags as the desktop menu
    '<path d="M3 5H21V17H11L6 21V17H3Z"/>'];
  links.forEach((a, i) => {
    const icon = icons[i] ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[i]}</svg>` : '<img class="icon" src="images/flags.svg" alt="" style="width:40px">';
    a.innerHTML = `${icon}<span class="long">${a.textContent}</span><span class="short">${names[i]}</span>`;
  });
  header.insertAdjacentHTML('beforeend', `<a class="me" href="index.html" aria-hidden="true" tabindex="-1"></a><div class="rev" aria-hidden="true">${'<i></i>'.repeat(24)}</div>`);
  header.classList.add('dash');

  // The revs climb from tab to tab and hit redline on Say Hi
  const lights = [...header.querySelectorAll('.rev i')];
  const goal = [4, 9, 14, 19, 24][links.findIndex(a => a.hasAttribute('aria-current'))] ?? 4;
  let now = 0;
  try { now = Number(sessionStorage.getItem('revs')) || 0; sessionStorage.setItem('revs', goal); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) now = goal;
  const paint = () => lights.forEach((light, i) => light.classList.toggle('on', i < now));
  paint();
  const timer = setInterval(() => {
    if (now === goal) return clearInterval(timer);
    now += Math.sign(goal - now);
    paint();
  }, 55);
})();
