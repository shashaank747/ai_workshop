const promptInput = document.getElementById("promptInput");
const styleSelect = document.getElementById("styleSelect");
const ratioSelect = document.getElementById("ratioSelect");
const genBtn = document.getElementById("genBtn");
const statusEl = document.getElementById("status");
const resultImg = document.getElementById("resultImg");
const downloadLink = document.getElementById("downloadLink");

let cooldownTimer = null;

function startCooldown(seconds = 45) {
  if (cooldownTimer) clearInterval(cooldownTimer);
  let remaining = seconds;
  genBtn.disabled = true;
  genBtn.textContent = `Wait ${remaining}s`;

  cooldownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
      genBtn.disabled = false;
      genBtn.textContent = "Generate Image";
    } else {
      genBtn.textContent = `Wait ${remaining}s`;
    }
  }, 1000);
}

genBtn.addEventListener("click", () => {
  const raw = promptInput.value.trim();
  if (!raw) {
    statusEl.textContent = "Please enter a prompt first!";
    return;
  }

  const [w, h] = ratioSelect.value.split("x");
  const fullPrompt = encodeURIComponent(raw + styleSelect.value);
  const seed = Math.floor(Math.random() * 100000);
  const url = `https://image.pollinations.ai/prompt/${fullPrompt}?width=${w}&height=${h}&seed=${seed}&nologo=true`;

  statusEl.textContent = "Generating image... please wait a few seconds.";
  resultImg.classList.add("hidden");
  downloadLink.classList.add("hidden");

  resultImg.onload = () => {
    statusEl.textContent = "Done!";
    resultImg.classList.remove("hidden");
    downloadLink.href = url;
    downloadLink.classList.remove("hidden");
    startCooldown(45);
  };

  resultImg.onerror = () => {
    statusEl.textContent = "Could not load image—try again or simplify the prompt.";
  };

  resultImg.src = url;
});
