
// =================================
// MENU RESPONSIVO
// =================================

const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {

    menuButton.addEventListener("click", () => {

        navbar.classList.toggle("open");

        const aberto = navbar.classList.contains("open");

        menuButton.setAttribute("aria-expanded", aberto);

        menuButton.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

        menuButton.textContent = aberto ? "✕" : "☰";

    });

}

// =================================
// FORMULÁRIO DE CONTATO
// =================================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const mensagem = document.querySelector("#form-message");

        mensagem.textContent =
            "Formulário demonstrativo. Em breve conectaremos o envio de mensagens.";

        mensagem.style.color = "#a65d42";

    });

}
