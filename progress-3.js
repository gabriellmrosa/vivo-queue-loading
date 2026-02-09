// CONFIGURAÇÕES MESTRE
const TOTAL_TIME = 30000; // 30 segundos de jornada total
const API_PULSE_INTERVAL = 5000; // Pulso de sincronia a cada 5s
const INITIAL_ESTIMATE = 10; // Tempo inicial exibido (10 minutos)

const messages = [
  "Essa é a oferta mais procurada do momento",
  "Vamos te avisar quando chegar sua vez",
  "Tem uma condição especial te esperando",
];
const finalMessage = "Pronto! Agora é a sua vez";

const contentDiv = document.querySelector(".content");
const progressBar = document.getElementById("progress-bar");
const queueCount = document.getElementById("queue-count");
const queueInfo = document.querySelector(".queue-info"); // Container para sumir no final

let elapsedTime = 0;
let currentIdx = 0;

/**
 * Transição de Texto (H1 central)
 */
function rotateText(isFinal = false) {
  const oldText = contentDiv.querySelector("h1");

  if (oldText) {
    oldText.classList.remove("active");
    oldText.classList.add("exit");
    setTimeout(() => oldText.remove(), 800);
  }

  const newText = document.createElement("h1");
  newText.className = "text-preset-8 textColorbrand-primary";

  if (isFinal) {
    newText.innerText = finalMessage;
    newText.style.color = "#660099";
    newText.style.fontWeight = "500";
  } else {
    newText.innerText = messages[currentIdx];
    currentIdx = (currentIdx + 1) % messages.length;
  }

  contentDiv.appendChild(newText);
  setTimeout(() => newText.classList.add("active"), 50);
}

/**
 * Converte a proporção do tempo em uma string amigável (10 min -> 0)
 */
function updateEstimatedTime(progressFactor) {
  const remainingPercent = 1 - progressFactor;
  const currentTotalSeconds = INITIAL_ESTIMATE * 60 * remainingPercent;

  const minutes = Math.floor(currentTotalSeconds / 60);
  const seconds = Math.round(currentTotalSeconds % 60);

  if (minutes >= 1) {
    queueCount.innerText = `${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;
  } else if (seconds > 0) {
    queueCount.innerText = `${seconds} segundos`;
  } else {
    queueCount.innerText = "0 segundos";
  }
}

/**
 * Sincronia de Tempo
 */
const syncInterval = setInterval(() => {
  elapsedTime += API_PULSE_INTERVAL;

  let progressFactor = elapsedTime / TOTAL_TIME;
  if (progressFactor > 1) progressFactor = 1;

  // Atualiza Barra
  progressBar.style.width = `${progressFactor * 100}%`;

  if (elapsedTime < TOTAL_TIME) {
    updateEstimatedTime(progressFactor);
    rotateText();
  } else {
    // FINALIZAÇÃO
    // 1. Faz o texto de estimativa sumir conforme seu pedido
    queueInfo.style.transition = "opacity 0.5s ease";
    queueInfo.style.opacity = "0";

    // 2. Garante barra cheia
    progressBar.style.width = "100%";

    // 3. Dispara mensagem final
    rotateText(true);

    // 4. Limpa o intervalo após a animação concluir
    setTimeout(() => {
      clearInterval(syncInterval);
    }, 2000);
  }
}, API_PULSE_INTERVAL);

// Inicialização
rotateText();
