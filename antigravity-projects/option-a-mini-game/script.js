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
const COLS = canvas.width / GRID;
const ROWS = canvas.height / GRID;

let bestScore = Number(localStorage.getItem("neon_snake_best") || 0);
bestEl.textContent = bestScore;

let snake = [];
let dir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let apple = { x: 14, y: 10 };
let middleTrees = [];
let score = 0;
let timer = null;
let snakeHeadColor = "#4ade80";
let snakeBodyColor = "#16a34a";
let currentSeason = "spring";

const SEASONS = {
  spring: { bg: "#1e5631", tuft: "#2e7d32", treeOuter: "#14532d", treeInner: "#22c55e" },
  summer: { bg: "#3f6212", tuft: "#65a30d", treeOuter: "#166534", treeInner: "#4ade80" },
  autumn: { bg: "#78350f", tuft: "#b45309", treeOuter: "#9a3412", treeInner: "#f97316" },
  winter: { bg: "#cbd5e1", tuft: "#94a3b8", treeOuter: "#334155", treeInner: "#e2e8f0" }
};

function isMiddleTree(x, y) {
  return middleTrees.some((t) => t.x === x && t.y === y);
}

function spawnMiddleTrees() {
  middleTrees = [];
  const count = 6;
  while (middleTrees.length < count) {
    const pos = {
      x: 3 + Math.floor(Math.random() * (COLS - 6)),
      y: 3 + Math.floor(Math.random() * (ROWS - 6))
    };
    const nearStart = Math.abs(pos.x - 8) <= 3 && Math.abs(pos.y - 10) <= 2;
    if (!nearStart && !isMiddleTree(pos.x, pos.y)) {
      middleTrees.push(pos);
    }
  }
}

function spawnApple() {
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS)
    };
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y) || isMiddleTree(pos.x, pos.y));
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
  spawnMiddleTrees();
  spawnApple();
}

