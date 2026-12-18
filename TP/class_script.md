# Complete Step-by-Step Classroom Script (Side-by-Side Flow)

> **Format:** Small coaching-institute session (**4–9 students** from Data Analytics, Python Full Stack, and Java Full Stack).  
> **Core Rhythm (Side-by-Side):** Your colleague explains each **PPT slide**, and you immediately switch to **live hands-on demo** on the next beat.  
> **Presenter Split:**  
> - **You (Live AI & Build Lead):** Live demos (99.9999% right-handed writer, GitHub API key leak email demo, Gemini/ChatGPT comparison, Gemini media demo, Prompting, Antigravity `BUILD_LOG.md`, Data + Supabase/NeonDB + Power BI verification, Ask Gemini JD Hack).  
> - **Your Colleague (PPT, Claude, AI+Excel & AI+PPT):** Drives the PPT slides, explains concepts from the slides, runs **Claude** side-by-side, and demos **AI + Excel** and **AI + PPT** (generating PPTs in Claude).

---

## Phase 0: Stepping Into the Classroom (Before Start)
1. Connect laptop to projector and open **`ppt/AI_Tools_Workshop.pdf`** (or `.pptx`).
2. Pre-open tabs: **Gemini**, **ChatGPT**, **Claude**, **Perplexity**, **DeepL**, **Grok**, **Edge Copilot**, **Excel/Sheets**, **Antigravity**, **GitHub**, **Vercel**, **Supabase/NeonDB**, and **Power BI**.
3. Quick 30-second check that all 4–9 students have their laptops open on the same Wi-Fi.

---

## Phase 1: Intro, How AI Works & Live GitHub API Key Demo
1. **Colleague (PPT Slides 1–2):** Introduces the workshop and today's roadmap.
2. **Slide 3 — How AI Actually Works (Side-by-Side):**
   - **Colleague (PPT):** Explains web-scale pattern matching (*"Explain India"*) and the 99.9999% right-handed writer concept.
   - **You (Hands-On):** Immediately open **Gemini** and generate *"a person writing with a pen"* live to prove it draws a right-handed person.
3. **Slide 4 — Hallucinations & GitHub API Key Safety (LIVE EMAIL DEMO):**
   - **Colleague (PPT):** Explains hallucinations, privacy rules, and *"Never push API keys to GitHub—public repos are scanned by bots in seconds."*
   - **You (Hands-On — GitHub Leak Demo):**
     - **Action:** Intentionally push a test/dummy API key to a public GitHub repo.
     - **Show:** Within seconds, open your email and show the **GitHub secret-scanning alert email** on the projector!
     - **Say:** *"Even if you do it by mistake, bots and GitHub catch it in seconds. That's why API keys NEVER go to GitHub—keep them in `localStorage` or `.env`."* *(Delete/revoke the test key right after.)*

---

## Phase 2: 100% Free AI Toolkit & Fun Gemini Media Demo
1. **Slide 5 — Compare Free Tools:**
   - **Action:** Open **Gemini**, **ChatGPT**, and **Claude** side-by-side and run *"Explain India"* on all three so students see how each model responds differently. Also briefly show **Perplexity**, **DeepL**, **Grok**, and **Edge Copilot** (and mention **Midjourney** is paid).
2. **Slide 6 — Live Multimodal Fun in Gemini:**
   - **Action:** Do a live **Text-to-Image**, **Text-to-Music**, or **Text-to-Video** generation in Gemini.

---

## Phase 3: Prompting Mastery (Side-by-Side)
- **Colleague (PPT Slides 7–9):** Explains each technique from the slides.
- **You (Hands-On):** Immediately demo each one live:
  1. **Golden Rules:** Role + Task + What is needed + What is NOT needed *(+ typos/spelling mistakes are fine + 5 Role/Audience examples)*.
  2. **Meta-Prompting:** Write 10–15 rough lines → let AI expand it into a detailed Antigravity build prompt.
  3. **Reverse Engineering:** Upload a photo/screenshot into Gemini to verify if it's real, trace its origin, or find where to buy it.

---

## Phase 4: AI + Excel & AI + PPT (Led by Your Colleague)
- **Slide 10 — AI + Excel (Free Browser Workflow):**
  - Your colleague demos generating a 10×5 dataset, pasting into Excel/Sheets (`Text to Columns`), getting `SUMIF` / `COUNTIF` / `IF` formulas, and cleaning/analyzing data.
- **AI + PPT (Claude):**
  - Your colleague demos generating a full **PPT outline/deck structure in Claude** (`claude.ai`).

---

## Phase 5: Mini-Projects, Screen-Share Check & Iterative Prompting
1. **Student Mini-Projects (Slides 11–12):**
   - Students pick any of the 3 projects (`neon-snake`, `cipherlab`, `pixelforge-ai`) or build their own game in **Antigravity**, push to **GitHub**, and deploy on **Vercel**.
2. **Presenter Screen-Share Inspection (What to Check on Students' Laptops):**
   - Have students share their screen and check:
     - **The Working App/Game:** Does it run cleanly?
     - **Their Antigravity Screen:** Inspect how they structured the workspace.
     - **Their Prompts & Iterations:** Check what primary prompt they wrote and what follow-up changes they asked Antigravity to make afterward.
3. **Slide 13 — Iterative Prompting (`BUILD_LOG.md`):**
   - Show how `neon-snake` evolved step-by-step from a basic grid to borderless, grass, cloud trees, seasons, and auto-detour.

---

## Phase 6: 15-Minute Live Capstone (Data + Website + DB + Power BI)
1. **The Challenge (Slide 16):**
   - Each student picks one of the **6 topics** and builds individually:
     1. **Generate Data** from Antigravity/AI → clean in **Excel** → build a **Power BI** dashboard.
        - **Reverse Engineering Tip (Highlight This!):** Students can search the web for any graph/chart they like, **copy the image**, and paste it into **ChatGPT, Gemini, or Claude**—then ask: *"How do I make this specific graph in Power BI?"* The AI gives step-by-step instructions, and students build it right in their dashboard!
     2. **Build a Website** in Antigravity → connect **Supabase** or **NeonDB**.
     3. **Push to Personal GitHub** (paste repo URL into Antigravity) → **Deploy on Vercel**.
2. **Live Verification (How to Confirm Everyone Built It):**
   - Open random students' live **`.vercel.app`** links on the projector.
   - Submit random test entries through their **website** and verify in real time that it updates **Supabase / NeonDB** AND reflects in their **Power BI dashboard**!

---

## Phase 7: Bonus Career Hack & Wrap-Up (Slide 14–15)
- **You (Live Demo):** Paste your resume into Gemini (*"Remember this as my profile"*), open any live Job Description in Chrome, click **Ask Gemini** in the right sidebar, and ask: *"Am I suitable for this JD? What matches and what skills am I missing?"*
- **Wrap-Up:** Congratulate everyone and remind them to always fact-check AI and never expose API keys.
