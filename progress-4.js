// CONFIGURAÇÕES MESTRE
const TOTAL_TIME = 30000; // 30 segundos total
const API_PULSE_INTERVAL = 5000; // Pulso a cada 5s

const messages = [
  "Essa é a oferta mais procurada do momento",
  "Vamos te avisar quando chegar sua vez",
  "Tem uma condição especial te esperando",
];
const cards = [
  "./assets/tabela-jogo-1.png",
  "./assets/tabela-jogo-2.png",
  "./assets/tabela-jogo-3.png",
];
const finalMessage = "Pronto! Agora é a sua vez";

const mainTitle = document.getElementById("main-status-title");
const estimatedLabel = document.getElementById("estimated-label");
const progressBar = document.getElementById("progress-bar");
const cardContainer = document.getElementById("card-container");

let elapsedTime = 0;
let currentMsgIdx = 1; // Começa no 1 pois o 0 já está no HTML
let currentCardIdx = 0;

/**
 * Troca dos Cards (Vertical Bounce)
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
  cardContainer.appendChild(newImage);

  setTimeout(() => {
    newImage.classList.remove("enter-right");
    newImage.classList.add("active");
  }, 50);

  currentCardIdx = (currentCardIdx + 1) % cards.length;
}

/**
 * Troca do Título Forte (H2)
 */
function rotateStatus(isFinal = false) {
  mainTitle.classList.add("exit");

  setTimeout(() => {
    if (isFinal) {
      mainTitle.innerText = finalMessage;
      mainTitle.style.color = "#000";
      mainTitle.style.fontWeight = "500";
    } else {
      mainTitle.innerText = messages[currentMsgIdx];
      currentMsgIdx = (currentMsgIdx + 1) % messages.length;
    }

    mainTitle.classList.remove("exit");
    mainTitle.classList.add("enter");
    setTimeout(() => mainTitle.classList.remove("enter"), 50);
  }, 600);
}

/**
 * Simula a regressiva do tempo estimado
 */
function updateEstimate() {
  const timeLeft = 10 - Math.floor((elapsedTime / TOTAL_TIME) * 10);
  if (timeLeft > 0) {
    estimatedLabel.innerText = `Tempo estimado ${timeLeft} minutos`;
  } else {
    estimatedLabel.innerText = `Tempo estimado menos de 1 minuto`;
  }
}

/**
 * Intervalo Sincronizado
 */
const syncInterval = setInterval(() => {
  elapsedTime += API_PULSE_INTERVAL;

  let progressFactor = elapsedTime / TOTAL_TIME;
  if (progressFactor > 1) progressFactor = 1;

  progressBar.style.width = `${progressFactor * 100}%`;

  if (elapsedTime < TOTAL_TIME) {
    updateEstimate();
    rotateStatus();
    rotateCards();
  } else {
    // FINALIZAÇÃO
    estimatedLabel.style.opacity = "0"; // Esconde o label fixo
    progressBar.style.width = "100%";

    rotateCards();
    rotateStatus(true);

    setTimeout(() => {
      clearInterval(syncInterval);
      console.log("Protótipo finalizado.");
    }, 2000);
  }
}, API_PULSE_INTERVAL);

// Inicialização imediata
rotateCards();
