// CONFIGURAÇÕES MESTRE
const TOTAL_TIME = 30000; // 30 segundos de jornada total
const API_PULSE_INTERVAL = 5000; // Pulso de sincronia a cada 5s

const messages = [
  "Essa é a oferta mais procurada do momento",
  "Fique nessa tela pra aproveitar essa chance",
  "Tem uma condição especial te esperando",
];
const cards = [
  "./assets/tabela-jogo-1.png",
  "./assets/tabela-jogo-2.png",
  "./assets/tabela-jogo-3.png",
];
const finalMessage = "Pronto! Agora é a sua vez";

const statusText = document.getElementById("status-message");
const progressBar = document.getElementById("progress-bar");
const queueCount = document.getElementById("queue-count");
const cardContainer = document.getElementById("card-container");

// Variáveis de Controle
let elapsedTime = 0;
const totalInitialPosition = 13935;
let currentMsgIdx = 1;
let currentCardIdx = 0;

/**
 * Rotação dos Cards (Vertical conforme seu CSS atualizado)
 */
function rotateCards() {
  const oldImage = cardContainer.querySelector(".match-image");
  if (oldImage) {
    oldImage.classList.replace("active", "exit-left");
    setTimeout(() => oldImage.remove(), 800);
  }

  const newImage = document.createElement("img");
  newImage.src = cards[currentCardIdx];
  newImage.className = "match-image enter-right";
  newImage.alt = "Jogos do Dia";
  cardContainer.appendChild(newImage);

  setTimeout(() => {
    newImage.classList.remove("enter-right");
    newImage.classList.add("active");
  }, 50);

  currentCardIdx = (currentCardIdx + 1) % cards.length;
}

/**
 * Rotação das Frases de Status
 */
function rotateStatus(isFinal = false) {
  statusText.classList.add("exit");

  setTimeout(() => {
    if (isFinal) {
      statusText.innerText = finalMessage;
      statusText.style.color = "#666666";
      statusText.style.fontWeight = "500";
    } else {
      statusText.innerText = messages[currentMsgIdx];
      currentMsgIdx = (currentMsgIdx + 1) % messages.length;
    }

    statusText.classList.remove("exit");
    statusText.classList.add("enter");
    setTimeout(() => statusText.classList.remove("enter"), 50);
  }, 600);
}

/**
 * INTERVALO MESTRE SINCRONIZADO
 */
const syncInterval = setInterval(() => {
  elapsedTime += API_PULSE_INTERVAL;

  // 1. Cálculo do Progresso (Escravo do Tempo)
  let progressFactor = elapsedTime / TOTAL_TIME;
  if (progressFactor > 1) progressFactor = 1;

  // 2. Atualiza Barra
  progressBar.style.width = `${progressFactor * 100}%`;

  // 3. Cálculo da Fila (Decréscimo linear baseado no tempo)
  let remainingPosition = Math.floor(
    totalInitialPosition * (1 - progressFactor),
  );

  if (elapsedTime < TOTAL_TIME) {
    // Adiciona variação estética
    remainingPosition += Math.floor(Math.random() * 50);
    queueCount.innerText = remainingPosition.toLocaleString("pt-BR");

    // Executa as trocas visuais no mesmo pulso
    rotateStatus();
    rotateCards();
  } else {
    // 1. Garante os estados visuais finais imediatos
    queueCount.innerText = "0";
    progressBar.style.width = "100%";

    // 2. Dispara a ÚLTIMA coreografia (Imagem Final + Texto de Sucesso)
    rotateCards(); // Muda a tabela uma última vez
    rotateStatus(true); // Muda o texto para "Pronto! Agora é a sua vez"

    // 3. Aguarda as animações (transição do CSS + delays do JS)
    // terminarem completamente para desligar o motor.
    setTimeout(() => {
      clearInterval(syncInterval);
      console.log("Fluxo finalizado com sucesso.");
    }, 2000); // 2 segundos é o tempo de segurança para o fade-in/out e bounce
  }
}, API_PULSE_INTERVAL);

// Inicialização imediata do primeiro card
rotateCards();
