const menu = document.getElementById('navbar-dropdown');
const button = document.getElementById('menu-button');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

button.addEventListener('click', () => {
  menu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden');
  iconClose.classList.toggle('hidden');
});

const links = menu.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
       menu.classList.add('hidden');
       iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
     });
});



document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault(); 
    const targetId = link.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (target) {
       target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


  
function toggleFAQ(id) {
  const answer = document.getElementById(`answer-${id}`);
  const icon = document.getElementById(`icon-${id}`);
  const isOpen = !answer.classList.contains('hidden');

  document.querySelectorAll('[id^="answer-"]').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('[id^="icon-"]').forEach(i => i.classList.remove('rotate-180'));

  if (!isOpen) {
    answer.classList.remove('hidden');
    icon.classList.add('rotate-180');
  }
}