# AI + Excel & Google Sheets — 100% Free Browser Workflow

> **Why this workflow?**  
> Built-in AI features in Google Sheets (Gemini side panel) and Microsoft Excel (Copilot / paid ChatGPT add-ins) require paid plans. This **Browser Workflow** works for **every student for free** using **ChatGPT** or **Google Gemini** in a normal browser tab alongside Excel or Google Sheets—no paid add-ins, no Apps Script, and no API keys required.

---

## Demo Scenario: College Fest Student & Fee Tracker

**Goal:** Build, calculate, clean, and analyze a 10-student event tracker in under 10 minutes using copy-paste prompts.

---

## Step 1: Generate a Ready-to-Paste Dataset

Open **Gemini** or **ChatGPT** in your browser and paste this prompt:

```text
Act as a college event coordinator. Create a clean 10-row, 5-column dataset for a College Tech Fest in CSV/table format that I can copy and paste directly into Excel or Google Sheets.

Columns:
1. Student_Name
2. Department (mix of CS, ECE, ME, BCA)
3. Event (Hackathon, Robotics, Quiz, Poster)
4. Fee_Paid (numbers between 100 and 500)
5. Attendance_Pct (numbers between 55 and 100)

Output ONLY the table/CSV with headers. No extra explanation.
```

**Classroom Action:**
1. Click **Copy** on the AI's table (or select the CSV block).
2. Click cell **`A1`** in Excel or Google Sheets and press **`Ctrl + V`**.
   *(If pasting CSV text into Excel: select Column A → **Data** tab → **Text to Columns** → **Delimited** → **Comma** → **Finish**.)*

---

## Step 2: Generate Exact Excel / Sheets Formulas (No Memorizing!)

Tell the AI your exact column letters so it writes formulas you can paste straight into your sheet:

```text
My Excel / Google Sheets table is in A1:E11 with these columns:
- A: Student_Name
- B: Department
- C: Event
- D: Fee_Paid
- E: Attendance_Pct

Give me ready-to-paste formulas for:
1. Total Fee_Paid collected (cell D12)
2. Total Fee_Paid collected from the "CS" department only
3. Count of students with Attendance_Pct >= 75
4. A new column F ("Status"): show "Eligible" if Attendance_Pct >= 75, otherwise "Low Attendance" (for row 2, so I can drag down)

Give only the exact formulas and which cell to paste each into.
```

**Expected Formulas (for Instructor Reference):**
- **Total Fee (`D12`):** `=SUM(D2:D11)`
- **CS Department Fee:** `=SUMIF(B2:B11, "CS", D2:D11)`
- **Count Attendance >= 75:** `=COUNTIF(E2:E11, ">=75")`
- **Eligibility Status (`F2`):** `=IF(E2>=75, "Eligible", "Low Attendance")`

---

## Step 3: Clean Messy Data & Get Instant Insights

### A. Clean Messy Text Data
Copy messy rows (inconsistent capitalization, extra spaces, mixed phone/department formats) and paste them into Gemini/ChatGPT with:

```text
Clean this table data for Excel:
- Fix capitalization (Title Case for names, UPPERCASE for departments like CS, ECE)
- Remove extra spaces and duplicate rows
- Output ONLY a clean table I can paste back into Excel.

[PASTE MESSY ROWS HERE]
```

### B. Analyze & Summarize Insights
Copy your `A1:F11` table and paste it into Gemini/ChatGPT:

```text
Analyze this student event table and give me 3 quick insights:
1. Which department paid the highest total fees?
2. Which event is most popular?
3. How many students are marked "Low Attendance"?

[PASTE TABLE HERE]
```

---

## Key Rule for Students
> **Never paste real personal student phone numbers, Aadhaar/ID numbers, passwords, or private financial records into free AI chats.** Always use sample or anonymized data for classroom practice.
