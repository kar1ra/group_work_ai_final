# DECISIONS.md

## D1. Stack: Next.js + FastAPI instead of Streamlit
- **Context:** The team wants the UI to match the BrainPath startup design and later merge with it.
- **Decision:** Python FastAPI backend for the agents, Next.js + Tailwind frontend.
- **Why:** Streamlit limits custom layout; a shared stack makes the later merge easier.
- **Trade-off:** More work than a single-file Streamlit app.

## D2. Agents as plain Python functions, not LangGraph (for MVP)
- **Decision:** Each agent is a function/endpoint calling the LLM with its own prompt.
- **Why:** Simpler to debug and test; LangGraph can be added later if needed.

## D3. Gemini API as the LLM
- **Why:** Free key from Google AI Studio.
- **Problem:** The AI assistant suggested `gemini-2.5-flash`. The API returned 404:
  the model is no longer available to new users.
- **How noticed:** Error message from the API during `test2.py`.
- **Fix:** Switched to `gemini-3.5-flash-lite` and moved the model name into one
  constant `MODEL`, so future changes need one edit.
- **Lesson:** Assistant's knowledge of model names can be outdated; check the docs.

## D4. Transcript fetching with language fallback
- **Problem:** First test video had only auto-generated Arabic subtitles,
  so `find_transcript(["en","ru"])` raised `NoTranscriptFound`.
- **Fix:** Try en/ru first, then fall back to any available language.
  Dataset videos must also be checked for subtitles in advance.

## D5. Prompt rewritten after weak questions
- **Problem:** The first Tutor Agent prompt produced memory questions
  ("which four definitions are mentioned?") and a badly worded one
  ("expected sum of points" for a single die roll).
- **Fix:** Prompt now requires three levels (explain / apply with numbers /
  non-obvious moment) and mathematical precision.
- **Remaining issue:** One question still claimed events "die shows 4" and
  "die shows odd" are dependent "despite" P(A∩B)=0. In fact, P(A∩B)=0 is
  exactly why they are dependent. Found by manual checking.

## D6. Math verified by code, not by the LLM
- **Problem:** The LLM makes mistakes in math (see D5).
- **Decision:** The LLM writes the task and the answer as an expression;
  SymPy computes the reference answer. The answer stays on the server.
- **Why:** Removes LLM arithmetic errors from the ground truth; gives a clean
  metric (SymPy vs LLM answer).
- **Known limitation:** `sympify` uses `eval` internally; it must be replaced
  by a safe parser before any public deployment.

## D7. Evaluation design
- Blind rating (1–5) of Tutor vs plain ChatGPT questions, plus a 0/1 math_ok flag.
- Key file with sources stored separately until rating is done.

## D8. Process mistakes (not code)
- Placeholder IDs (`ВСТАВЬ_ID_ВИДЕО`) were left in test scripts and caused
  `VideoUnavailable` errors. Lesson: read error messages for the actual input value.
