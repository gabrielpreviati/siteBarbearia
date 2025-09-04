// =========================
// MENU MOBILE
// =========================
const mobileMenu = document.getElementById("mobileMenu");
const menu = document.getElementById("menu");

mobileMenu.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Fechar menu ao clicar em link
document.querySelectorAll("#menu a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

// =========================
// FORMULÁRIO DE CONTATO
// =========================
const form = document.querySelector(".contact-form form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Evita recarregar a página

  // Pega os valores
  const nome = form.querySelector('input[placeholder="Seu nome"]').value.trim();
  const email = form.querySelector('input[placeholder="Seu email"]').value.trim();
  const telefone = form.querySelector('input[placeholder="Seu telefone"]').value.trim();
  const servico = form.querySelector('input[placeholder="Serviço desejado"]').value.trim();
  const mensagem = form.querySelector("textarea").value.trim();

  // Validação simples
  if (!nome || !email || !telefone || !servico || !mensagem) {
    alert("Por favor, preencha todos os campos!");
    return;
  }

  // Simulação de envio
  alert(`Obrigado ${nome}! Seu pedido de agendamento foi enviado com sucesso.`);

  // Limpar campos
  form.reset();
});

// =========================
// EFEITO DE SCROLL SUAVE
// =========================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const alvo = document.querySelector(this.getAttribute("href"));
    if (alvo) {
      alvo.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});