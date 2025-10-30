// assets/js/router.js
// Sistema simples de rotas (SPA) para o ConectaPet

// Torna o objeto Router acessível globalmente
window.Router = {
  // Define as rotas da aplicação
  routes: {
    '/inicio': 'index.html',
    '/projetos': 'pages/projetos.html',
    '/cadastro': 'pages/cadastro.html'
  },

  // Inicializa o sistema de rotas
  start() {
    window.addEventListener('hashchange', () => this.loadPage());
    this.loadPage(); // carrega a rota atual ao iniciar
  },

  // Carrega o conteúdo da rota
  async loadPage() {
    const path = location.hash.replace('#', '') || '/inicio';
    const route = this.routes[path] || this.routes['/inicio'];

    try {
      const response = await fetch(route);
      const html = await response.text();
      const app = document.getElementById('app');

      if (app) {
        app.innerHTML = html;
      } else {
        console.error('Elemento #app não encontrado.');
      }
    } catch (error) {
      console.error('Erro ao carregar rota:', error);
      document.getElementById('app').innerHTML = `
        <p style="color:red; text-align:center;">Erro ao carregar a página.</p>
      `;
    }
  }
};
