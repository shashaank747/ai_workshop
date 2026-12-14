# AI Tools Workshop — Simple Teaching Notes (90-Minute Intro)

Ultra-simple, high-signal instructor notes covering **only the basics** of `KN1 AI Tools Mastery.pdf` using **100% free AI tools**, a free browser workflow for Excel/Sheets, and independent app building in **Antigravity → GitHub → Vercel**.

---

## 1. Quick Overview Table (Workshop Flow)

| Section | Core Concept (1 line) | Free Tool Used | Student Activity |
| :--- | :--- | :--- | :--- |
| **1. How AI Works & Safety** | AI mirrors web patterns (e.g., 99.9999% right-handed writers) & can hallucinate. | Browser / Free Accounts | Discuss "Explain India" & privacy rules. |
| **2. Free AI Tools & Media** | Pick the right free tool; showcase fun image/video/music generation. | Gemini, ChatGPT, DeepL, Grok, Perplexity, Edge | Watch live Gemini multimodal demo. |
| **3. 3 Prompting Techniques** | Golden Rules, Meta-Prompting (AI writes prompts), & Reverse Engineering. | Gemini / ChatGPT | Write a Golden Rules & Meta-Prompt. |
| **4. AI + Excel (Browser)** | Copy-paste datasets, formulas, & data cleaning without paid add-ins. | Gemini/ChatGPT + Excel/Sheets | Build & analyze a 10×5 College Fest sheet. |
| **5. Build & Deploy App** | Build a Game, Crypto App, or Image Gen in Antigravity, then ship live. | Antigravity + GitHub + Vercel | Build independently & share `.vercel.app` link. |
| **6. Bonus Career Hack** | Save resume in Gemini memory & analyze any live JD via browser sidebar. | Chrome "Ask Gemini" Sidebar | Test suitability against a live job posting. |

---

## 2. Section-by-Section Teaching Notes (Basics Only)

### Section 1: How AI Actually Works & Safety Rules (0:00 – 0:10)
* **Plain-English Explanation:**
  * When you ask Gemini or ChatGPT *"Explain India,"* it doesn't search a single small file—it draws on patterns learned from massive web-scale data to construct a clear summary.
  * **The Right-Handed Writer Proof:** Ask AI for an image of *"a person writing"* and **99.9999%** of the time it draws a right-handed writer, because almost all training photos on the web show right-handed people.
  * Because AI predicts likely patterns instead of checking facts, it can invent wrong details (**hallucinations**).
* **Simple Analogy:** Think of AI like an enthusiastic intern who read the whole internet—fast at first drafts, but sometimes guesses confidently when unsure.
* **Key Rule to Remember:** **Always fact-check AI answers, never paste passwords or private data into free chats, and never push API keys to GitHub.**

---

### Section 2: Free AI Tools Tour & Fun Showcase (0:10 – 0:25)
* **Plain-English Explanation:**
  * **Gemini & ChatGPT:** All-purpose text, coding, and image/data analysis.
  * **Perplexity:** Search-first AI that gives clickable web sources for fact-checking.
  * **DeepL:** High-accuracy translation across languages.
  * **Grok:** Fast real-time Q&A and creative responses.
  * **Microsoft Edge (Copilot):** Built directly into Edge for summarizing webpages.
  * **Midjourney:** Great for art, *but paid*—mention it for awareness and use free alternatives (Gemini / MS Designer) in class.
* **Fun Classroom Demo:** Use **Gemini** live to generate a fun image, music/audio concept, or short video clip so students experience multimodal AI firsthand.

---

### Section 3: Prompting Mastery — 3 Techniques (0:25 – 0:40)
* **1. Golden Rules:** Always include **Role** (*"Act as..."*), **Task** (what to do), **What is needed** (format/length), and **What is NOT needed** (what to exclude).
* **2. Meta-Prompting (AI Writes Your Prompt):** Write a rough 10–15 line idea (e.g., for a game) and ask AI to expand it into a complete, detailed build prompt.
* **3. Reverse Engineering:** Upload an image or data into AI to verify if it's real, find its origin, or locate where to buy/find it.
* **Ready-to-Use Example (Golden Rules):**
  ```text
  Act as a computer science tutor. Explain how Caesar Cipher encryption works in 4 simple steps for beginners. Include one short example with the word "HELLO". Do NOT use advanced math formulas.
  ```

---

### Section 4: AI + Excel & Google Sheets — Free Browser Workflow (0:40 – 0:52)
* **Plain-English Explanation:**
  * Built-in AI in Google Sheets (Gemini side panel) and Excel Copilot require paid plans.
  * Using the **Browser Workflow** (`excel-browser-workflow/excel_ai_workflow.md`), students keep Gemini or ChatGPT open next to Excel/Sheets and copy-paste:
    1. **Generate a 10-row × 5-column dataset** → paste into `A1`.
    2. **Generate exact formulas** (`=SUM`, `=SUMIF`, `=COUNTIF`, `=IF`) by naming the column letters (`A:E`).
    3. **Clean messy rows & summarize insights** by pasting table data back into AI.
* **Key Rule to Remember:** **Tell AI your exact column letters (`A`, `B`, `C`...) so its formulas paste cleanly without errors.**

---

### Section 5: Independent Build in Antigravity → GitHub → Vercel (0:52 – 1:22)
* **Plain-English Explanation:**
  * Every student builds their own project on their own system in **Antigravity**:
    * **Track A:** Browser **Mini-Game** (pure HTML/CSS/JS).
    * **Track B:** **Cryptography / Cipher App** (encrypt/decrypt visualizer).
    * **Track C:** **AI Image Generator** (using free APIs suggested by Antigravity).
  * **Deployment Flow:** Create a **GitHub** repo → paste the repo URL into **Antigravity** to commit & push automatically → import into **Vercel** for a live `.vercel.app` link.
* **Key Rule to Remember:** **Test locally first, check that no secret keys are in your files, then push to GitHub and deploy on Vercel.**

---

### Bonus Career Hack: "Ask Gemini" Browser Sidebar + Memory (1:22 – 1:30)
* **Plain-English Explanation:**
  * Students paste their resume or skills into Gemini and tell it to remember their profile.
  * While browsing any **Job Description (JD)** in Chrome, they open the **Ask Gemini** right sidebar and ask if they are suitable for the role and what skills they are missing.
* **Key Rule to Remember:** **Save your profile in Gemini once, then use the browser sidebar on any live JD for instant fit & gap analysis.**
