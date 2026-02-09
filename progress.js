// CONFIGURAÇÕES MESTRE
const TOTAL_TIME = 30000; // Tempo total da experiência (30s)
const API_PULSE_INTERVAL = 5000; // Pulso da "API" / Troca de texto (5s)

const messages = [
  "Essa é a oferta mais procurada do momento",
  "Fique nessa tela pra aproveitar essa chance",
  "Tem uma condição especial te esperando",
];
const finalMessage = "Pronto! Agora é a sua vez";

const contentDiv = document.querySelector(".content");
const progressBar = document.getElementById("progress-bar");
const queueCount = document.getElementById("queue-count");

// Variáveis de Controle
let elapsedTime = 0;
const totalInitialPosition = 13948;
let currentIdx = 0;

/**
 * Lógica de Transição de Texto (Fade + Slide)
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
 * O "Coração" do Script: Sincronia de Tempo
 */
const syncInterval = setInterval(() => {
  elapsedTime += API_PULSE_INTERVAL;

  // 1. Cálculo Inteligente do Progresso (Baseado no tempo)
  // progress = (tempo decorrido / tempo total) * 100
  let progressFactor = elapsedTime / TOTAL_TIME;
  if (progressFactor > 1) progressFactor = 1;

  // 2. Atualiza Barra de Progresso
  progressBar.style.width = `${progressFactor * 100}%`;

  // 3. Atualiza Posição na Fila (Decréscimo linear com variação estética)
  // Calculamos quanto deve restar da fila com base no tempo
  let remainingPosition = Math.floor(
    totalInitialPosition * (1 - progressFactor),
  );

  // Adiciona uma pequena variação aleatória para não parecer "robótico" demais,
  // mas garantindo que chegue a 0 no final.
  if (elapsedTime < TOTAL_TIME) {
    remainingPosition += Math.floor(Math.random() * 50);
    queueCount.innerText = remainingPosition.toLocaleString("pt-BR");
    rotateText(); // Troca o texto a cada pulso
  } else {
    // FIM DA JORNADA
    queueCount.innerText = "0";
    rotateText(true); // Mostra o "Chegou sua vez"
    clearInterval(syncInterval);
  }
}, API_PULSE_INTERVAL);

// Inicialização imediata
rotateText();
