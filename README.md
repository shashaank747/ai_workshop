# AI Tools & App Build Workshop (90-Minute Intro)

Materials, speaker scripts, slides, and student handouts for a **90-minute introductory AI workshop** for college students. Based on the 6 modules in `KN1 AI Tools Mastery.pdf`, the workshop uses **100% free AI tools** and culminates in building, testing, and deploying an **"All-in-One AI Studio"** web app (pure HTML/CSS/JS) to GitHub and Vercel.

---

## Repository Contents

| File | Description |
| :--- | :--- |
| `slides.html` | 9-slide, projector-friendly HTML deck (anti-glare light theme) covering Modules 1–6, Playwright MCP testing, and live `.vercel.app` showcase. |
| `01_speaker_script.md` | Minute-by-minute co-instructor script (Lead Screen/Demo + Floor Support) with live demo steps and a floor troubleshooting table. |
| `02_teaching_notes.md` | Concise, jargon-free instructor notes (plain-English summaries, analogies, and key rules) for the 6-module app-build track. |
| `03_student_cheatsheet.md` | 1-page student handout featuring the free tools table, 2 golden rules, and 3 copy-paste prompt formulas (using the **CampusBrew** example). |
| `teaching_notes.md` / `teaching_notes.pdf` | Standalone no-code teaching notes focused on chaining free AI tools (`Text → Image → Audio → Video`) into a 15-second promo video, plus troubleshooting and student takeaways. |
| `KN1 AI Tools Mastery.pdf` | Source curriculum reference covering the 6 AI Tools Mastery modules. |

---

## Workshop Agenda (90 Minutes)

| Time | Module | Focus | Free Tools |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:10** | **1. AI Basics & Safety** | The 4 AI buckets (Text, Image, Audio, Video), hallucinations, and API key safety (`localStorage` only, never GitHub) | Browser / Google AI Studio |
| **0:10 – 0:20** | **2. Text AI** | Structured prompting (`Role + Task + Format`) | Google Gemini / ChatGPT |
| **0:20 – 0:30** | **3. Image AI** | Visual prompting (`Subject + Style + Colors + Aspect Ratio`, `"no text, no words"`) | Ideogram / Microsoft Designer |
| **0:30 – 0:40** | **4. Audio & TTS** | Controlling voice pacing with punctuation (`,`, `.`, `...`, `!`) and spelling out symbols | ElevenLabs / Clipchamp |
| **0:40 – 0:50** | **5. Video Assembly** | 3-scene vertical (`9:16`) flow: Hook → Product → Call to Action | Canva / CapCut |
| **0:50 – 1:20** | **6. App Build & Deploy** | Build a pure HTML/CSS/JS **All-in-One AI Studio**, verify locally with **Playwright MCP**, push to GitHub, and deploy to Vercel | AI Code Editor, Playwright MCP, GitHub, Vercel |
| **1:20 – 1:30** | **Showcase** | Live projector testing of student `.vercel.app` deployments | Browser |

---

## All-in-One AI Studio (Module 6 Spec)

Students prompt their AI code editor to build a zero-build-step web app (`index.html`, `style.css`, `script.js`):
1. **Pure HTML/CSS/JS** — no Node, no `npm install`, Framework Preset: `Other` on Vercel.
2. **Text & Speech-to-Text** — `Web Speech API` + user-provided Gemini API key stored only in `localStorage`.
3. **Image Generation** — `Pollinations.ai` URL endpoint (no API key required).
4. **Voiceover** — Browser `speechSynthesis` API.
5. **Video Export** — HTML5 `<canvas>` + `MediaRecorder` to export `.webm`.

---

## Quick Start

1. **Open the slides:** Open `slides.html` in any modern browser (use arrow keys to navigate).
2. **Prep instructor notes:** Review `01_speaker_script.md` and `02_teaching_notes.md` (or `teaching_notes.md` / `teaching_notes.pdf` for the no-code track).
3. **Share with students:** Distribute `03_student_cheatsheet.md` at the start of the session.
