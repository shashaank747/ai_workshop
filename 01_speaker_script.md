# 90-Minute AI Tools & App Build Workshop — Co-Instructor Speaker Script

**Format:** 90-minute unpaid introductory workshop for college students covering **only the basics** of all 6 modules in `KN1 AI Tools Mastery.pdf` using free tools, culminating in building and deploying a pure HTML/CSS/JS **"All-in-One AI Studio"** to GitHub & Vercel.

- **Instructor A (Lead Screen / Demo):** Runs the projector, live tool tour, Playwright MCP test demo, and live `.vercel.app` showcase.
- **Instructor B (Floor Support & Tab Prep):** Circulates the room, resolves student blockers, keeps timing tight on the 10-minute tours, and pre-loads the next browser tab/tool for Instructor A.

---

## Pre-Session Setup (5 Minutes Before 0:00)

- **Instructor A:** Open `slides.html`, Gemini/ChatGPT, Ideogram/MS Designer, ElevenLabs/Clipchamp, Canva/CapCut, your AI code editor (with a working demo "All-in-One AI Studio" folder + Playwright MCP connected), GitHub, and Vercel.
- **Instructor B:** Confirm students have an AI code editor open, a GitHub account, a Vercel account, and a Google AI Studio link (`aistudio.google.com`) ready for a free Gemini API key.

---

## 0:00 – 0:10 | Module 1: AI Basics, Hallucinations & API Key Safety

### 0:00 – 0:04 | Welcome & The 4 AI Buckets
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 1** then **Slide 2**.
  - **Say aloud:**
    > "Welcome! In the next 90 minutes, we're doing two things: first, a fast tour of the four free AI tools—Text, Image, Audio, and Video—and second, you're going to prompt your own AI code editor to build and deploy a live 'All-in-One AI Studio' web app on Vercel. No paid plans, no Node setup, no complex frameworks."
    > "Keep AI simple: there are four everyday buckets—**Text** (Gemini/ChatGPT), **Image** (Ideogram/Designer), **Audio** (ElevenLabs/Clipchamp), and **Video** (Canva/CapCut)."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Scan the room to make sure everyone can see the projector and is signed into Wi-Fi. Pre-stage the **Gemini/ChatGPT** tab behind the slides.

### 0:04 – 0:10 | Hallucinations & Why API Keys Never Go to GitHub
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Stay on **Slide 2**.
  - **Say aloud:**
    > "Two golden rules before we touch any tool.
    > First, **hallucinations**: AI doesn't 'know' facts—it predicts words. It will invent fake dates or stats with total confidence, so always double-check its facts.
    > Second, **API key safety**: In the second half, you'll use a free Google Gemini API key inside your browser app. **Never, ever hardcode or push an API key to GitHub.** Bots scan public GitHub repos in seconds and steal keys. Today, our app will let the user paste their key into a browser input saved only in `localStorage`—never in your code!"
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Flash a "10-min" hand cue at 0:09. Confirm Gemini/ChatGPT is ready on Instructor A's next tab.

---

## 0:10 – 0:50 | Modules 2–5: Fast 10-Minute Basics Tour of Free Tools

*(Strict 10 minutes per module—keep it crisp, demo live, and skip all advanced settings.)*

### 0:10 – 0:20 | Module 2: Text AI — `Role + Task + Format` (Gemini / ChatGPT)
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 3**, then switch to **Google Gemini** (or **ChatGPT**).
  - **Demo:** Run a lazy prompt first (`"Write an ad for a campus coffee cart"`), show the long generic paragraph, then run a structured `Role + Task + Format` prompt (`"Act as a Gen-Z copywriter. Write a 15-second spoken ad for CampusBrew $3 iced coffee. Under 35 words, spoken lines only, no hashtags."`).
  - **Say aloud:**
    > "Lazy prompts get lazy essays. Whenever you talk to Gemini or ChatGPT, give it **Role + Task + Format**. Tell it who to be, what to do, and the exact length or layout. Notice we skipped temperature, top-p, and custom Gems—90% of great results come purely from clear structure."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Have students try one `Role + Task + Format` prompt in Gemini/ChatGPT on their own laptops (3 mins). Pre-open **Ideogram** and **Microsoft Designer** tabs.

