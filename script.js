const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-toggle__text");
const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
}
updateThemeLabel();

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    const currentTheme = body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("portfolio-theme", currentTheme);
    updateThemeLabel();
  });
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const mensagem = document.querySelector("#mensagem");

    clearErrors([nome, email, mensagem]);

    let isValid = true;

    if (!nome.value.trim()) {
      showError("nome", "Informe seu nome.");
      isValid = false;
    }

    if (!email.value.trim()) {
      showError("email", "Informe seu email.");
      isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError("email", "Digite um email valido, como usuario@dominio.com.");
      isValid = false;
    }

    if (!mensagem.value.trim()) {
      showError("mensagem", "Escreva uma mensagem.");
      isValid = false;
    }

    if (!isValid) {
      statusMessage.textContent = "Revise os campos destacados antes de enviar.";
      return;
    }

    statusMessage.textContent = "Mensagem enviada com sucesso.";
    alert("Formulario enviado com sucesso.");
    form.reset();
  });
}

function updateThemeLabel() {
  if (!themeText) {
    return;
  }

  themeText.textContent = body.classList.contains("dark")
    ? "Tema: escuro"
    : "Tema: claro";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showError(fieldName, message) {
  const field = document.querySelector(`#${fieldName}`);
  const error = document.querySelector(`[data-error-for="${fieldName}"]`);

  if (field) {
    field.classList.add("field-error");
  }

  if (error) {
    error.textContent = message;
  }
}

function clearErrors(fields) {
  fields.forEach((field) => {
    field.classList.remove("field-error");
  });

  document.querySelectorAll(".error-message").forEach((item) => {
    item.textContent = "";
  });

  statusMessage.textContent = "";
}
