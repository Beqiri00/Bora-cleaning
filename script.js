const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    'Përshëndetje BORA! Dua të kërkoj ofertë për pastrim.',
    'Emri: ' + data.get('name'),
    'Telefoni: ' + data.get('phone'),
    'Shërbimi: ' + data.get('service'),
    'Mesazhi: ' + (data.get('message') || 'Nuk ka mesazh shtesë.')
  ].join('\n');
  window.open('https://wa.me/38349196530?text=' + encodeURIComponent(message), '_blank', 'noopener');
});