### 0:20 – 0:30 | Module 3: Image AI — `Subject + Style + Colors + Ratio` (Ideogram / MS Designer)
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 4**, then switch to **Ideogram** (or **Microsoft Designer**).
  - **Demo:** Type a clear 4-part prompt (`"Frosted cup of iced coffee on a wooden desk, clean modern product photo, caramel and navy colors, vertical 9:16, no text, no words"`), set the aspect ratio to `9:16`, generate, and download one image.
  - **Say aloud:**
    > "For Image AI, skip inpainting and complex camera jargon. Just use four ingredients: **Subject + Style + Colors + Aspect Ratio**. Pick `9:16` for Reels/Shorts, `1:1` for feeds, or `16:9` for slides. And always add `'no text, no words'` so the AI doesn't spell nonsense on your poster."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Help anyone hitting a queue or login prompt switch between Ideogram and Microsoft Designer. Pre-open **ElevenLabs** and **Clipchamp**.

### 0:30 – 0:40 | Module 4: Audio AI — Text-to-Speech Pacing (ElevenLabs / Clipchamp)
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 5**, then switch to **ElevenLabs** (or **Clipchamp** Text-to-Speech).
  - **Demo:** Paste the short 35-word script from Module 2. Replace `$3` with `three dollars` and add `...` for a dramatic pause (`"Tired of eight A M lectures... Meet CampusBrew!"`). Click Generate and play aloud.
  - **Say aloud:**
    > "No voice cloning or multi-track mixing needed today. To make free Text-to-Speech sound human, **punctuation is your remote control**: commas add breaths, periods stop cleanly, and `...` creates a dramatic pause. Also spell out symbols like `$3` as `'three dollars'` so the voice never stumbles."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** If college Wi-Fi triggers an ElevenLabs IP limit for students, immediately route them to **Clipchamp** (`app.clipchamp.com` → Record & Create → Text to Speech). Pre-open **Canva** / **CapCut**.

### 0:40 – 0:50 | Module 5: Video Assembly — 3-Scene Flow (Canva / CapCut)
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 6**, then switch to **Canva** (*Mobile Video 9:16*) or **CapCut**.
  - **Demo:** Drop the downloaded image onto 3 quick pages (~4–5s each), apply a simple **Photo Zoom** animation, add a 3-word bold caption, drop the MP3 audio track underneath, and show the Export MP4 button.
  - **Say aloud:**
    > "Finally, how do we turn text, image, and audio into a video without filming? Use a blank **9:16 Mobile Video** in Canva or CapCut—skip anything with a Crown/Pro icon. Split it into 3 quick scenes (Hook, Product, Call to Action), add gentle zoom motion, drop 3-word captions on top, and line the timeline up with your audio before exporting MP4."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Give the 0:50 transition signal. Pre-open Instructor A's **AI Code Editor** + **Playwright MCP** demo project.

---

## 0:50 – 1:20 | Module 6: Student App Build, Playwright Check & Deploy

### 0:50 – 0:55 | Introduce the 5-Bullet Feature & API Spec
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Display **Slide 7** (the **5-Bullet Feature & API Spec**).
  - **Say aloud:**
    > "Now it's your turn to build! Instead of copying a prompt from us, you're going to write your *own* prompts inside your AI code editor using the skills from Module 2 (`Role + Task + Format`). Look at the 5-Bullet Spec on screen:
    > 1. Pure HTML, CSS, and vanilla JS—no Node, no `npm install`, so Vercel deploys it in 5 seconds.
    > 2. Browser Speech-to-Text (`Web Speech API`) plus a free Gemini API key input stored safely in `localStorage`.
    > 3. Image generation using `Pollinations.ai` URL endpoint—zero API key needed!
    > 4. Voiceover using the browser's built-in `speechSynthesis` API.
    > 5. An HTML5 `<canvas>` + `MediaRecorder` button to export a `.webm` video, pushed to GitHub and deployed to Vercel.
    > Start prompting your editor now—you have 25 minutes to build, test, and deploy!"
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Leave **Slide 7** visible or have students reference it. Walk the room making sure everyone creates a fresh folder with `index.html`, `style.css`, and `script.js` (no React/Vite/Node boilerplate).

### 0:55 – 1:12 | Student Build Sprint (Co-Instructors Circulate)
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Keep **Slide 7** on the projector while walking the front rows, then return to the podium at 1:10 to prep the Playwright MCP demo.
  - **Say aloud (at 1:05 check-in):**
    > "Halfway check! If you're stuck on any single piece, ask your AI code editor to fix just that one feature—for example, test your `Pollinations.ai` image URL in a browser tab first, and verify your Gemini API key isn't hardcoded in your JS file!"
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Use the Floor Troubleshooting Table below. Remind students to grab their free Gemini API key from `aistudio.google.com` and paste it ONLY into the running webpage's input box (which saves to `localStorage`), never into `script.js`.

