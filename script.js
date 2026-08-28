const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");
const mensagemSucesso = document.getElementById("mensagem-sucesso");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    mensagemSucesso.textContent =
    "Cadastro enviado com sucesso! Em breve entraremos em contato.";

    console.log("Nome:", nome.value);
    console.log("Email:", email.value);
    console.log("Mensagem:", mensagem.value);
});