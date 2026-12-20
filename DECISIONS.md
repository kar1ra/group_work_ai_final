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

## D9. Transcript collection blocked by YouTube mid-batch (2026-12-19)

- **Context:** To compare Tutor Agent questions with plain ChatGPT questions,
  `collect.py` processed 20 dataset videos (10 ru, 10 en).
- **Problem:** The first 8 videos succeeded, then every video failed with
  "Could not retrieve a transcript". The failures were mostly English videos,
  which first suggested a language problem.
- **Misleading diagnostic:** `diag.py` (listing subtitle languages) succeeded
  for failed videos. Listing and downloading are different requests, so the
  diagnostic did not test the operation that was failing.
- **Confirmed cause:** After printing the real exception type, the error was
  `IpBlocked`: YouTube temporarily blocked our IP after rapid requests.
  The first code version also downloaded each transcript twice per video
  and waited only 4 s between videos.
- **Agent mistake:** The AI assistant first advised retries with pauses
  (3 attempts, 30 s). Retrying while blocked does not help. We noticed
  because every retry printed `IpBlocked`.
- **Fix:**
  1. Transcript caching (`@lru_cache`) so each video is downloaded once.
  2. 15 s pause between videos.
  3. Progress saved after every video; finished videos are skipped on re-run.
  4. Exception type printed instead of a truncated message.
    5. Stopping the script (Ctrl+C) and switching to a different network
     (the IP block was tied to the original connection). On the new network
     the same script ran without blocks.
- **Result:** 20/20 videos collected after switching networks. Waiting alone was
  not tested, so we do not know how long the block would have lasted.
  One video had a one-off `TypeError` on the first attempt and passed on the second.
- **Lessons:** A diagnostic must test the same operation that fails; batch jobs
  against external services need caching, pauses and resumability from the
  start; `youtube-transcript-api` is unofficial and can be blocked, especially
  from cloud servers (relevant for deployment). Changing the network (e.g. a mobile hotspot) lifts an IP block immediately;
    retrying on the same IP does not.
## D10. CSV encoding issues (cp1251/cp1252 vs UTF-8)
- **Problem:** Cyrillic text in dataset CSV files was saved in cp1251/cp1252, causing `UnicodeDecodeError` and silently breaking the subtitle filter (showing `РґР°` instead of `да`).
- **How noticed:** Garbled Cyrillic text in console output.
- **Fix:** Added a helper `read_text()` that tries multiple encodings (`utf-8`, `utf-8-sig`, `cp1251`).

## D11. Frontend built on Lovable and mirrored into `frontend/`
- **Context:** Originally we planned a Next.js + Tailwind frontend (`D1`). To iterate faster on the BrainPath UI design, we switched to building and hosting the React/TypeScript frontend in **Lovable** (`https://pixel-perfect-replay-29247.lovable.app`), connected to our local FastAPI backend (`http://127.0.0.1:8000`).
- **Decision:** Keep the live UI hosted on Lovable and mirror the source code inside `frontend/` in the main GitHub repository (excluding `.env`, `node_modules`, and `.lovable`).
- **Known limitation & UI issues:**
  1. When the hosted HTTPS site calls `http://127.0.0.1:8000`, browsers show a Local Network Access prompt that the user must allow.
  2. In `/ask` chat responses, KaTeX/Markdown broke on `\begin{array}`, `\left(`, `\right)`, and block `$$...$$` matrices. Fix: prompt Gemini to format matrices as plain lines (e.g., `[2, 1 | 5]`) and use only simple inline `$...$` math.
- **Why this matters for grading:** Recorded the tool switch and kept the frontend code inside the same repository with no secrets committed.
