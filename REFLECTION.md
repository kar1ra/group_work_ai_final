# Reflection

## 1. What we delegated to AI agents vs. what we did ourselves

From the start, we used AI tools for the repetitive scaffolding and scripts so we could spend our time on the actual product decisions, testing, and evaluation.

The AI agents wrote the FastAPI server and the initial endpoints (`/context`, `/questions`, `/task`, `/check`), plus `/chips`, `/ask`, and `/summary` later on. They also drafted the first system prompts for the Context, Tutor, and Assessment agents, wrote our evaluation scripts (`collect.py`, `build_sheet.py`, and `analyze.py`), built a React UI draft in Lovable styled after BrainPath (dark blue-grey buttons, light blue background, white cards), and gave us rough templates for `AGENTS.md`, `DECISIONS.md`, and this reflection, which we then edited to match what actually happened.

On our side, we chose the idea and the architecture (React/TypeScript on Lovable (see D11) instead of Streamlit so it would fit the BrainPath design), set up our API keys in `.env`, ran every script locally, put together the 43-video dataset, rated all 120 questions by hand in a blind setup, checked the outputs ourselves, and decided how to fix things whenever something broke.

## 2. Where the agent failed

A lot of our engineering time went into catching mistakes the AI made very confidently.

**Outdated model name (D3).** Early on, the assistant suggested `gemini-2.5-flash`. When we ran `test2.py`, the API returned `404` because that model was no longer available to new users. We switched to `gemini-3.5-flash-lite` and moved the model name into a single `MODEL` constant in `main.py` so future changes only need one edit.

**Math mistakes in generated questions (D5, D6).** Our first Tutor Agent prompt asked for the "expected sum of points" on a single die roll. Later, it claimed that "die shows 4" and "die shows odd" are dependent despite $P(A \cap B) = 0$, when that is actually why they are dependent. That convinced us not to trust LLM arithmetic at all: now the LLM writes the problem and a symbolic expression, and SymPy computes the reference answer on the server.

**A mistake even our human rater missed (question 109).** During the blind rating, we marked all 120 questions as mathematically correct. A later SymPy check caught that question 109 (eigenvalues of a 4×4 matrix) is unsolvable as stated: the eigenvalues are 4 and three roots of an irreducible cubic, so the clean answer the question expects does not exist. Two more questions (11 and 86) were solvable, just badly worded with confusing notation and an irrelevant given vector.

**Wrong advice during a YouTube IP block (D9).** Halfway through collecting transcripts for 20 videos, `collect.py` succeeded on the first 8 and then failed on the rest. Since most failures were English videos, we initially thought it was a language issue. Worse, the diagnostic script (`diag.py`) checked listing subtitles instead of downloading them, so it passed on videos that were actually failing. Once we printed the real exception type, it turned out to be `IpBlocked`. The assistant advised retrying with 30-second pauses, which does nothing while your IP is blocked. Its first version of `collect.py` also downloaded every transcript twice with only a 4-second pause. Adding `@lru_cache`, a 15-second pause, resumable progress saving, and switching networks (hotspot) fixed it and got us 20/20 videos.

**Wrong UI flow in Lovable.** Our first prompt to Lovable only described the API JSON shapes instead of how a student actually uses the app. As a result, it built "enter a video ID -> get questions" instead of the full flow: topic, find video, notes, questions. Writing a detailed prompt with the actual screens, endpoints, and rules fixed it.

**Russian typos and hallucinations in `/summary` and `/ask`.** On a spot check, the math was right, but the output had a duplicated name ("Христиан Кристиан Гюйгенс"), a typo ("Пакаль" instead of "Паскаль"), small Russian grammar slips, a preamble our prompt explicitly banned, and a shallow answer to "why do we square in the variance?". Fluent text is not the same as accurate text.

**Small process bugs (D8, D10).** We also left placeholder strings like `ВСТАВЬ_ID_ВИДЕО` in test scripts (causing `VideoUnavailable`) and hit broken Cyrillic encoding (`РґР°` instead of `да`), which would have quietly broken the subtitle filter.

