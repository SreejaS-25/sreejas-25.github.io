const button = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  button.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') === 'true';
  if (open) closeMenu();
  else { button.setAttribute('aria-expanded', 'true'); navigation.classList.add('open'); }
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeMenu(); button.focus(); }
});
window.addEventListener('resize', () => { if(window.innerWidth > 800) closeMenu(); });
