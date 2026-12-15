const apiKeyInput = document.getElementById("apiKeyInput");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const promptInput = document.getElementById("promptInput");
const micBtn = document.getElementById("micBtn");
const genBtn = document.getElementById("genBtn");
const statusEl = document.getElementById("status");
const resultImg = document.getElementById("resultImg");
const downloadLink = document.getElementById("downloadLink");

apiKeyInput.value = localStorage.getItem("gemini_api_key") || "";

saveKeyBtn.addEventListener("click", () => {
  localStorage.setItem("gemini_api_key", apiKeyInput.value.trim());
  statusEl.textContent = "Gemini API key saved in localStorage.";
});

function getKey() {
  const key = apiKeyInput.value.trim() || localStorage.getItem("gemini_api_key") || "";
  if (!key) statusEl.textContent = "Please paste your Gemini API key first!";
  return key;
}

// 1. Voice Speech-to-Text via Gemini API
let mediaRecorder = null;
let audioChunks = [];

micBtn.addEventListener("click", async () => {
  if (mediaRecorder && mediaRecorder.state === "recording") {
    mediaRecorder.stop();
    micBtn.textContent = "Record Voice";
    micBtn.classList.remove("recording");
    return;
  }

  const key = getKey();
  if (!key) return;

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);

    mediaRecorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      statusEl.textContent = "Transcribing voice with Gemini...";
      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Audio = reader.result.split(",")[1];
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{
                  parts: [
                    { text: "Transcribe this spoken audio into a clean image generation prompt. Output ONLY the transcribed prompt text." },
                    { inlineData: { mimeType: blob.type, data: base64Audio } }
                  ]
                }]
              })
            }
          );
          const data = await res.json();
          const transcript = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (transcript) {
            promptInput.value = transcript;
            statusEl.textContent = "Voice transcribed!";
          } else {
            statusEl.textContent = data?.error?.message || "Transcription failed.";
          }
        } catch (err) {
          statusEl.textContent = "Error: " + err.message;
        }
      };
      reader.readAsDataURL(blob);
    };

    mediaRecorder.start();
    micBtn.textContent = "Stop Recording";
    micBtn.classList.add("recording");
    statusEl.textContent = "Listening... click Stop Recording when done.";
  } catch (err) {
    statusEl.textContent = "Microphone access denied: " + err.message;
  }
});

// 2. Free Image Generation via Pollinations.ai (Zero Credits / Zero 402)
genBtn.addEventListener("click", () => {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    statusEl.textContent = "Please enter or record a prompt!";
    return;
  }

  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${Math.floor(Math.random() * 100000)}&nologo=true`;
  statusEl.textContent = "Generating image... please wait a few seconds.";
  resultImg.classList.add("hidden");
  downloadLink.classList.add("hidden");

  resultImg.onload = () => {
    resultImg.classList.remove("hidden");
    downloadLink.href = url;
    downloadLink.classList.remove("hidden");
    statusEl.textContent = "Done!";
  };

  resultImg.onerror = () => {
    statusEl.textContent = "Could not load image—wait ~45s and try again.";
  };

  resultImg.src = url;
});