### 1:12 – 1:14 | 2-Minute Live Demo: Testing Before Pushing with Playwright MCP
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Show **Slide 8**, then switch to your AI editor/terminal running **Playwright MCP** against your local demo app (`index.html` served locally or `file://` / local dev server).
  - **Demo:** Run Playwright MCP actions live:
    1. Navigate to your app (`browser_navigate`).
    2. Check console messages (`browser_console_messages`) to verify **0 uncaught JS errors**.
    3. Fill the topic/prompt input (`browser_fill_form` / `browser_type`) and click Generate (`browser_click`) to test the UI flow.
    4. Inspect the rendered image element/snapshot (`browser_snapshot` / `browser_evaluate`) to verify the `Pollinations.ai` image actually loaded (`complete && naturalWidth > 0`) before pushing to GitHub.
  - **Say aloud:**
    > "Eyes up on the screen for 2 minutes! Before we push code to GitHub, pros verify their app actually works. Watch me use **Playwright MCP** right from my editor: first I open our app and check the browser console for zero red errors, next I type an idea and click Generate to test the flow, and finally I verify the `Pollinations.ai` image actually loaded with a real width—not a broken image icon. Clean test! Now it's safe to push."
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Help students wrap up testing and start their GitHub push + Vercel import (`Add New Project → Import Git Repository → Deploy` with Framework Preset: `Other`).

### 1:14 – 1:20 | Push to GitHub & Deploy to Vercel
- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Quickly show the GitHub push + Vercel deploy screen (`Framework Preset: Other`, Build Command: empty, Output Directory: `.`), then switch to **Slide 9**.
  - **Say aloud:**
    > "Last 6 minutes to get live! Double-check there is NO API key in your code, push your files to a GitHub repo, import that repo into Vercel, and click Deploy. Because it's pure HTML/CSS/JS, it goes live in seconds. Drop your `.vercel.app` link in our workshop chat as soon as it's up!"
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Collect 3–4 working student `.vercel.app` URLs in the shared chat/doc for the showcase.

---

## 1:20 – 1:30 | Showcase: Live Student `.vercel.app` Testing

- **Instructor A (Lead Screen/Demo):**
  - **On screen:** Open 3–4 student `.vercel.app` links one by one in the projector browser. Test typing a prompt, generating an image via `Pollinations.ai`, playing `speechSynthesis` voiceover, and checking the `<canvas>` export button.
  - **Say aloud:**
    > "Let's test what you built live on the projector! Here's our first `.vercel.app` link... Look at that—clean layout, image loaded from Pollinations, browser voice works, zero hardcoded keys! Let's give them a hand and check the next one!"
- **Instructor B (Floor Support & Tab Prep):**
  - **Do this:** Queue up the next `.vercel.app` link in a background tab so all 3–4 demos run smoothly within the final 10 minutes. Wrap up right at 1:30.

---

## Quick Floor Troubleshooting Table (For Instructor B)

| Student Blocker | Quick 10-Second Floor Fix |
| :--- | :--- |
| **Student installs React/Node/Vite and Vercel build fails** | Have them ask their AI editor: *"Convert this into 3 plain files (`index.html`, `style.css`, `script.js`) with zero npm packages or build tools."* In Vercel, set Framework Preset to **Other**. |
| **Student hardcoded their Gemini API key in `script.js`** | Stop them before `git push`! Delete the key from `script.js`, revoke/rotate it if already pushed, and add an `<input type="password">` that saves to `localStorage.getItem('gemini_key')`. |
| **Gemini API returns 400 / 404 / CORS error in browser** | Make sure they are using the standard `generateContent` REST URL (`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=...`) and didn't leave extra spaces when pasting the key. |
| **`Pollinations.ai` image shows broken icon or spins forever** | Check that the prompt in the URL is encoded with `encodeURIComponent(prompt)` (`https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`) and give it 5–10 seconds to render. |
| **`Web Speech API` mic button doesn't work** | `SpeechRecognition` requires HTTPS (`vercel.app` or `localhost`) and Chrome/Edge—it won't work in Firefox or over plain `file://` in some browsers. Also provide a regular text box fallback! |
| **Canvas `.webm` export records a blank screen** | Make sure the image sets `img.crossOrigin = "anonymous"` before `ctx.drawImage(img, ...)`—otherwise the browser blocks `<canvas>.captureStream()` for security. |
| **Free tool limits during 0:10–0:50 tour (ElevenLabs/Ideogram)** | Immediately pivot the student to the free backup: **ElevenLabs → Clipchamp**, **Ideogram → Microsoft Designer**, **Gemini → ChatGPT**. |
