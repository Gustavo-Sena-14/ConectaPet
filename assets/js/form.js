// assets/js/form.js
// ================================
// Validação e armazenamento do formulário de cadastro
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (!form) return; // Se não houver formulário na página, sai

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Impede envio automático

    // Captura os campos
    const nome = form.querySelector("#nome");
    const email = form.querySelector("#email");
    const cpf = form.querySelector("#cpf");
    const telefone = form.querySelector("#telefone");
    const dataNascimento = form.querySelector("#nascimento");
    const cidade = form.querySelector("#cidade");
    const estado = form.querySelector("#estado");
    const tipo = form.querySelector("#tipo");

    let isValid = true;
    clearErrors(form); // Limpa mensagens anteriores

    // ================================
    // Validações simples
    // ================================
    if (!nome.value.trim()) showError(nome, "O nome é obrigatório.");
    if (!email.value.trim() || !validateEmail(email.value))
      showError(email, "E-mail inválido.");
    if (!cpf.value.trim() || !validateCPF(cpf.value))
      showError(cpf, "CPF deve conter 11 dígitos numéricos.");
    if (!telefone.value.trim() || !validateTelefone(telefone.value))
      showError(telefone, "Telefone deve conter 10 ou 11 dígitos.");
    if (!dataNascimento.value.trim())
      showError(dataNascimento, "Data de nascimento é obrigatória.");
    if (!estado.value.trim())
      showError(estado, "Selecione um estado válido.");
    if (!tipo.value.trim())
      showError(tipo, "Selecione o tipo de participação.");

    const erros = form.querySelectorAll(".error-message");
    if (erros.length > 0) isValid = false;

    // ================================
    // Se tudo estiver válido
    // ================================
    if (isValid) {
      const dados = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        cpf: cpf.value.trim(),
        telefone: telefone.value.trim(),
        nascimento: dataNascimento.value.trim(),
        cidade: cidade.value.trim(),
        estado: estado.value.trim(),
        tipo: tipo.value.trim(),
      };

      // Salva no localStorage (função do storage.js)
      if (typeof salvarCadastro === "function") {
        salvarCadastro(dados);
      }

      // Mostra feedback visual e reseta
      showSuccess("Cadastro realizado com sucesso!");
      form.reset();
    }
  });
});

// ================================
// Funções auxiliares
// ================================
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validateCPF(cpf) {
  return /^\d{11}$/.test(cpf);
}

function validateTelefone(tel) {
  return /^\d{10,11}$/.test(tel);
}

function showError(input, message) {
  const error = document.createElement("span");
  error.classList.add("error-message");
  error.textContent = message;
  input.classList.add("input-error");
  input.parentElement.appendChild(error);
}

function clearErrors(form) {
  form.querySelectorAll(".error-message").forEach((e) => e.remove());
  form.querySelectorAll(".input-error").forEach((i) =>
    i.classList.remove("input-error")
  );
}

function showSuccess(msg) {
  const toast = document.createElement("div");
  toast.classList.add("toast-success");
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
