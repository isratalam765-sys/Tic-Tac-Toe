let currentPlayer = 1;
let gameActive = true;

let p1 = 0;
let p2 = 0;
let games = 0;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const p1Score = document.getElementById("p1Score");
const p2Score = document.getElementById("p2Score");
const gamesEl = document.getElementById("games");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

function handleClick(e) {
  const cell = e.target;

  if (cell.textContent !== "" || !gameActive) return;

  cell.textContent = currentPlayer === 1 ? "X" : "O";

  if (checkWinner()) {
    gameActive = false;
    games++;

    if (currentPlayer === 1) {
      p1++;
      statusText.textContent = "Player 1 Wins 🎉";
    } else {
      p2++;
      statusText.textContent = "Player 2 Wins 🎉";
    }

    updateUI();
    return;
  }

  if ([...cells].every(c => c.textContent !== "")) {
    gameActive = false;
    games++;
    statusText.textContent = "Draw!";
    updateUI();
    return;
  }

  currentPlayer = currentPlayer === 1 ? 2 : 1;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  return winPatterns.some(p => {
    const [a,b,c] = p;
    return (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    );
  });
}

function updateUI() {
  p1Score.textContent = p1;
  p2Score.textContent = p2;
  gamesEl.textContent = games;
}

function nextRound() {
  cells.forEach(c => {
    c.textContent = "";
    c.classList.remove("winner");
  });

  gameActive = true;
  currentPlayer = 1;
  statusText.textContent = "Player 1's Turn";
}

function resetAll() {
  nextRound();
  p1 = 0;
  p2 = 0;
  games = 0;
  updateUI();
}