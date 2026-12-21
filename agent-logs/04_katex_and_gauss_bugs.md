# Agent Log 04: Live Testing Bugs (KaTeX & Gaussian Elimination)

## Goal
Test the live BrainPath frontend connected to the local FastAPI backend and log any rendering or math-logic bugs before code freeze.

## Bugs caught during live testing
1. **Wrong variable in Gaussian elimination question (`/questions`):**
   - The model generated a 3-variable matrix `[0, 0, 1, 3 | 5]` representing `x1, x2, x3`, and then asked the student about `x4 = 2` (a variable that does not exist in the system).
   - **Logged in:** `errors.md` (item #22).
   - **Lesson:** Prompts must explicitly instruct the LLM to verify the number of variables/columns before generating follow-up questions.

2. **KaTeX / Markdown rendering bug in tutor chat (`/ask`):**
   - Responses containing `\begin{array}`, `\left(`, `\right)`, and block `$$...$$` matrices broke the frontend math renderer and displayed raw/garbled LaTeX.
   - **Fix:** Updated our formatting rule (in `AGENTS.md` and the `/ask` system prompt) to forbid `\begin{array}` and block matrices, instructing Gemini to output matrices as plain lines like `[2, 1 | 5]` and use simple inline `$...$` formulas only.
   - **Logged in:** `errors.md` (item #23) and `DECISIONS.md` (`D11`).

## Lesson learned
Even when backend API calls return `200 OK` and the math looks valid in JSON, live UI testing is essential to catch formatting mismatches between LLM output and frontend renderers.
