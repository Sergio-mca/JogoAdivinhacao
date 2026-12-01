// 1. Gera um número aleatório entre 1 e 100.
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// 2. Define o limite de tentativas.
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;
let jogoAtivo = true;

// 3. Localiza os elementos do HTML.
const campoPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("botaoChutar");
const botaoReiniciar = document.getElementById("botaoReiniciar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// 4. Função executada ao fazer um palpite.
function chutar() {
    if (!jogoAtivo) {
        return;
    }

    // Converte o valor digitado para inteiro.
    const palpite = Number.parseInt(campoPalpite.value, 10);

    // Valida o palpite.
    if (
        campoPalpite.value.trim() === "" ||
        !Number.isInteger(palpite) ||
        palpite < 1 ||
        palpite > 100
    ) {
        mensagem.textContent =
            "Digite um número inteiro entre 1 e 100.";
        campoPalpite.focus();
        return;
    }

    // Desconta uma tentativa válida.
    tentativasRestantes--;

    // Compara o palpite com o número secreto.
    if (palpite === numeroSecreto) {
        mensagem.textContent = "Você acertou! Parabéns!";
        encerrarJogo();
    } else if (palpite < numeroSecreto) {
        mensagem.textContent =
            "O número secreto é maior. Tente novamente!";
    } else {
        mensagem.textContent =
            "O número secreto é menor. Tente novamente!";
    }

    // Atualiza o contador na página.
    tentativas.textContent =
        `Tentativas restantes: ${tentativasRestantes}`;

    // Verifica se o jogador perdeu.
    if (jogoAtivo && tentativasRestantes === 0) {
        mensagem.textContent =
            `Você perdeu! O número secreto era ${numeroSecreto}.`;
        encerrarJogo();
    }

    campoPalpite.value = "";

    if (jogoAtivo) {
        campoPalpite.focus();
    }
}

// 5. Encerra a partida.
function encerrarJogo() {
    jogoAtivo = false;
    campoPalpite.disabled = true;
    botaoChutar.disabled = true;
    botaoReiniciar.hidden = false;
}

// 6. Reinicia o jogo.
function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = maxTentativas;
    jogoAtivo = true;

    campoPalpite.disabled = false;
    campoPalpite.value = "";
    botaoChutar.disabled = false;
    botaoReiniciar.hidden = true;

    mensagem.textContent =
        "Jogo reiniciado! Faça seu primeiro palpite.";

    tentativas.textContent =
        `Tentativas restantes: ${tentativasRestantes}`;

    campoPalpite.focus();
}

// 7. Liga os botões às funções.
botaoChutar.addEventListener("click", chutar);
botaoReiniciar.addEventListener("click", reiniciarJogo);

// Permite enviar o palpite pressionando Enter.
campoPalpite.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        chutar();
    }
});