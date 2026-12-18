const promptInput = document.getElementById("promptInput");
const providerSelect = document.getElementById("providerSelect");
const styleSelect = document.getElementById("styleSelect");
const ratioSelect = document.getElementById("ratioSelect");
const genBtn = document.getElementById("genBtn");
const statusEl = document.getElementById("status");
const resultImg = document.getElementById("resultImg");
const downloadLink = document.getElementById("downloadLink");

let cooldownTimer = null;
let cooldownRemaining = 0;

function updateCooldownUI() {
  if (cooldownRemaining > 0 && providerSelect.value.startsWith("pollinations")) {
    genBtn.disabled = true;
    genBtn.textContent = `Wait ${cooldownRemaining}s`;
  } else {
    genBtn.disabled = false;
    genBtn.textContent = "Generate Image";
  }
}

providerSelect.addEventListener("change", updateCooldownUI);

function startCooldown(seconds = 45) {
  if (cooldownTimer) clearInterval(cooldownTimer);
  cooldownRemaining = seconds;
  updateCooldownUI();

  cooldownTimer = setInterval(() => {
    cooldownRemaining -= 1;
    if (cooldownRemaining <= 0) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
      cooldownRemaining = 0;
    }
    updateCooldownUI();
  }, 1000);
}

genBtn.addEventListener("click", async () => {
  const raw = promptInput.value.trim();
  if (!raw) {
    statusEl.textContent = "Please enter a prompt first!";
    return;
  }

  const fullPrompt = raw + styleSelect.value;
  const provider = providerSelect.value;

  resultImg.classList.add("hidden");
  downloadLink.classList.add("hidden");

  if (provider.startsWith("pollinations")) {
    const [w, h] = ratioSelect.value.split("x");
    const seed = Math.floor(Math.random() * 100000);
    const modelParam = provider === "pollinations-turbo" ? "&model=turbo" : provider === "pollinations-flux" ? "&model=flux" : "";
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(fullPrompt)}?width=${w}&height=${h}&seed=${seed}&nologo=true${modelParam}`;

    statusEl.textContent = "Generating image via Pollinations.ai...";
    resultImg.onload = () => {
      statusEl.textContent = "Done (Pollinations.ai)!";
      resultImg.classList.remove("hidden");
      downloadLink.href = url;
      downloadLink.classList.remove("hidden");
      startCooldown(45);
    };
    resultImg.onerror = () => {
      statusEl.textContent = "Could not load image—wait ~45s or switch to AI Horde.";
    };
    resultImg.src = url;
    return;
  }

  // AI Horde
  genBtn.disabled = true;
  genBtn.textContent = "Generating...";
  statusEl.textContent = "Submitting to AI Horde...";

  try {
    const startRes = await fetch("https://aihorde.net/api/v2/generate/async", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: "0000000000",
        "Client-Agent": "PixelForge:1.0:workshop"
      },
      body: JSON.stringify({
        prompt: fullPrompt,
        params: { width: 512, height: 512, steps: 20, n: 1 }
      })
    });

    if (!startRes.ok) {
      statusEl.textContent = `AI Horde error (${startRes.status}). Try Pollinations.ai!`;
      genBtn.disabled = false;
      genBtn.textContent = "Generate Image";
      return;
    }

    const { id } = await startRes.json();
    statusEl.textContent = "Queued on AI Horde... waiting for image.";

    const poll = setInterval(async () => {
      try {
        const stRes = await fetch(`https://aihorde.net/api/v2/generate/status/${id}`);
        const st = await stRes.json();
        if (st.done && st.generations?.[0]?.img) {
          clearInterval(poll);
          const imgUrl = st.generations[0].img;
          resultImg.src = imgUrl;
          resultImg.classList.remove("hidden");
          downloadLink.href = imgUrl;
          downloadLink.classList.remove("hidden");
          statusEl.textContent = "Done (AI Horde)!";
          genBtn.disabled = false;
          genBtn.textContent = "Generate Image";
        } else if (st.faulted) {
          clearInterval(poll);
          statusEl.textContent = "Generation faulted—try again or switch to Pollinations.ai.";
          genBtn.disabled = false;
          genBtn.textContent = "Generate Image";
        } else {
          statusEl.textContent = `Generating... queue position: ${st.queue_position ?? 0}`;
        }
      } catch (err) {
        clearInterval(poll);
        statusEl.textContent = "Error: " + err.message;
        genBtn.disabled = false;
        genBtn.textContent = "Generate Image";
      }
    }, 3000);
  } catch (err) {
    statusEl.textContent = "Error: " + err.message;
    genBtn.disabled = false;
    genBtn.textContent = "Generate Image";
  }
});
