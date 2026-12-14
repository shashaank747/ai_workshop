# Option A — Live Build & Iteration Log (Teaching Guide)

Use this log during the workshop to show students how an app is built **iteratively** by prompting, testing, and refining step-by-step.

---

## Step 1: Initial Idea — Racecar Game (*Turbo Dash*)
- **Prompt / Idea:** Build a pure HTML/CSS/JS browser mini-game (Racecar game with steering, nitro boost, oncoming traffic, and high score).
- **Result:** Created `index.html`, `style.css`, and `script.js` with a 60fps `<canvas>` highway racer.

---

## Step 2: Pivot to Classic Snake (*Neon Snake*)
- **Change Requested:** *"How about a snake eating apples and getting longer?"*
- **What Changed:**
  - Replaced the racecar game with **Neon Snake** on a 20×20 grid (`400×400` canvas).
  - Added **Apple spawning**, **Snake growth** on eating apples, **Score & Length** counters, **Best Score** saved in `localStorage`, and **Arrow / WASD + on-screen D-pad** controls.

---

## Step 3: Make It Borderless (No Walls)
- **Change Requested:** *"Make it borderless... no walls."*
- **What Changed:**
  - Updated `step()` in `script.js` so hitting an edge wraps the snake around to the opposite side (`(x + CELLS) % CELLS`) instead of ending the game.
  - Game over now triggers **only** on self-collision.

---

## Next Changes (Live in Class)
*(Add any new tweaks you want to demo live—e.g., speed-up per apple, obstacles, sound effects, or theme toggle!)*
