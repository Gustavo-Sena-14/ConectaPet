// assets/js/storage.js

// Função para salvar dados no localStorage
function salvarCadastro(dados) {
  let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  cadastros.push(dados);
  localStorage.setItem('cadastros', JSON.stringify(cadastros));
  console.log('✅ Cadastro salvo com sucesso:', dados);
}

// Função para buscar todos os cadastros
function listarCadastros() {
  const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
  console.log('📋 Cadastros armazenados:', cadastros);
  return cadastros;
}

// Função para limpar todos os cadastros (opcional)
function limparCadastros() {
  localStorage.removeItem('cadastros');
  console.log('🧹 Cadastros removidos do armazenamento local.');
}
