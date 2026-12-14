const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const speedEl = document.getElementById("speed");
const bestEl = document.getElementById("best");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMsg = document.getElementById("overlayMsg");
const startBtn = document.getElementById("startBtn");

const LANES = [65, 145, 225, 305];
const CAR_W = 44;
const CAR_H = 78;

let bestScore = Number(localStorage.getItem("turbo_dash_best") || 0);
bestEl.textContent = bestScore;

let running = false;
let score = 0;
let baseSpeed = 4;
let roadOffset = 0;
let enemies = [];
let keys = { left: false, right: false, boost: false };

const player = {
  x: canvas.width / 2 - CAR_W / 2,
  y: canvas.height - CAR_H - 22,
  w: CAR_W,
  h: CAR_H,
  speedX: 6
};

function resetGame() {
  score = 0;
  baseSpeed = 4.2;
  enemies = [];
  player.x = canvas.width / 2 - CAR_W / 2;
  scoreEl.textContent = "0";
}

function spawnEnemy() {
  const laneX = LANES[Math.floor(Math.random() * LANES.length)] - CAR_W / 2;
  const colors = ["#ef4444", "#22c55e", "#f97316", "#a855f7", "#eab308"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  enemies.push({
    x: laneX,
    y: -CAR_H - 10,
    w: CAR_W,
    h: CAR_H,
    color,
    speedOffset: Math.random() * 1.5
  });
}

function drawCar(x, y, w, h, bodyColor, isPlayer = false) {
  // Car body
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();

  // Windshield
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(x + 6, y + (isPlayer ? 16 : 42), w - 12, 18, 4);
  ctx.fill();

  // Headlights / Taillights
  ctx.fillStyle = isPlayer ? "#fef08a" : "#fca5a5";
  ctx.fillRect(x + 6, isPlayer ? y + 2 : y + h - 6, 9, 4);
  ctx.fillRect(x + w - 15, isPlayer ? y + 2 : y + h - 6, 9, 4);
}

function drawRoad(currentSpeed) {
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Side curbs
  ctx.fillStyle = "#475569";
  ctx.fillRect(0, 0, 14, canvas.height);
  ctx.fillRect(canvas.width - 14, 0, 14, canvas.height);

  // Dashed lane lines
  roadOffset = (roadOffset + currentSpeed) % 48;
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 3;
  ctx.setLineDash([24, 24]);
  ctx.lineDashOffset = -roadOffset;

  [105, 190, 275].forEach((lx) => {
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, canvas.height);
    ctx.stroke();
  });
  ctx.setLineDash([]);
}

function collides(a, b) {
  return (
    a.x + 4 < b.x + b.w - 4 &&
    a.x + a.w - 4 > b.x + 4 &&
    a.y + 4 < b.y + b.h - 4 &&
    a.y + a.h - 4 > b.y + 4
  );
}

function gameOver() {
  running = false;
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("turbo_dash_best", bestScore);
    bestEl.textContent = bestScore;
  }
  overlayTitle.textContent = "CRASHED!";
  overlayMsg.innerHTML = `Final Score: <strong>${score}</strong><br>Best Score: <strong>${bestScore}</strong>`;
  startBtn.textContent = "RACE AGAIN";
  overlay.classList.remove("hidden");
}

function loop() {
  if (!running) return;

  const boostMult = keys.boost ? 1.65 : 1;
  const currentSpeed = (baseSpeed + Math.min(score / 400, 6)) * boostMult;

  if (keys.left) player.x -= player.speedX;
  if (keys.right) player.x += player.speedX;
  player.x = Math.max(18, Math.min(canvas.width - CAR_W - 18, player.x));

  drawRoad(currentSpeed);
  drawCar(player.x, player.y, player.w, player.h, "#38bdf8", true);

  if (Math.random() < 0.025 + Math.min(score / 50000, 0.02)) {
    const tooClose = enemies.some((e) => e.y < 110);
    if (!tooClose) spawnEnemy();
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    e.y += currentSpeed * 0.8 + e.speedOffset;
    drawCar(e.x, e.y, e.w, e.h, e.color, false);

    if (collides(player, e)) {
      gameOver();
      return;
    }

    if (e.y > canvas.height + 20) {
      enemies.splice(i, 1);
      score += keys.boost ? 20 : 10;
      scoreEl.textContent = score;
    }
  }

  speedEl.textContent = `${Math.round(currentSpeed * 22)} km/h`;
  requestAnimationFrame(loop);
}

startBtn.addEventListener("click", () => {
  resetGame();
  overlay.classList.add("hidden");
  running = true;
  requestAnimationFrame(loop);
});

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = true;
  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = true;
  if (e.key === " ") {
    e.preventDefault();
    keys.boost = true;
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") keys.left = false;
  if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") keys.right = false;
  if (e.key === " ") keys.boost = false;
});

// Touch / button controls
const bindBtn = (id, key) => {
  const el = document.getElementById(id);
  el.addEventListener("pointerdown", () => (keys[key] = true));
  el.addEventListener("pointerup", () => (keys[key] = false));
  el.addEventListener("pointerleave", () => (keys[key] = false));
};
bindBtn("leftBtn", "left");
bindBtn("rightBtn", "right");
bindBtn("boostBtn", "boost");
