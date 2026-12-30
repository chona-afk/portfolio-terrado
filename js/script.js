const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('#menu-btn');
const links = menu.querySelectorAll('a');

// Mobile menu
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
links.forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
}));

// Highlight the section being viewed
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach(s => observer.observe(s));

// Certificate viewer
const viewer = document.querySelector('#viewer');
const viewerImg = document.querySelector('#viewer-img');
document.querySelectorAll('.cert').forEach(card => card.addEventListener('click', () => {
  viewerImg.src = card.dataset.src;
  viewerImg.alt = card.querySelector('img').alt;
  viewer.showModal();
}));
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());

// Contact form opens a pre-filled email
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent('Portfolio message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message'));
  window.location.href = `mailto:chonadel.terrado@carsu.edu.ph?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
