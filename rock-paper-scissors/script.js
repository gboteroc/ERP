const EMOJIS = {
  piedra: '🪨',
  papel: '📄',
  tijera: '✂️',
};

const BEATS = {
  piedra: 'tijera',
  papel: 'piedra',
  tijera: 'papel',
};

const playerHandEl = document.getElementById('player-hand');
const cpuHandEl = document.getElementById('cpu-hand');
const resultTextEl = document.getElementById('result-text');
const playerScoreEl = document.getElementById('player-score');
const cpuScoreEl = document.getElementById('cpu-score');
const tieScoreEl = document.getElementById('tie-score');
const resetBtn = document.getElementById('reset-btn');

let scores = { player: 0, cpu: 0, tie: 0 };

function getCpuChoice() {
  const options = Object.keys(EMOJIS);
  return options[Math.floor(Math.random() * options.length)];
}

function decideWinner(player, cpu) {
  if (player === cpu) return 'tie';
  return BEATS[player] === cpu ? 'win' : 'lose';
}

function playRound(playerChoice) {
  const cpuChoice = getCpuChoice();
  const outcome = decideWinner(playerChoice, cpuChoice);

  playerHandEl.textContent = EMOJIS[playerChoice];
  cpuHandEl.textContent = EMOJIS[cpuChoice];

  [playerHandEl, cpuHandEl].forEach((el) => {
    el.classList.remove('bounce');
    void el.offsetWidth;
    el.classList.add('bounce');
  });

  resultTextEl.classList.remove('win', 'lose', 'tie');

  if (outcome === 'win') {
    scores.player += 1;
    resultTextEl.textContent = '¡Ganaste!';
    resultTextEl.classList.add('win');
  } else if (outcome === 'lose') {
    scores.cpu += 1;
    resultTextEl.textContent = 'Perdiste';
    resultTextEl.classList.add('lose');
  } else {
    scores.tie += 1;
    resultTextEl.textContent = 'Empate';
    resultTextEl.classList.add('tie');
  }

  updateScores();
}

function updateScores() {
  playerScoreEl.textContent = scores.player;
  cpuScoreEl.textContent = scores.cpu;
  tieScoreEl.textContent = scores.tie;
}

function resetGame() {
  scores = { player: 0, cpu: 0, tie: 0 };
  updateScores();
  playerHandEl.textContent = '❔';
  cpuHandEl.textContent = '❔';
  resultTextEl.textContent = 'Elige tu jugada';
  resultTextEl.classList.remove('win', 'lose', 'tie');
}

document.querySelectorAll('.choice-btn').forEach((btn) => {
  btn.addEventListener('click', () => playRound(btn.dataset.choice));
});

resetBtn.addEventListener('click', resetGame);
