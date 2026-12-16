# Complete Step-by-Step Classroom Script (From Stepping In to Wrap-Up)

> **Format:** Small coaching-institute session (**4–9 students** from Data Analytics, Python Full Stack, and Java Full Stack).  
> **Presenter Split:**  
> - **You (AI Concepts, Antigravity & Career Hack):** How AI Works, Hallucinations, Safety, Free Tools Tour + Fun Gemini Demo, Prompting (Gemini/ChatGPT), Antigravity `BUILD_LOG.md` Build, GitHub → Vercel, Data Dashboard Judging, and Ask Gemini JD Hack.  
> - **Your Colleague (PPT, Claude & AI + Excel):** PPT Lead, **Claude Side-by-Side** (`claude.ai` prompt comparison), and **AI with Excel / Google Sheets** (Free Browser Workflow).

---

## Phase 0: Stepping Into the Classroom (5 Minutes Before Start)

### What You Should Do:
1. Connect your laptop to the projector and open **`ppt/AI_Tools_Workshop.pdf`** (or `.pptx`) in full-screen.
2. Pre-open these browser tabs in order:
   - Tab 1: **Google Gemini** (`gemini.google.com`)
   - Tab 2: **ChatGPT** (`chatgpt.com`)
   - Tab 3: **Perplexity**, **DeepL**, **Grok**, **Edge Copilot**
   - Tab 4: **Excel / Google Sheets** (blank sheet)
   - Tab 5: **GitHub** & **Vercel**
3. Have your colleague ready with the PPT clicker/slides.
4. **Check the room:** Since it's a small batch (4–9 students), do a quick 30-second check that everyone has their laptop open.

---

## Phase 1: The Hook — How AI Actually Works (Minutes 0–10)

### What to Say & Show:
1. **Start strong (Slide 1–2):**
   > *"Good morning everyone! Today is 100% hands-on and 100% free—no paid Pro plans. By the end of this session, you'll know how AI actually thinks, how to prompt it like a pro, how to use it with Excel for free, and you'll build and deploy your own live website on Vercel."*
2. **Show "Explain India" (Slide 3):**
   > *"When you type 'Explain India' into Gemini or ChatGPT, it doesn't think like a human. It pulls from massive web-scale patterns—like a compressed memory of the entire internet—and predicts the clearest answer."*
3. **Show the 99.9999% Right-Handed Writer Proof (LIVE DEMO in Gemini):**
   - **Action:** Type *"Generate an image of a person writing with a pen"* in Gemini.
   - **Say:** *"Look at the hand. 99.9999% of the time, AI draws a **right-handed** person. Why? Because almost every photo on the internet shows right-handed writers. AI mirrors whatever data it learned from."*
4. **Show Hallucinations & Safety Rules (Slide 4):**
   - **Say:** *"Because AI predicts likely words instead of checking truth, it can confidently invent wrong facts—called **hallucinations**. Always fact-check important answers."*
   - **Say:** *"Two golden safety rules: (1) Never paste passwords, phone numbers, or private data into free AI chats. (2) Never push API keys to GitHub—bots scan public repos in seconds."*

---

## Phase 2: Free AI Tools Tour + Fun Gemini Demo (Minutes 10–25)

### What to Show & Say (Slides 5–6):
1. **Quickly switch tabs** to show each free tool and its superpower:
   - **Gemini, ChatGPT & Claude:** *"Our big three. Today we'll run the same prompt on Gemini/ChatGPT and Claude side-by-side so you can see the difference."*
   - **Perplexity:** *"Best for college research—every answer comes with clickable web citations."*
   - **DeepL:** *"Best for accurate language translation."*
   - **Grok & Edge Copilot:** *"Fast real-time Q&A and instant webpage summaries."*
   - **Midjourney:** *"Famous for art, but it's paid—so today we use free alternatives."*
2. **Fun "Time-Pass" Demo in Gemini:**
   - **Action:** Generate a fun image, music/audio concept, or short video clip live in Gemini to keep energy high.

---

## Phase 3: Prompting Mastery — 3 Techniques (Minutes 25–40)

