# REFLECTION.md

## What we delegated to the AI agent
- **Backend scaffolding:** the FastAPI server, the four agent endpoints
  (`/context`, `/questions`, `/task`, `/check`) and later `/chips`, `/ask`,
  `/summary`, all written by an AI assistant from our descriptions.
- **Prompts:** the prompts for the Context, Tutor and Assessment agents.
- **Evaluation tooling:** `collect.py`, `build_sheet.py` and `analyze.py`
  for the blind comparison of Tutor Agent questions and plain ChatGPT questions.
- **Frontend draft:** a Lovable-generated React app in the BrainPath style.
- **Documentation drafts:** templates for DECISIONS.md, AGENTS.md and this file.
  We checked them against what actually happened and edited them.

What we did ourselves: choosing the idea and architecture, getting API keys,
running every script, building the 43-video dataset, checking outputs by hand,
and deciding what to change after each failure.

## Where the agent got it wrong (with examples)
1. **Outdated model name (D3).** The assistant suggested `gemini-2.5-flash`;
   the API returned 404 because the model was no longer available to new
   users. We noticed from the error message and moved the name into one
   constant.
2. **Math errors in generated questions (D5).** The Tutor Agent wrote
   "expected sum of points" for a single die roll, and claimed that the events
   "die shows 4" and "die shows odd" are dependent "despite" P(A∩B)=0, while
   P(A∩B)=0 is exactly why they are dependent. We found both by reading the
   output. This is why answers are now computed with SymPy.
3. **Wrong advice on a YouTube IP block (D9).** The assistant suggested
   retrying with pauses. Retrying while blocked does not help; the block was
   only lifted when we switched networks. The assistant also first guessed a
   language problem, and its diagnostic script tested a different operation
   (listing subtitles) from the one that was failing (downloading them).
   Its first version of `collect.py` also downloaded every transcript twice
   and had no resume logic.
4. **Frontend built the wrong scenario.** Lovable's first version was
   "enter a video ID, get questions" instead of "topic, find video, notes,
   questions". Our prompt described only the API shapes, not the user flow.
   A detailed prompt with the flow, screens and rules fixed it.
5. **Placeholders left in code (D8).** Template values like `ВСТАВЬ_ID_ВИДЕО`
   caused confusing errors; we had to read the error text to see the actual input.
6. **Encoding (D10).** The dataset's Cyrillic text was corrupted, which would
   have silently broken the subtitle filter.

## What worked well
- Testing each agent separately on `/docs` before connecting anything.
- Checking math with code instead of trusting the LLM.
- Making batch scripts resumable (progress saved after every video).
- Writing down failures in DECISIONS.md while they were fresh.
- Detailed, rule-based prompts (explicit endpoints, "do not add features")
  gave much more predictable results from the frontend generator.

## What we would do differently
- Write PLAN.md and the API contract before generating any code. The first
  plan existed only verbally and was formalised after the first tests.
- Add caching, pauses and resume to any script that calls external services
  from the start.
- Put a diagnostic on the exact operation that fails, not a similar one.
- Describe the user flow, not only the API, when prompting a UI generator.
- Verify model names and library versions in the official docs instead of
  trusting the assistant's memory.
- Start the evaluation earlier, because it takes the most manual time.

## Honest limitations
- **Sample size:** [N] videos (about 10 ru and 10 en), 3 questions each;
  too small for statistical claims.
- **Subjective rating:** relevance and depth are human scores on a 1-5 scale
  by [one/two] rater(s); the blind setup reduces bias but does not remove it.
- **Transcripts:** only the first 15,000 characters are used, so long videos
  are seen partially; one video's transcript is cut off at 05:54.
- **YouTube access:** `youtube-transcript-api` is unofficial and can be
  blocked, especially from cloud servers, so a hosted deployment is risky.
  The demo should run locally or use pre-saved transcripts.
- **Unverified parts:** `/chips`, `/ask` and `/summary` [have / have not] been
  checked for factual and math errors; the frontend has not been connected to
  the real backend (it uses demo mode).
- **Security:** `sympify` is used on user input and must be replaced with a
  safe parser before any public deployment.
- **Results:** [fill in after analyze.py: Tutor vs ChatGPT relevance, depth,
  error rate; and the error rate of SymPy-checked tasks].