## 3. What worked well and what we would do differently

What helped the most was keeping things testable and verifiable. Testing each endpoint separately in `/docs` before connecting the frontend made debugging much easier. Checking math with SymPy instead of trusting the LLM caught an error we missed by eye. Making batch scripts resumable (saving progress after every video) saved us from starting over when YouTube blocked our IP. Writing failures down in `DECISIONS.md` while they were fresh made this reflection accurate, and hiding the source key during blind rating kept our scoring more honest. Finally, strict prompts with explicit endpoints, user flows, and rules like "do not add extra features" gave way better results than vague descriptions.

If we started over, we would do a few things differently:
1. Write `PLAN.md` and the API contract before generating any code. Our first plan was mostly verbal and only got written down properly after the initial tests.
2. Add caching, pauses, and resume logic from day one to any script that calls an external service.
3. Put diagnostics on the exact operation that fails, not a similar one.
4. Check model names and library versions in the official docs instead of trusting the agent's memory.
5. Run SymPy checks before manual rating, not after, and use at least two raters.
6. Start the evaluation earlier, since manual rating took far more time than writing the code.

## 4. Evaluation results

We rated 120 questions blindly: 60 from the Tutor Agent and 60 from plain ChatGPT, across 20 videos (10 RU, 10 EN, 3 questions per video per system). Relevance and depth were scored on a 1–5 scale, and math error rate is the share of questions with `math_ok = 0` after the SymPy check.

| Group | n | Relevance | Depth | Math error % |
| --- | --- | --- | --- | --- |
| Tutor (all) | 60 | 3.62 | 4.02 | 1.7 |
| ChatGPT (all) | 60 | 3.35 | 2.72 | 0.0 |
| Tutor, English | 30 | 3.53 | 4.03 | 0.0 |
| Tutor, Russian | 30 | 3.70 | 4.00 | 3.3 |
| ChatGPT, English | 30 | 3.20 | 2.90 | 0.0 |
| ChatGPT, Russian | 30 | 3.50 | 2.53 | 0.0 |

Tutor questions were clearly deeper (+1.30 on a 5-point scale). The relevance gap (+0.27) is small and sits within the noise we would expect from one rater and 60 questions per group. The only math error found was in Tutor question 109, and SymPy caught it, not the human rater.

## 5. Honest limitations

The dataset is small (20 videos, 120 questions), so we cannot make strong statistical claims and did not run significance tests. One team member did all the rating while knowing how the system works; blinding (shuffled order, hidden key) reduces bias, but does not remove it. Also, ChatGPT's 0.0% math error rate does not prove it is more reliable: out of roughly 20 computational questions we checked with SymPy, only one came from ChatGPT because it mostly asked conceptual questions, so its math was barely tested. Even manual checking is not enough on its own, since errors in non-computational questions can still slip past us.

On the technical side, we only pass the first 15,000 characters of each transcript to the LLM, so long videos are only partially seen (and one transcript cuts off at 05:54). `youtube-transcript-api` is unofficial and easily blocked, especially on cloud servers, which makes a hosted deployment risky. Our newer endpoints (`/chips`, `/ask`, `/summary`) were only spot-checked on one video, where we still saw misspelled names and Russian grammar errors, so they need human review before going to students.

When we connected the live Lovable frontend to our local FastAPI backend, we got `200 OK` on all endpoints, but we also discovered a KaTeX rendering bug on `\begin{array}` matrices. In addition, without the local Python server running, only Demo mode works.

Finally, `sympify` uses `eval` internally and must be replaced with a safe parser before any public deployment. All API keys stay in `.env` and were never committed.

## 6. Final thoughts on the tools

Agentic coding tools saved us a lot of time on boilerplate-building a FastAPI skeleton, evaluation scripts, and a React draft took hours instead of days. At the same time, they are not reliable as a source of truth. Whenever we accepted an output without checking (model names, retry logic during an IP block, Russian grammar, or math), something quietly broke. The workflow that worked best for us was letting the agent write the repetitive code while verifying everything critical with real tests, real error logs, and SymPy.