### 1. When & How to Tell the Golden Rules (Slide 7)
- **Say:** *"Never write lazy one-line prompts. Every great prompt has 4 parts:"*
  1. **Role:** `Act as a...`
  2. **Task:** What needs to be done
  3. **What is needed:** Format, length, tone
  4. **What is NOT needed:** What to exclude (no jargon, no emojis)
- **Reassure them:** *"Don't worry about spelling mistakes or typos—AI automatically understands what you mean!"*
- **Show 5 Quick Examples** (Developer, 5-Year-Old, 10-Year-Old, Recruiter, Professor) and run one live in **Gemini/ChatGPT** while your colleague runs the exact same prompt in **Claude**.

### 2. Meta-Prompting (Slide 8)
- **Say:** *"Don't know how to write a long prompt? Write 10–15 rough lines and tell AI: 'Turn this into a detailed build prompt for Antigravity.' Let AI write your prompt!"*

### 3. Reverse Engineering (Slide 9)
- **Action:** Upload any photo/screenshot into **Gemini**.
- **Say:** *"Want to know if an image is real, where it came from, or where to buy a product? Upload it and ask AI to reverse-engineer it."*

---

## Phase 4: AI + Excel & Google Sheets — Free Browser Workflow (Minutes 40–52)

### What to Show & Say (Slide 10 — Led by Your Colleague):
- **Your Colleague Says & Demos:** *"Built-in AI in Google Sheets and Excel Copilot are paid. Here is how to do it 100% free in your browser:"*
  1. **Generate Dataset:** Ask Claude/Gemini/ChatGPT for a 10×5 **College Fest** table → copy-paste into `A1`. *(If CSV lands in one column in Excel: Data → Text to Columns → Comma.)*
  2. **Get Formulas:** Tell AI your column letters (`A:E`) and ask for `SUM`, `SUMIF`, `COUNTIF`, and `IF` formulas, then paste them into Excel/Sheets.
  3. **Clean & Analyze:** Paste messy rows to fix formatting, or paste the finished table for instant insights.

---

## Phase 5: Interactive Project — Antigravity → GitHub → Vercel (Minutes 52–82)

### When to Start & How to Show It (Slides 11–13 & 16):
1. **You Lead the Live Demo (10 min):**
   - Open **Antigravity** and show how `neon-snake` (or `cipherlab` / `pixelforge-ai`) was built iteratively using `BUILD_LOG.md`:
     - *Basic Snake → Borderless → Grass & Cloud Trees → 4 Colors → 4 Seasons → Full-Screen → Middle Trees + Auto-Detour → Realistic Snake.*
   - **Say:** *"You don't need a perfect first prompt—build, test, and ask Antigravity for changes step by step!"*
2. **Launch the Individual Judging Challenge (20 min):**
   - **Say:** *"Now it's your turn! Each of you will individually build and deploy a **Data Dashboard Web App** in 15–20 minutes:"*
     1. **Generate & Clean CSV** in Gemini/ChatGPT.
     2. **Upload CSV to Supabase** (or load directly in Antigravity).
     3. **Build Dashboard in Antigravity** (KPI cards, filters, charts).
     4. **Push to your personal GitHub** (via Antigravity) → **Deploy on Vercel** → drop your `.vercel.app` link in the group!
   - **Assign/Offer the 6 Topics:** College Fest Expenses, Attendance & Marks (75% alert), Cafe Sales, Hostel Budget, Study Streak, or Job Tracker.
   - **Judge using the 10-Point Rubric:** Works Live (4) • Customizations (3) • UI Clarity (2) • Zero Secrets (1).

---

## Phase 6: Bonus Career Hack & Wrap-Up (Minutes 82–90)

### What to Show & Say (Slides 14–15):
1. **Live "Ask Gemini" Sidebar Demo:**
   - **Say:** *"One last hack for your placements: paste your resume into Gemini and say 'Remember this as my profile.' Now open any Job Description in Chrome, click **Ask Gemini** in the right sidebar, and ask: 'Am I suitable for this JD? What matches and what skills am I missing?'"*
2. **Wrap-Up:**
   - Open 2–3 student `.vercel.app` links on the projector, congratulate everyone, and remind them: *always fact-check AI and never expose private data or API keys.*