function draw() {
  const s = SEASONS[currentSeason];
  // Season ground background
  ctx.fillStyle = s.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grass/ground tufts
  ctx.strokeStyle = s.tuft;
  ctx.lineWidth = 1.5;
  for (let gx = 15; gx < canvas.width; gx += 35) {
    for (let gy = 15; gy < canvas.height; gy += 35) {
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx - 3, gy - 6);
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + 3, gy - 5);
      ctx.stroke();
    }
  }

  // Realistic trees and bushes around borders
  const borderItems = [];
  for (let i = 20; i < canvas.width; i += 44) {
    borderItems.push({ x: i, y: 12, isTree: i % 88 === 20 });
    borderItems.push({ x: i, y: canvas.height - 12, isTree: i % 88 !== 20 });
  }
  for (let j = 54; j < canvas.height - 34; j += 44) {
    borderItems.push({ x: 12, y: j, isTree: j % 88 === 54 });
    borderItems.push({ x: canvas.width - 12, y: j, isTree: j % 88 !== 54 });
  }
  borderItems.forEach((item) => {
    if (item.isTree) {
      // Trunk
      ctx.fillStyle = "#5c4033";
      ctx.fillRect(item.x - 2, item.y + 4, 4, 7);
      // Cloud-shaped leafy canopy
      ctx.fillStyle = s.treeOuter;
      ctx.beginPath();
      ctx.arc(item.x - 6, item.y + 1, 5.5, 0, Math.PI * 2);
      ctx.arc(item.x + 6, item.y + 1, 5.5, 0, Math.PI * 2);
      ctx.arc(item.x - 3, item.y - 4, 6, 0, Math.PI * 2);
      ctx.arc(item.x + 3, item.y - 4, 6, 0, Math.PI * 2);
      ctx.arc(item.x, item.y + 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.treeInner;
      ctx.beginPath();
      ctx.arc(item.x - 2, item.y - 3, 4.5, 0, Math.PI * 2);
      ctx.arc(item.x + 3, item.y - 2, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Bush
      ctx.fillStyle = s.treeOuter;
      ctx.beginPath();
      ctx.arc(item.x - 4, item.y + 1, 5, 0, Math.PI * 2);
      ctx.arc(item.x + 4, item.y + 1, 5, 0, Math.PI * 2);
      ctx.arc(item.x, item.y - 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.treeInner;
      ctx.beginPath();
      ctx.arc(item.x, item.y - 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Middle random cloud-shaped trees
  middleTrees.forEach((t) => {
    const cx = t.x * GRID + GRID / 2;
    const cy = t.y * GRID + GRID / 2;
    ctx.fillStyle = "#5c4033";
    ctx.fillRect(cx - 2, cy + 4, 4, 7);
    ctx.fillStyle = s.treeOuter;
    ctx.beginPath();
    ctx.arc(cx - 6, cy + 1, 5.5, 0, Math.PI * 2);
    ctx.arc(cx + 6, cy + 1, 5.5, 0, Math.PI * 2);
    ctx.arc(cx - 3, cy - 4, 6, 0, Math.PI * 2);
    ctx.arc(cx + 3, cy - 4, 6, 0, Math.PI * 2);
    ctx.arc(cx, cy + 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = s.treeInner;
    ctx.beginPath();
    ctx.arc(cx - 2, cy - 3, 4.5, 0, Math.PI * 2);
    ctx.arc(cx + 3, cy - 2, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Apple
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(apple.x * GRID + GRID / 2, apple.y * GRID + GRID / 2, GRID / 2 - 2, 0, Math.PI * 2);
  ctx.fill();

  // Realistic snake (draw tail-to-head so head sits on top)
  for (let idx = snake.length - 1; idx >= 0; idx--) {
    const seg = snake[idx];
    const cx = seg.x * GRID + GRID / 2;
    const cy = seg.y * GRID + GRID / 2;
    const t = idx / Math.max(snake.length - 1, 1); // 0 at head, 1 at tail

    if (idx === 0) {
      // Forked red tongue
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 1.6;
      const tx = cx + dir.x * (GRID * 0.55);
      const ty = cy + dir.y * (GRID * 0.55);
      ctx.beginPath();
      ctx.moveTo(cx + dir.x * 5, cy + dir.y * 5);
      ctx.lineTo(tx, ty);
      ctx.lineTo(tx + (dir.y !== 0 ? -3 : dir.x * 3), ty + (dir.x !== 0 ? -3 : dir.y * 3));
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + (dir.y !== 0 ? 3 : dir.x * 3), ty + (dir.x !== 0 ? 3 : dir.y * 3));
      ctx.stroke();

      // Realistic rounded head
      ctx.fillStyle = snakeHeadColor;
      ctx.beginPath();
      ctx.arc(cx, cy, GRID * 0.48, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      const ex1 = cx + dir.x * 3 - dir.y * 4;
      const ey1 = cy + dir.y * 3 + dir.x * 4;
      const ex2 = cx + dir.x * 3 + dir.y * 4;
      const ey2 = cy + dir.y * 3 - dir.x * 4;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ex1, ey1, 2.8, 0, Math.PI * 2);
      ctx.arc(ex2, ey2, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(ex1 + dir.x * 0.8, ey1 + dir.y * 0.8, 1.4, 0, Math.PI * 2);
      ctx.arc(ex2 + dir.x * 0.8, ey2 + dir.y * 0.8, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Tapered body segments
      const radius = GRID * (0.44 - t * 0.22);
      ctx.fillStyle = idx % 2 === 0 ? snakeBodyColor : snakeHeadColor;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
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
  let head = {
    x: (snake[0].x + dir.x + COLS) % COLS,
    y: (snake[0].y + dir.y + ROWS) % ROWS
  };

  // Auto-detour around middle trees
  if (isMiddleTree(head.x, head.y)) {
    const perp1 = { x: -dir.y, y: dir.x };
    const perp2 = { x: dir.y, y: -dir.x };
    const cand1 = { x: (snake[0].x + perp1.x + COLS) % COLS, y: (snake[0].y + perp1.y + ROWS) % ROWS };
    const cand2 = { x: (snake[0].x + perp2.x + COLS) % COLS, y: (snake[0].y + perp2.y + ROWS) % ROWS };
    if (!isMiddleTree(cand1.x, cand1.y) && !snake.some((s) => s.x === cand1.x && s.y === cand1.y)) {
      head = cand1;
    } else if (!isMiddleTree(cand2.x, cand2.y) && !snake.some((s) => s.x === cand2.x && s.y === cand2.y)) {
      head = cand2;
    }
  }

  // Self collision only (borderless wrap-around)
  if (snake.some((s) => s.x === head.x && s.y === head.y)) {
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
  document.querySelectorAll(".season-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSeason = btn.dataset.season;
    draw();
  });
});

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

document.querySelectorAll(".color-dot").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".color-dot").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    snakeHeadColor = btn.dataset.head;
    snakeBodyColor = btn.dataset.body;
    draw();
  });
});

document.querySelectorAll(".season-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSeason = btn.dataset.season;
    draw();
  });
});

resetGame();
draw();
