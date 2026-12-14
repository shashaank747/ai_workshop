const methodSelect = document.getElementById("methodSelect");
const shiftWrap = document.getElementById("shiftWrap");
const shiftRange = document.getElementById("shiftRange");
const shiftVal = document.getElementById("shiftVal");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const encryptBtn = document.getElementById("encryptBtn");
const decryptBtn = document.getElementById("decryptBtn");
const copyBtn = document.getElementById("copyBtn");

function caesar(text, shift) {
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + shift + 26) % 26) + base);
  });
}

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

methodSelect.addEventListener("change", () => {
  const m = methodSelect.value;
  shiftWrap.style.display = m === "caesar" ? "inline-flex" : "none";
  decryptBtn.disabled = m === "sha256";
});

shiftRange.addEventListener("input", () => {
  shiftVal.textContent = shiftRange.value;
});

encryptBtn.addEventListener("click", async () => {
  const text = inputText.value;
  const m = methodSelect.value;
  if (m === "caesar") outputText.value = caesar(text, Number(shiftRange.value));
  else if (m === "base64") outputText.value = btoa(unescape(encodeURIComponent(text)));
  else outputText.value = await sha256(text);
});

decryptBtn.addEventListener("click", () => {
  const text = inputText.value;
  const m = methodSelect.value;
  if (m === "caesar") outputText.value = caesar(text, -Number(shiftRange.value));
  else if (m === "base64") {
    try { outputText.value = decodeURIComponent(escape(atob(text))); }
    catch { outputText.value = "Invalid Base64 input!"; }
  }
});

copyBtn.addEventListener("click", () => {
  if (!outputText.value) return;
  navigator.clipboard.writeText(outputText.value);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy Output"), 1200);
});
