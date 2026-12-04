
/* =================================
   PROJETOS COM AFETO
   JAVASCRIPT
================================= */

// CONFIGURAÇÃO DO CONTATO
// Coloque aqui o e-mail verdadeiro da empresa.

const EMAIL_CONTATO = "";

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const aberto = navMenu.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu"
  );
});

// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// ANIMAÇÕES AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entradas, observador) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  elementos.forEach(elemento => {
    observer.observe(elemento);
  });
} else {
  elementos.forEach(elemento => {
    elemento.classList.add("visible");
  });
}

// FORMULÁRIO DE CONTATO

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const nome = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const assunto = document.getElementById("subject").value.trim();
  const mensagem = document.getElementById("message").value.trim();

  if (!EMAIL_CONTATO || !EMAIL_CONTATO.includes("@")) {
    formStatus.textContent =
      "O formulário está pronto! Configure o e-mail da empresa no arquivo script.js para receber mensagens.";

    return;
  }

  const corpo = [
    `Nome: ${nome}`,
    `E-mail: ${email}`,
    "",
    "Mensagem:",
    mensagem
  ].join("\n");

  const mailto = new URL("mailto:" + EMAIL_CONTATO);

  mailto.searchParams.set("subject", assunto);
  mailto.searchParams.set("body", corpo);

  formStatus.textContent =
    "Abrindo seu aplicativo de e-mail...";

  window.location.href = mailto.toString();
});
