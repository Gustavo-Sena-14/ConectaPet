console.log('menu.js carregado');

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    console.log('hamburguer clicado');
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
} else {
  console.warn('Menu: elementos não encontrados');
}
