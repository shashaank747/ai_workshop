# AI Tools Workshop — 1-Page Student Cheatsheet

**Goal:** Master free AI tools, prompt engineering, Excel browser workflows, and build + deploy your own web app in **Antigravity → GitHub → Vercel**.

---

## 1. Your 100% Free AI Toolkit

| Tool | Best Used For | Free Access |
| :--- | :--- | :--- |
| **Google Gemini** | Writing, coding, image/media demos, image analysis, sidebar JD check | [gemini.google.com](https://gemini.google.com) |
| **ChatGPT** | Brainstorming, Excel formulas, coding, meta-prompting | [chatgpt.com](https://chatgpt.com) |
| **Claude** | Clean writing, structured coding, long-document & prompt comparison | [claude.ai](https://claude.ai) |
| **Perplexity** | Research & assignments with live web citations | [perplexity.ai](https://www.perplexity.ai) |
| **DeepL** | Natural, high-accuracy language translation | [deepl.com](https://www.deepl.com) |
| **Grok** | Fast real-time Q&A and creative prompts | [grok.com](https://grok.com) |
| **Microsoft Edge (Copilot)** | Quick webpage summaries inside the browser | Built into Edge |
| **Midjourney** *(Reference)* | High-end AI art *(Paid — use Gemini/MS Designer for free)* | [midjourney.com](https://www.midjourney.com) |

> **2 Golden Safety Rules:** (1) Always fact-check AI—it can invent wrong info (**hallucinations**). (2) Never paste passwords, phone numbers, or private data into free AI chats, and never push API keys to GitHub.

---

## 2. Three Prompting Techniques

### A. Golden Rules Formula
> `Act as [Role]` + `Task` + `What is needed` + `What is NOT needed`

```text
Act as a college tech club mentor. Explain blockchain in 5 simple bullet points for first-year students. Use everyday analogies. Do NOT use technical jargon or complex math.
```

### B. Meta-Prompting (Let AI Write Your Detailed Prompt)
```text
Here is my rough 10-line idea for a web app:
[WRITE 5-15 LINES ABOUT YOUR GAME / CRYPTO APP / IMAGE GENERATOR]

Expand this into a clear, detailed build prompt for Antigravity using pure HTML, CSS, and JavaScript. Include UI layout, features, and edge cases.
```

### C. Reverse Engineering (Image / Data Check)
Upload any photo, screenshot, or chart into **Gemini** or **ChatGPT**:
```text
Analyze this image:
1. Is it real or AI-generated / edited?
2. What is its likely origin or brand/model?
3. Where can I find or buy this?
```

---

## 3. AI + Excel / Google Sheets (Free Browser Workflow)
*(Full guide in `excel-browser-workflow/excel_ai_workflow.md`)*

1. **Generate Dataset:** Ask Gemini/ChatGPT for a 10-row × 5-column table/CSV → copy and paste into cell **`A1`**.
2. **Generate Formulas:** Tell AI your exact columns (`A:E`) and ask for `SUM`, `SUMIF`, `COUNTIF`, or `IF` formulas.
3. **Clean & Analyze:** Paste messy rows to clean formatting, or paste the table for instant summaries.

---

## 4. Build in Antigravity → GitHub → Vercel

Pick **one** project to build independently in **Antigravity**:
- **Option A:** Browser **Mini-Game** (Snake, Memory Match, Quiz, Typing Game)
- **Option B:** **Cryptography / Cipher App** (Caesar, Base64, Hash/Encrypt-Decrypt tool)
- **Option C:** **AI Image Generator** (Ask Antigravity to suggest free APIs and build the UI)

**Deploy in 3 Steps:**
1. Create a new repository on [github.com](https://github.com) and copy its URL.
2. Paste the repo URL into **Antigravity**: *"Push this project to my GitHub repo: [URL]"*.
3. Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repo → **Deploy**.

---

## 5. Bonus Career Hack: "Ask Gemini" Sidebar + Memory
1. Paste your **resume or skills** into Gemini and say: *"Remember this as my profile."*
2. Open any **Job Description (JD)** in Chrome.
3. Click **Ask Gemini** in the right browser sidebar: *"Analyze this JD against my saved profile—am I suitable, what matches, and what skills am I missing?"*
