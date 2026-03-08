const formulario = document.getElementById("form-cadastro");

const campNome  = document.getElementById("nome");
const campEmail = document.getElementById("email");
const campSenha = document.getElementById("senha");

const divErro    = document.getElementById("mensagem-erro");
const divSucesso = document.getElementById("mensagem-sucesso");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const valorNome  = campNome.value.trim();
    const valorEmail = campEmail.value.trim();
    const valorSenha = campSenha.value.trim();

    divErro.style.display    = "none";
    divSucesso.style.display = "none";

    if (valorNome === "" || valorEmail === "" || valorSenha === "") {
        divErro.style.display = "block";

    } else {
        divSucesso.style.display = "block";

        campNome.value  = "";
        campEmail.value = "";
        campSenha.value = "";

    }

});