const messages = [
  "Não saia dessa tela!",
  "Essa é a oferta mais procurada por aqui",
  "Em instantes, você vai acessar essa oportunidade",
];
const finalMessage = "Chegou sua vez";

const contentDiv = document.querySelector(".content");
const progressBar = document.getElementById("progress-bar");
const queueCount = document.getElementById("queue-count");

let currentIdx = 0;
let progress = 0;
let position = 13948; // Valor inicial da fila
const totalInicial = 13948;

/**
 * Função responsável por trocar os textos com animação
 * Remove o texto anterior (sobe) e insere o novo (vem de baixo)
 */
function rotateText() {
  // Identifica o texto que está na tela no momento
  const oldText = contentDiv.querySelector("h1");

  if (oldText) {
    oldText.classList.remove("active");
    oldText.classList.add("exit");
    // Remove do DOM após a transição de saída (0.8s no CSS)
    setTimeout(() => oldText.remove(), 800);
  }

  // Cria o novo elemento de texto
  const newText = document.createElement("h1");
  newText.className = "text-preset-8 textColorbrand-primary";

  // Se a posição chegou a zero, exibe a mensagem final
  if (position <= 0) {
    newText.innerText = finalMessage;
    newText.style.color = "#660099"; // Verde Sucesso Mística
    newText.style.fontWeight = "500";
  } else {
    newText.innerText = messages[currentIdx];
    currentIdx = (currentIdx + 1) % messages.length;
  }

  contentDiv.appendChild(newText);

  // Trigger para a animação de entrada (Slide up + Fade in)
  setTimeout(() => newText.classList.add("active"), 50);
}

/**
 * Finaliza os intervalos e fixa o estado final
 */
function finishLoading() {
  clearInterval(loadingInterval);
  clearInterval(textRotationInterval);

  position = 0;
  progressBar.style.width = "100%";
  queueCount.innerText = "0";

  // Chama a última troca para exibir o "Chegou sua vez"
  rotateText();
}

/**
 * Simulação do progresso da barra e decremento da fila
 */
const loadingInterval = setInterval(() => {
  if (position > 0) {
    // Cálculo da barra baseado na posição real
    progress = ((totalInicial - position) / totalInicial) * 100;
    progressBar.style.width = `${progress}%`;

    // Decremento aleatório para parecer real
    position -= Math.floor(Math.random() * 250 + 50);

    if (position <= 0) {
      finishLoading();
    } else {
      queueCount.innerText = position.toLocaleString("pt-BR");
    }
  }
}, 150);

// Inicialização
rotateText(); // Primeira mensagem
const textRotationInterval = setInterval(rotateText, 3500); // Rotação a cada 3.5s
