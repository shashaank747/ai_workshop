const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const lengthEl = document.getElementById("length");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMsg = document.getElementById("overlayMsg");
const startBtn = document.getElementById("startBtn");

const GRID = 20;
const CELLS = canvas.width / GRID;

let bestScore = Number(localStorage.getItem("neon_snake_best") || 0);
bestEl.textContent = bestScore;

let snake = [];
let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let apple = { x: 14, y: 10 };
let score = 0;
let timer = null;

function spawnApple() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * CELLS),
      y: Math.floor(Math.random() * CELLS)
    };
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
  apple = pos;
}

function resetGame() {
  snake = [
    { x: 8, y: 10 },
    { x: 7, y: 10 },
    { x: 6, y: 10 }
  ];
  dir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = "0";
  lengthEl.textContent = snake.length;
  spawnApple();
}

function draw() {
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grid
  ctx.strokeStyle = "rgba(51, 65, 85, 0.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= CELLS; i++) {
    ctx.beginPath();
    ctx.moveTo(i * GRID, 0);
    ctx.lineTo(i * GRID, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * GRID);
    ctx.lineTo(canvas.width, i * GRID);
    ctx.stroke();
  }

  // Apple
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(apple.x * GRID + GRID / 2, apple.y * GRID + GRID / 2, GRID / 2 - 2, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((seg, idx) => {
    ctx.fillStyle = idx === 0 ? "#4ade80" : "#16a34a";
    ctx.beginPath();
    ctx.roundRect(seg.x * GRID + 1, seg.y * GRID + 1, GRID - 2, GRID - 2, 5);
    ctx.fill();
  });
}

function gameOver() {
  clearInterval(timer);
  timer = null;
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("neon_snake_best", bestScore);
    bestEl.textContent = bestScore;
  }
  overlayTitle.textContent = "GAME OVER!";
  overlayMsg.innerHTML = `Score: <strong>${score}</strong> &bull; Length: <strong>${snake.length}</strong><br>Best Score: <strong>${bestScore}</strong>`;
  startBtn.textContent = "PLAY AGAIN";
  overlay.classList.remove("hidden");
}

function step() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  // Wall or self collision
  if (
    head.x < 0 ||
    head.x >= CELLS ||
    head.y < 0 ||
    head.y >= CELLS ||
    snake.some((s) => s.x === head.x && s.y === head.y)
  ) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score += 10;
    scoreEl.textContent = score;
    lengthEl.textContent = snake.length;
    spawnApple();
  } else {
    snake.pop();
  }

  draw();
}

function setDirection(x, y) {
  if (x === -dir.x && y === -dir.y) return; // prevent 180-degree reversal
  nextDir = { x, y };
}

startBtn.addEventListener("click", () => {
  resetGame();
  overlay.classList.add("hidden");
  draw();
  if (timer) clearInterval(timer);
  timer = setInterval(step, 110);
});

window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (e.key === "ArrowUp" || k === "w") { e.preventDefault(); setDirection(0, -1); }
  if (e.key === "ArrowDown" || k === "s") { e.preventDefault(); setDirection(0, 1); }
  if (e.key === "ArrowLeft" || k === "a") { e.preventDefault(); setDirection(-1, 0); }
  if (e.key === "ArrowRight" || k === "d") { e.preventDefault(); setDirection(1, 0); }
});

document.getElementById("upBtn").addEventListener("click", () => setDirection(0, -1));
document.getElementById("downBtn").addEventListener("click", () => setDirection(0, 1));
document.getElementById("leftBtn").addEventListener("click", () => setDirection(-1, 0));
document.getElementById("rightBtn").addEventListener("click", () => setDirection(1, 0));

resetGame();
draw();
