# 90-Minute AI Tools & App Build Workshop — Co-Instructor Speaker Script

**Format:** 90-minute introductory workshop for college students (NICT Computer Education) covering **only the basics** of `KN1 AI Tools Mastery.pdf` using **100% free tools**, culminating in each student independently building and deploying a web app in **Antigravity → GitHub → Vercel**.

- **Presenter 1 (You — Gemini & ChatGPT):** Runs live demos on **Google Gemini** and **ChatGPT**, plus the **Ask Gemini** browser sidebar JD hack.
- **Presenter 2 (Colleague — Claude & Antigravity):** Runs the **same tasks on Claude** side-by-side so students can compare all 3 major AI tools, and leads the **Antigravity** build & deployment.

---

## Pre-Session Setup (5 Minutes Before 0:00)

- **Presenter 1:** Open `slides.html`, Gemini (`gemini.google.com`), ChatGPT (`chatgpt.com`), Perplexity, DeepL, Grok, Microsoft Edge (Copilot), Excel/Google Sheets, and `excel-browser-workflow/excel_ai_workflow.md`.
- **Presenter 2:** Open **Claude** (`claude.ai`), **Antigravity**, GitHub, and Vercel; confirm students have Wi-Fi, Chrome/Edge, Antigravity, GitHub, and Vercel ready.

---

## 0:00 – 0:10 | Module 1: How AI Actually Works & Safety Rules

### 0:00 – 0:05 | Welcome, "Explain India" & The Right-Handed Writer
- **Instructor A:**
  - **On screen:** Show **Slide 1** then **Slide 2**.
  - **Say aloud:**
    > "Welcome everyone! In the next 90 minutes, we'll demystify how AI actually works, tour the best free AI tools, master three prompting techniques, use AI with Excel for free, and—best of all—each of you will build your own app in Antigravity, push it to GitHub, and deploy it live on Vercel."
    > "First, how does AI work? Imagine you ask Gemini or ChatGPT: *'Explain India.'* It doesn't think like a human—it draws from massive web-scale training data, like a compressed memory of the internet, and predicts the clearest explanation."
    > "Here's proof: if you ask AI to generate an image of *a person writing with a pen*, **99.9999% of the time** it draws a **right-handed** person. Why? Because almost every photo on the web shows right-handed writers. AI reflects the patterns in the data it learned from."
- **Instructor B:** Scan the room to ensure everyone can see the projector and is connected to Wi-Fi.

### 0:05 – 0:10 | Hallucinations & Privacy / API Key Safety
- **Instructor A:**
  - **On screen:** Show **Slide 3**.
  - **Say aloud:**
    > "Because AI predicts patterns rather than checking truth, it can confidently invent wrong facts—called **hallucinations**. Always fact-check important answers."
    > "And two safety rules: (1) Never paste passwords, phone numbers, or private data into free AI chats. (2) Never push API keys to GitHub—keep them local or in browser storage."

---

## 0:10 – 0:25 | Module 2: Free AI Tools Tour & Fun Multimodal Showcase

### 0:10 – 0:18 | The Free AI Toolkit
- **Instructor A:**
  - **On screen:** Show **Slide 4**, then briefly switch tabs to show each tool's home screen.
  - **Say aloud:**
    > "You don't need paid Pro plans. Here is your free toolkit:"
    > "- **Gemini & ChatGPT:** Everyday writing, coding, brainstorming, and image analysis."
    > "- **Perplexity:** Research with live web citations (great for college assignments)."
    > "- **DeepL:** High-accuracy language translation."
    > "- **Grok:** Fast real-time Q&A and creative generation."
    > "- **Microsoft Edge (Copilot):** Built right into the browser for quick page summaries."
    > "- **Midjourney:** Famous for high-end images, *but it's paid*—so today we'll use free alternatives like **Gemini** or **Microsoft Designer**."
- **Instructor B:** Pre-stage a fresh **Gemini** tab for the fun media showcase.

### 0:18 – 0:25 | Fun "Time-Pass" Demo: Image, Music & Video in Gemini
- **Instructor A:**
  - **On screen:** Live in **Gemini**.
  - **Say aloud:**
    > "Let's have 5 minutes of fun to see multimodal AI in action. Watch how Gemini can generate an image, create music/audio ideas, or produce a short video clip right from a text prompt."
  - **Action:** Run one fun prompt (e.g., *"Generate a cyberpunk college campus at sunset with students coding outdoors, neon blue and gold lighting"*), and showcase a quick audio/video generation if available in the live Gemini UI.

---

## 0:25 – 0:40 | Module 3: Prompting Mastery (3 Techniques)

### 0:25 – 0:30 | Technique 1: Golden Rules
- **Instructor A:**
  - **On screen:** Show **Slide 5**.
  - **Say aloud:**
    > "Never write lazy one-line prompts. Every great prompt follows 4 Golden Rules: (1) **Role** (*'Act as a...'*), (2) **Task** (what needs to be done), (3) **What is needed** (format, length, tone), and (4) **What is NOT needed** (no jargon, no emojis, no extra fluff)."

