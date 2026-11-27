let pontos = 0;

const btnLanche = document.getElementById("btn-lanche");
const btnBrincar = document.getElementById("btn-brincar");
const btnRecomecar = document.getElementById("btn-recomecar");
const textoPontuacao = document.getElementById("pontuacao");
const textoMensagem = document.getElementById("mensagem");

function atualizarJogo() {
    textoPontuacao.textContent = "Pontos: " + pontos;

    if (pontos >= 5) {
        textoMensagem.textContent = "🎉 Seu bichinho está feliz!";
        btnLanche.disabled = true;
        btnBrincar.disabled = true;
    }
}

btnLanche.addEventListener("click", function() {
    pontos += 1;
    atualizarJogo();
});

btnBrincar.addEventListener("click", function() {
    pontos += 2;
    atualizarJogo();
});

btnRecomecar.addEventListener("click", function() {
    pontos = 0;
    textoPontuacao.textContent = "Pontos: 0";
    textoMensagem.textContent = "";
    btnLanche.disabled = false;
    btnBrincar.disabled = false;
});
