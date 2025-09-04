const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const winningMessage = document.getElementById('winningMessage');
const winningMessageText = document.getElementById('winningMessageText');
const restartButton = document.getElementById('restartButton');

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener('click', handleClick, { once: true });
});

function handleClick(e) {
  const cell = e.target;
  if (!gameActive) return;

  cell.innerText = currentPlayer;
  cell.classList.add("taken");

  if (checkWin(currentPlayer)) {
    endGame(false);
  } else if ([...cells].every(cell => cell.innerText !== "")) {
    endGame(true);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }
}

function checkWin(player) {
  return winningCombinations.some(combination => {
    return combination.every(index => {
      return cells[index].innerText === player;
    });
  });
}

function endGame(draw) {
  gameActive = false;
  if (draw) {
    winningMessageText.innerText = "It's a Draw!";
  } else {
    winningMessageText.innerText = `${currentPlayer} Wins! 🎉`;
  }
  winningMessage.style.display = "block";
}

restartButton.addEventListener('click', () => {
  currentPlayer = "X";
  gameActive = true;
  winningMessage.style.display = "none";
  cells.forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("taken");
    cell.addEventListener('click', handleClick, { once: true });
  });
});
