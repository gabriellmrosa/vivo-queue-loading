const messages = [
  "Não saia dessa tela!",
  "Essa é a oferta mais procurada por aqui",
  "Você será direcionado automaticamente",
];
const cards = [
  "./assets/tabela-jogo-1.png",
  "./assets/tabela-jogo-2.png",
  "./assets/tabela-jogo-3.png",
];
const finalMessage = "Chegou sua vez!";

const statusText = document.getElementById("status-message");
const progressBar = document.getElementById("progress-bar");
const queueCount = document.getElementById("queue-count");
const cardContainer = document.getElementById("card-container");

let currentMsgIdx = 0;
let currentCardIdx = 0;
let position = 13935;
const totalInicial = 13935;

// Função: Rotação dos Cards (Imagens)
function rotateCards() {
  if (position <= 0) return;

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

// Função: Rotação das Frases de Status
function rotateStatus() {
  if (position <= 0) return;

  statusText.classList.add("exit");

  setTimeout(() => {
    currentMsgIdx = (currentMsgIdx + 1) % messages.length;
    statusText.innerText = messages[currentMsgIdx];
    statusText.classList.remove("exit");
    statusText.classList.add("enter");

    setTimeout(() => statusText.classList.remove("enter"), 50);
  }, 600);
}

// Loop Principal: Carregamento da Fila
const loadingInterval = setInterval(() => {
  if (position > 0) {
    let progress = ((totalInicial - position) / totalInicial) * 100;
    progressBar.style.width = `${progress}%`;

    position -= Math.floor(Math.random() * 200 + 50);

    if (position <= 0) {
      position = 0;
      clearInterval(loadingInterval);
      clearInterval(statusInterval);
      clearInterval(cardInterval);

      // Estado de Sucesso
      statusText.innerText = finalMessage;
      statusText.style.color = "#660099";
      statusText.style.fontWeight = "500";
      progressBar.style.width = "100%";
    }
    queueCount.innerText = position.toLocaleString("pt-BR");
  }
}, 200);

// Inicialização
rotateCards();
const statusInterval = setInterval(rotateStatus, 4000);
const cardInterval = setInterval(rotateCards, 5000);
