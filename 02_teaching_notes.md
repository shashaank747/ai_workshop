# Teaching Notes — 90-Minute AI Tools & App Build Workshop

Ultra-concise, jargon-free notes covering **only the basics** of all 6 modules from `KN1 AI Tools Mastery.pdf`.

---

## Module 1: AI Basics, Hallucinations & API Key Safety (0:00 – 0:10)
- **Plain-English Summary:** AI tools split into four simple helpers: **Text** (Gemini/ChatGPT), **Image** (Ideogram/Microsoft Designer), **Audio** (ElevenLabs/Clipchamp), and **Video** (Canva/CapCut). Because AI predicts likely words rather than checking truth, it can confidently invent wrong facts (**hallucinations**). And because GitHub repos are often public, secret keys like your Gemini API key must stay in browser `localStorage`, never inside source code.
- **Simple Analogy:** Think of AI as an ultra-fast intern—great at first drafts, but sometimes guesses instead of saying "I don't know," and you never write your house key code on a public poster.
- **Key Rule:** **Always fact-check AI outputs, and NEVER push an API key to GitHub—save it in browser `localStorage` instead.**

---

## Module 2: Prompt Engineering Basics — Text AI (0:10 – 0:20)
- **Plain-English Summary:** A prompt is just the instruction you give the AI. Short, vague prompts (*"Write an ad"*) return generic, bloated text, whereas structured prompts using **Role + Task + Format** give clean, usable copy on the first try without needing any advanced settings.
- **Simple Analogy:** Asking an AI *"Write me something good"* is like walking into a café and saying *"Give me food"*—giving Role, Task, and Format is ordering the exact dish you want.
- **Key Rule:** **Always write prompts using `Role + Task + Format`, and explicitly state what to leave out (like hashtags or extra commentary).**

---

## Module 3: Image Creation Basics — Visual Prompting (0:20 – 0:30)
- **Plain-English Summary:** Image AI paints brand-new pictures from written descriptions using four simple pieces: **Subject + Style + Colors + Aspect Ratio**. Choosing the right shape (`9:16` for vertical video, `1:1` for feeds, `16:9` for wide screens) and telling the AI *"no text, no words"* avoids distorted posters.
- **Simple Analogy:** Describing an image to AI is like briefing a sketch artist over the phone—name the main object, the art style, 2–3 brand colors, and whether the paper is tall or wide.
- **Key Rule:** **Include `Subject + Style + Colors + Aspect Ratio` and add `"no text, no words"` so you don't get garbled AI spelling.**

---

## Module 4: Audio & Voiceover Basics — Text-to-Speech (0:30 – 0:40)
- **Plain-English Summary:** Free Text-to-Speech tools (ElevenLabs, Clipchamp) turn typed scripts into natural spoken audio files in seconds. You don't need voice cloning or audio mixers—standard punctuation (commas, periods, `...`, `!`) and spelling out symbols (`$3` → `three dollars`) control how human the voice sounds.
- **Simple Analogy:** Punctuation is sheet music for an AI voice actor: commas are quick breaths, periods are clean stops, and `...` creates a dramatic pause.
- **Key Rule:** **Control AI voice pacing using punctuation (`,`, `.`, `...`, `!`) and write symbols out as spoken words.**

---

## Module 5: Video Assembly Basics — Auto-Video Flow (0:40 – 0:50)
- **Plain-English Summary:** Free editors like Canva and CapCut turn your script, AI image, and voiceover into a 10–15 second video without filming. Splitting your video into 3 quick scenes (Hook → Product → Call to Action), adding a gentle zoom animation, and putting 3-word bold captions on top keeps viewers watching.
- **Simple Analogy:** Building a short promo video in Canva/CapCut is just making a 3-slide presentation that gently zooms while your voiceover plays underneath.
- **Key Rule:** **Use a blank `9:16` Mobile Video canvas (skip Crown/Pro templates) and match the final scene's end to your voiceover audio.**

---

## Module 6: Build, Test & Deploy an "All-in-One AI Studio" (0:50 – 1:30)
- **Plain-English Summary:** Instead of relying on separate websites, students prompt their AI code editor to build one pure HTML/CSS/JS web app combining Speech-to-Text (`Web Speech API`), Gemini text generation, `Pollinations.ai` images, `speechSynthesis` voiceover, and `<canvas>` `.webm` video export. Before pushing to GitHub and deploying to Vercel, checking the live page with **Playwright MCP** catches console errors and broken images early.
- **Simple Analogy:** Prompting your AI editor from a clear spec is like handing a builder a 5-point blueprint, and running Playwright MCP before pushing is doing a quick walk-through inspection before opening the doors to visitors.
- **Key Rule:** **Keep the app pure HTML/CSS/JS (zero build step), verify console & images with Playwright MCP first, and deploy to Vercel from GitHub.**
