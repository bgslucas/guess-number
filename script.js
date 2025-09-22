// ------------------ Configurações iniciais ------------------
// Gera um número aleatório entre 1 e 100 (inclusive)
let secretNumber = Math.floor(Math.random() * 100) + 1;

// Número máximo de tentativas
const maxAttempts = 10;

// Contador de tentativas restantes
let attemptsLeft = maxAttempts;

// Seleção dos elementos da página
const inputEl = document.getElementById('guess-input');
const buttonEl = document.getElementById('guess-button');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const restartButton = document.getElementById('restart-button');

// Mostra inicialmente o número de tentativas
function updateAttempts() {
  attemptsEl.textContent = `Tentativas restantes: ${attemptsLeft}`;
}
updateAttempts();

// Função que executa quando o usuário clica em "Chutar"
function handleGuess() {
  // Lê o valor do input e converte para inteiro
  const guessStr = inputEl.value;
  const guess = parseInt(guessStr, 10);

  // Validação
  if (isNaN(guess) || guess < 1 || guess > 100) {
    messageEl.textContent = 'Por favor, digite um número válido entre 1 e 100.';
    return;
  }

  // Comparação com o número secreto
  if (guess === secretNumber) {
    messageEl.textContent = `Você acertou! O número secreto era ${secretNumber}.`;
    endGame(true);
    return;
  }

  // Se errou, decrementa as tentativas
  attemptsLeft -= 1;

  // Dica se o número secreto é maior ou menor
  if (guess < secretNumber) {
    messageEl.textContent = 'O número secreto é maior.';
  } else {
    messageEl.textContent = 'O número secreto é menor.';
  }

  // Verifica se as tentativas acabaram
  if (attemptsLeft <= 0) {
    messageEl.textContent = `Você perdeu! O número secreto era ${secretNumber}.`;
    endGame(false);
  } else {
    updateAttempts();
  }

  // Limpa o campo e devolve o foco
  inputEl.value = '';
  inputEl.focus();
}

// Quando o jogo termina
function endGame(won) {
  buttonEl.disabled = true;
  inputEl.disabled = true;
  restartButton.style.display = 'inline-block';
  updateAttempts();
}

// Reinicia o jogo
function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = maxAttempts;
  messageEl.textContent = '';
  inputEl.value = '';
  inputEl.disabled = false;
  buttonEl.disabled = false;
  restartButton.style.display = 'none';
  updateAttempts();
  inputEl.focus();
}

// Eventos
buttonEl.addEventListener('click', handleGuess);
inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleGuess(); });
restartButton.addEventListener('click', resetGame);

// Dica para desenvolvimento
// console.log('Número secreto (dev):', secretNumber);
