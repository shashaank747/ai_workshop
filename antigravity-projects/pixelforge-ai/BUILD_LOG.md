# Option C — AI Image Generator Build & Iteration Log (Teaching Guide)

Use this log during the workshop to show students how to build and refine an **AI Image Generator** step-by-step in Antigravity.

---

## Step 1: Initial Build — PixelForge AI
- **Prompt / Idea:** Build a free, no-card-required AI Image Generator using `Pollinations.ai` with pure HTML/CSS/JS.
- **What Was Built:** `index.html`, `style.css`, and `script.js`.

---

## Step 2: Style Presets, Aspect Ratios & Download
- **What Changed:** Added **Style presets** (Digital Art, Photorealistic, Anime, Minimalist Vector), **Aspect Ratio** selector (`1:1`, `16:9`, `9:16`), loading status, and a **Download Image** button.

---

## Step 3: 45-Second Cooldown Timer
- **Change Requested:** *"Put a timer of 45 seconds as Pollinations resets after 45 seconds."*
- **What Changed:**
  - Added `startCooldown(45)` in `script.js` to disable the Generate button and show a live `Wait 45s` countdown after each generation.

---

## Step 4: Switch AI Backend to AI Horde (`aihorde.net`)
- **Change Requested:** *"Change the overall AI of PixelForge AI."*
- **What Changed:**
  - Replaced `Pollinations.ai` with **AI Horde** (`https://aihorde.net/api/v2/generate/async`) using its official free anonymous key (`0000000000`), with live queue-position polling.

---

## Step 5: Provider Dropdown (Pollinations.ai & AI Horde)
- **Change Requested:** *"Put a dropdown to choose between Pollinations AI and AI Horde."*
- **What Changed:**
  - Added an **AI Engine** dropdown in `index.html` (`Pollinations.ai` and `AI Horde`).
  - Updated `script.js` to support both engines seamlessly (with the 45s cooldown for Pollinations.ai and queue polling for AI Horde).

---

## Step 6: More Zero-Sign-Up AI Engines
- **Change Requested:** *"Add more 100% free, no sign-up AI options."*
- **What Changed:**
  - Added **Pollinations Turbo (Fast)** and **Pollinations Flux (HD)** to the AI Engine dropdown in `index.html` and `script.js`.

---

## Next Changes (Live in Class)
*(Log each prompt/change here as you build it—e.g., aspect ratio selector, style presets, download image button, or loading spinner.)*
