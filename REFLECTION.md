# Reflection

## What we delegated to the AI agent

- **Backend scaffolding:** the FastAPI server, the four agent endpoints (`/context`, `/questions`, `/task`, `/check`), and later `/chips`, `/ask`, and `/summary`, all written by an AI assistant from our descriptions.
- **Prompts:** the prompts for the Context, Tutor, and Assessment agents.
- **Evaluation tooling:** `collect.py`, `build_sheet.py`, and `analyze.py` for the blind comparison of Tutor Agent questions and plain ChatGPT questions.
- **Frontend draft:** a Lovable-generated React app in the BrainPath style.
- **Documentation drafts:** templates for `DECISIONS.md`, `AGENTS.md`, and this file. We checked them against what actually happened and edited them.

**What we did ourselves:** choosing the idea and architecture, getting API keys, running every script, building the 43-video dataset, rating all 120 questions by hand, checking outputs, and deciding what to change after each failure.

---

## Where the agent got it wrong (with examples)

- **Outdated model name (D3).** The assistant suggested `gemini-2.5-flash`; the API returned `404` because the model was not available to new users. We noticed from the error message and moved the model name into one constant (`MODEL`).
- **Math errors in generated questions (D5).** The Tutor Agent wrote *"expected sum of points"* for a single die roll, and claimed that the events *"die shows 4"* and *"die shows odd"* are dependent *"despite"* $P(A \cap B) = 0$, while $P(A \cap B) = 0$ is exactly why they are dependent. We found both by reading the output. This is why answers are now computed with SymPy instead of by the LLM.
- **An error that the human rater missed (question 109).** During the blind rating we marked every question as mathematically correct. A later SymPy check showed that question 109 (eigenvalues of a $4 \times 4$ matrix) is unsolvable as stated: the eigenvalues are `4` and the three roots of an irreducible cubic, so the "nice" answer the question expects does not exist. A human reading quickly did not catch it. Two more questions (11 and 86) were solvable but badly stated (confusing notation; an irrelevant given vector).
- **Wrong advice on a YouTube IP block (D9).** The assistant suggested retrying with pauses. Retrying while blocked does not help; the block was only lifted when we switched networks. The assistant also first guessed a language problem, and its diagnostic script tested a different operation (listing subtitles) from the one that was failing (downloading them). Its first version of `collect.py` also downloaded every transcript twice and had no resume logic.
- **Frontend built the wrong scenario.** Lovable's first version was *"enter a video ID, get questions"* instead of *"topic, find video, notes, questions"*. Our prompt described only the API shapes, not the user flow. A detailed prompt with the flow, screens, and rules fixed it.
- **Text-quality errors in `/summary` and `/ask`.** On a spot check the math was correct, but the output contained a duplicated name (*"Христиан Кристиан Гюйгенс"*), a misspelled name (*"Пакаль"* instead of *"Паскаль"*), grammar slips in Russian, a preamble that the prompt forbade, and a shallow answer to *"why do we square in the variance?"*. Fluent output is not the same as correct output.
- **Placeholders left in code (D8).** Template values like `ВСТАВЬ_ID_ВИДЕО` caused confusing errors; we had to read the error text to see the actual input.
- **Encoding (D10).** The dataset's Cyrillic text was corrupted (`РґР°` instead of `да`), which would have silently broken the subtitle filter.

The full list is in `errors.md`.

---

## What worked well

- Testing each agent separately on `/docs` before connecting anything.
- Checking math with code (SymPy) instead of trusting the LLM. It found an error that our manual rating had missed.
- Making batch scripts resumable (progress saved after every video).
- Writing down failures in `DECISIONS.md` while they were fresh.
- Detailed, rule-based prompts (explicit endpoints, *"do not add features"*) gave much more predictable results from the frontend generator.
- Blind rating: the key was hidden until all 120 questions were rated.

---

## What we would do differently

- Write `PLAN.md` and the API contract before generating any code. The first plan existed only verbally and was formalised after the first tests.
- Add caching, pauses, and resume to any script that calls external services from the start.
- Put a diagnostic on the exact operation that fails, not a similar one.
- Describe the user flow, not only the API, when prompting a UI generator.
- Verify model names and library versions in the official docs instead of trusting the assistant's memory.
- Run the SymPy check on every computational question before rating, not after.
- Use at least two raters.
- Start the evaluation earlier, because it takes the most manual time.

---

## Results

120 questions were rated blindly (60 from the Tutor Agent, 60 from plain ChatGPT), 20 videos (10 ru, 10 en), 3 questions per video per system. Scores: relevance and depth on a 1–5 scale; math error rate = share of questions with `math_ok = 0` after the SymPy correction.

| Group | n | Relevance | Depth | Math error % |
| :--- | :---: | :---: | :---: | :---: |
| Tutor (all) | 60 | 3.62 | 4.02 | 1.7 |
| ChatGPT (all) | 60 | 3.35 | 2.72 | 0.0 |
| Tutor, English | 30 | 3.53 | 4.03 | 0.0 |
| Tutor, Russian | 30 | 3.70 | 4.00 | 3.3 |
| ChatGPT, English | 30 | 3.20 | 2.90 | 0.0 |
| ChatGPT, Russian | 30 | 3.50 | 2.53 | 0.0 |

Tutor questions were clearly deeper (**+1.30** on a 5-point scale). The relevance difference (**+0.27**) is small and within the noise we would expect from one rater and 60 questions per group. The only math error found was in a Tutor question (question 109), and it was found by SymPy, not by the human rater.

---

## Honest limitations

- **Sample size:** 20 videos (10 ru, 10 en), 3 questions per video per system, 120 questions in total; too small for statistical claims. We did not run significance tests.
- **One rater:** all ratings were made by one team member, who also knew how the system works. The blind setup (shuffled order, hidden key) reduces bias but does not remove it.
- **The ChatGPT 0.0% error rate is not evidence that ChatGPT is more reliable.** We verified roughly 20 computational questions with SymPy, and only one of them came from ChatGPT, because ChatGPT mostly asked conceptual questions. Its math was barely tested.
- **Manual checking is not enough:** the human rater marked 100% of questions as correct, and SymPy then found an error. Some errors in non-computational questions can still be undetected.
- **Transcripts:** only the first 15,000 characters are used, so long videos are seen partially; one video's transcript is cut off at 05:54.
- **YouTube access:** `youtube-transcript-api` is unofficial and can be blocked, especially from cloud servers, so a hosted deployment is risky. The demo should run locally or use pre-saved transcripts.
- **`/chips`, `/ask`, `/summary`:** spot-checked on one video only. The math was correct, but we found misspelled proper names and Russian grammar errors, so their output needs a human reading before it is shown to students. They were not evaluated at scale.
- **Frontend:** the Lovable site has not been tested against the real backend in a hosted setting; it runs in demo mode, and the real backend runs locally.
