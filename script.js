let numeroSecreto = Math.floor(Math.random() * 50) + 1;
let chances = 3;
let jogoAtivo = true;

function verificar() {
  if (!jogoAtivo) return;

  const palpiteInput = document.getElementById("palpite");
  const palpite = Number(palpiteInput.value);
  const mensagem = document.getElementById("mensagem");

  mensagem.className = "msg";

  // Validação
  if (palpite < 1 || palpite > 50 || isNaN(palpite)) {
    mensagem.innerText = "⚠️ Digite um número entre 1 e 50";
    return;
  }

  // Desconta tentativa
  chances--;
  document.getElementById("tentativas").innerText = chances;

  // SE ACERTAR (em qualquer tentativa)
  if (palpite === numeroSecreto) {
    mensagem.innerText = "🎉 Parabéns! Você acertou o número!";
    mensagem.classList.add("acerto");
    jogoAtivo = false;
    return;
  }

  // SE FOR A ÚLTIMA TENTATIVA E ERROU
  if (chances === 0) {
    mensagem.innerText = "❌ Game Over! Você errou. O número era " + numeroSecreto;
    jogoAtivo = false;
    return;
  }

  // SOMENTE SE AINDA HOUVER TENTATIVAS (1ª ou 2ª)
  const diferenca = Math.abs(palpite - numeroSecreto);

  if (diferenca <= 5) {
    mensagem.innerText = "🔥 Tá quente!";
    mensagem.classList.add("quente");
  } else {
    mensagem.innerText = "❄️ Tá frio!";
    mensagem.classList.add("frio");
  }

  palpiteInput.value = "";
}

// ENTER
document.getElementById("palpite").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    verificar();
  }
});