### 0:30 – 0:35 | Technique 2: Meta-Prompting (AI Writes Your Prompt)
- **Instructor A:**
  - **On screen:** Show **Slide 6**, then demo live in **Gemini/ChatGPT**.
  - **Say aloud:**
    > "Second trick: let AI write your prompt! Suppose you want to build a game or app. Just write a rough 10–15 line description of your idea and tell the AI: *'Turn this rough idea into a detailed, step-by-step build prompt for an AI coding assistant.'* You get a pro-level specification in seconds."

### 0:35 – 0:40 | Technique 3: Reverse Engineering (Image & Data Lookup)
- **Instructor A:**
  - **On screen:** Show **Slide 7**, then upload a sample product/landmark image in **Gemini**.
  - **Say aloud:**
    > "Third trick: **Reverse Engineering**. Have an image, screenshot, or product photo and want to know if it's real, where it came from, or where to buy it? Upload the image directly into Gemini or ChatGPT and ask it to analyze the origin, verify details, or identify the item."
- **Instructor B:** Pre-stage **Excel / Google Sheets** and `excel-browser-workflow/excel_ai_workflow.md`.

---

## 0:40 – 0:52 | Module 4: AI + Excel & Google Sheets (Free Browser Workflow)

### 0:40 – 0:52 | Live Spreadsheet Demo (No Paid Add-ins, No APIs)
- **Instructor A:**
  - **On screen:** Show **Slide 8**, then split/switch between **Gemini/ChatGPT** and **Excel / Google Sheets**.
  - **Say aloud:**
    > "Many people think you need paid Copilot in Excel or a paid Google Workspace plan to use AI in Google Sheets. You don't! Here is the **100% Free Browser Workflow**:"
    > "1. **Generate Data:** Ask Gemini/ChatGPT for a 10-row × 5-column College Fest dataset in table/CSV format, then copy-paste straight into `A1`."
    > "2. **Get Formulas:** Tell AI your column letters (`A` to `E`) and ask for `SUM`, `SUMIF`, `COUNTIF`, and `IF` formulas—copy and paste them in."
    > "3. **Clean & Analyze:** Paste messy rows into AI to fix formatting, or paste the finished table to get instant insights."
- **Instructor B:** Help students who paste CSV into a single Excel column use **Data → Text to Columns → Comma**.

---

## 0:52 – 1:22 | Module 5: Build in Antigravity → GitHub → Vercel

### 0:52 – 0:58 | Choose Your Project & Meta-Prompt It
- **Instructor A:**
  - **On screen:** Show **Slide 9**.
  - **Say aloud:**
    > "Now it's your turn to build independently on your own system using **Antigravity**. Pick ONE of these three tracks:"
    > "- **Option A:** A Browser **Mini-Game** (Snake, Memory Match, Typing Speed, Quiz) — pure HTML/CSS/JS, works everywhere."
    > "- **Option B:** A **Cryptography / Cipher App** (Caesar, Base64, AES/hash visualizer) — great for CS/security fans."
    > "- **Option C:** An **AI Image Generator** — ask Antigravity to suggest free, no-card-required APIs and wire up a clean UI."
    > "Use **Meta-Prompting** first if you want, then paste your prompt into Antigravity!"

### 0:58 – 1:12 | Independent Build Sprint
- **Instructor A:** Build a quick **Cryptography / Mini-Game** demo live on the projector so students can see how Antigravity generates files and previews them.
- **Instructor B:** Circulate the room, unblocking prompt issues or browser preview errors.

### 1:12 – 1:22 | Push to GitHub & Deploy Live on Vercel
- **Instructor A:**
  - **On screen:** Show **Slide 10**.
  - **Say aloud:**
    > "Once your app works locally: (1) Go to **GitHub.com**, click **New Repository**, and copy the repo URL. (2) Paste that repo URL into **Antigravity** and tell it: *'Initialize git, commit my files, and push to this GitHub repo.'* (3) Go to **Vercel.com → Add New Project → Import your GitHub repo → Deploy**. Within 30 seconds, you have a live public link!"
- **Instructor B:** Verify students do not have any secret API keys committed before pushing.

---

## 1:22 – 1:30 | Bonus Career Hack: "Ask Gemini" Sidebar + Resume Memory

### 1:22 – 1:28 | Live JD Suitability Check
- **Instructor A:**
  - **On screen:** Show **Slide 11**, then demonstrate live in **Chrome**.
  - **Say aloud:**
    > "Before we wrap up, here is a bonus hack for your college placements and internships:"
    > "1. Paste your **resume or skill list** into Gemini and ask it to **remember your profile**."
    > "2. Open **any Job Description (JD)** webpage in Chrome."
    > "3. Click **Ask Gemini** in the right browser sidebar and ask: *'Analyze this JD against my saved profile—am I suitable for this role, what matches, and what skills am I missing?'*"
    > "Instant, personalized feedback on every job posting you browse!"

### 1:28 – 1:30 | Wrap-Up & Q&A
- **Instructor A & B:**
  - **On screen:** Show **Slide 12**.
  - **Say aloud:**
    > "Share your live `.vercel.app` links in the class group! Keep experimenting, always fact-check AI, and keep your data safe. Thank you!"
