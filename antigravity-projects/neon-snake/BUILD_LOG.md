# Option A — Live Build & Iteration Log (Teaching Guide)

Use this log during the workshop to show students how an app is built **iteratively** by prompting, testing, and refining step-by-step.

---

## Step 1: Initial Idea — Classic Snake (*Neon Snake*)
- **Prompt / Idea:** Build a pure HTML/CSS/JS **Neon Snake** game on a 20×20 grid (`400×400` canvas) where the snake eats apples and grows longer.
- **What Was Built:**
  - `index.html`, `style.css`, and `script.js` with **Apple spawning**, **Snake growth**, **Score & Length** counters, **Best Score** saved in `localStorage`, and **Arrow / WASD + on-screen D-pad** controls.

---

## Step 2: Make It Borderless (No Walls)
- **Change Requested:** *"Make it borderless... no walls."*
- **What Changed:**
  - Updated `step()` in `script.js` so hitting an edge wraps the snake around to the opposite side (`(x + CELLS) % CELLS`) instead of ending the game.
  - Game over now triggers **only** on self-collision.

---

## Step 3: Grass Background & Cloud-Shaped Trees and Bushes Around Borders
- **Change Requested:** *"Add grass instead of squares, and realistic cloud-shaped trees and bushes around borders."*
- **What Changed:**
  - Replaced the dark grid squares in `draw()` with a green grass background and subtle grass tufts.
  - Added cloud-shaped trees (with trunks and fluffy multi-puff canopies) and bushes alternating along all four outer borders (while keeping borderless wrap-around movement).

---

## Step 4: Snake Color Settings (4 Colors)
- **Change Requested:** *"In settings of snake game, put option to change the colour of snake — put 4 colours."*
- **What Changed:**
  - Added a 4-color selector (**Green, Blue, Purple, Gold**) to the game overlay in `index.html` and `style.css`.
  - Updated `script.js` so clicking any color swatch immediately updates the snake's head and body colors.

---

## Step 5: Wide Playground (Stretch Side to Side)
- **Change Requested:** *"Make the playground wide — stretch from side."*
- **What Changed:**
  - Expanded the canvas to `800×440` (`40×22` grid) and set `.game-wrapper` and `canvas` to stretch across `96vw` in `style.css`.
  - Updated `script.js` to use separate `COLS` and `ROWS` for apple spawning and borderless wrap-around.

---

## Step 6: Seasons in Game Settings
- **Change Requested:** *"Add seasons in game in settings."*
- **What Changed:**
  - Added a 4-season selector (**Spring, Summer, Autumn, Winter**) to the game overlay in `index.html` and `style.css`.
  - Updated `script.js` with a `SEASONS` theme map that changes the ground, tufts, and border trees dynamically.

---

## Step 7: No Scrollable Screen (Fit to Viewport)
- **Change Requested:** *"There should not be scrollable screen."*
- **What Changed:**
  - Locked `html, body` to `height: 100vh; overflow: hidden;` in `style.css`.
  - Constrained `canvas` with `max-height: calc(100vh - 185px)` so the HUD, playground, and D-pad fit in one screen without scrolling.

---

## Step 6: Seasons in Game Settings
- **Change Requested:** *"Add seasons in game in settings."*
- **What Changed:**
  - Added a 4-season selector (**Spring, Summer, Autumn, Winter**) to the game overlay in `index.html` and `style.css`.
  - Updated `script.js` with a `SEASONS` theme map that changes the ground, tufts, and border trees dynamically.

---

## Step 7: No Scrollable Screen (Fit to Viewport)
- **Change Requested:** *"There should not be scrollable screen."*
- **What Changed:**
  - Locked `html, body` to `height: 100vh; overflow: hidden;` in `style.css`.
  - Constrained `canvas` with `max-height: calc(100vh - 185px)` so the HUD, playground, and D-pad fit in one screen without scrolling.

---

## Step 8: Random Middle Trees & Auto-Detour
- **Change Requested:** *"Add some trees in middle in random places of playground; when snake is in the line of a tree, it automatically goes around the tree and follows the same path."*
- **What Changed:**
  - Added `spawnMiddleTrees()` in `script.js` to place 6 random cloud-shaped trees in the middle of the playground (avoiding the start area and apples).
  - Added auto-detour logic in `step()` so if the snake's next cell is a middle tree, it automatically sidesteps around it and continues on its path.

---

## Step 9: Realistic Snake Head & Tapered Body
- **Change Requested:** *"Make head of snake and make the snake realistic."*
- **What Changed:**
  - Updated `draw()` in `script.js` to render a realistic rounded snake head with directional eyes, pupils, and a forked red tongue.
  - Replaced blocky squares with smooth, alternating-scale circular segments that taper down toward the tail.

---

## Step 8: Random Middle Trees & Auto-Detour
- **Change Requested:** *"Add some trees in middle in random places of playground; when snake is in the line of a tree, it automatically goes around the tree and follows the same path."*
- **What Changed:**
  - Added `spawnMiddleTrees()` in `script.js` to place 6 random cloud-shaped trees in the middle of the playground (avoiding the start area and apples).
  - Added auto-detour logic in `step()` so if the snake's next cell is a middle tree, it automatically sidesteps around it and continues on its path.

---

## Step 9: Realistic Snake Head & Tapered Body
- **Change Requested:** *"Make head of snake and make the snake realistic."*
- **What Changed:**
  - Updated `draw()` in `script.js` to render a realistic rounded snake head with directional eyes, pupils, and a forked red tongue.
  - Replaced blocky squares with smooth, alternating-scale circular segments that taper down toward the tail.

---

## Step 10: 3D Isometric View
- **Change Requested:** *"Turn this 2D game into 3D and keep 2D isometric view."*
- **What Changed:**
  - Added `toIso(gx, gy)` isometric projection in `script.js` with a 3D grass slab (shaded left/right depth edges).
  - Rendered 3D-shaded apples, cloud-shaped trees, bushes, and tapered snake segments with drop shadows, depth-sorted in painter's order (`x + y`).

---

## Step 11: Full-Screen Non-Scrollable Layout
- **Change Requested:** *"Make it full screen but not scrollable screen."*
- **What Changed:**
  - Set `.game-wrapper` to `100vw × 100vh` and `.canvas-container` to `flex: 1; min-height: 0;` in `style.css` so the game fills the entire screen with zero scrolling.

---

## Step 12: Remove Bottom Arrows & Scale Grass Block to Full Screen
- **Change Requested:** *"Remove those arrows that are on the bottom and make that grass block full screen (not scrollable)."*
- **What Changed:**
  - Removed the `.dpad` arrow buttons from `index.html`.
  - Added `resizeCanvas()` in `script.js` so `TILE_W`, `TILE_H`, `ORIGIN_X`, and `ORIGIN_Y` dynamically scale the 3D isometric grass block to fill the entire viewport.

---

## Step 13: Switch Back to Standard 2D Horizontal View
- **Change Requested:** *"Don't make it 2D isometric; make it 2D horizontal so arrow keys aren't confusing."*
- **What Changed:**
  - Replaced isometric projection with a full-screen 2D horizontal grid (`COLS × ROWS` scaled to the viewport) in `script.js` so `Up / Down / Left / Right` arrow keys match the screen directly.

---

## Next Changes (Live in Class)
*(Add any new tweaks you want to demo live—e.g., speed-up per apple, obstacles, sound effects, or theme toggle!)*
