# Project Plan: AI Tutor for YouTube Lectures

## 1. Goal and Problem
**Problem:** STEM students watch YouTube lectures passively: they lose focus, cannot ask questions, and do not get hands-on practice.

**Goal:** A system that turns video into active learning: breaks down the content, asks questions along the way, and tests understanding with practice problems.

**Target Users:** Russian- and English-speaking IT and Mathematics students.

**Success Criterion:** The Tutor Agent's questions are more relevant and deeper than standard ChatGPT, and practice problems are verified without mathematical errors.

## 2. Architecture

```
Topic → [Curriculum Agent] → list of videos
↓
Video selection → [Context Agent] → key concepts, complex parts
↓
[Tutor Agent] → 3 questions, answers to student questions
↓
[Assessment Agent] → practice problem → verification (SymPy) → XP
```

| Component | Function | Technologies |
|---|---|---|
| Curriculum Agent | Searches videos by topic, filters by subtitles | YouTube Data API v3 |
| Context Agent | Downloads transcript, extracts key points | youtube-transcript-api + LLM |
| Tutor Agent | Generates questions, answers student queries | LLM (Gemini) |
| Assessment Agent | Generates problems, verifies answers via code | LLM + SymPy |
| Backend | Combines agents into an API | FastAPI (Python) |
| Frontend | BrainPath-style interface | React/TypeScript on Lovable (see D11)|

**Key Design Decision:** The LLM creates the problem and writes the answer as a symbolic expression, while SymPy performs the actual calculation. The ground-truth answer is stored on the server.

## 3. Roles

| Who | Area | Deliverable |
|---|---|---|
| Rabina | Backend and frontend | FastAPI agents, SymPy check, evaluation scripts, Lovable/React UI, API connection |
| Zhansulu | Dataset and frontend | 43-video dataset (topics, video selection), part of the UI, final completion of the website |
| Karina | Evaluation, QA, report | ChatGPT baseline questions, blind rating, reflection, presentation, testing, final repository check |

## 4. Stages

**Stage 0. Preparation**
- API keys (Gemini, YouTube), GitHub repository, `.env` in `.gitignore`.
- Agree on the API format (JSON contract) to enable parallel development.

**Stage 1. Core Backend** (core part completed)
- Transcript fetching, Context Agent, Tutor Agent, Assessment Agent.
- Testing each endpoint via `/docs`.

**Stage 2. Curriculum Agent**
- `/search` endpoint: topic → videos with EN/RU subtitles.

**Stage 3. Frontend** (in parallel with Stages 1–2)
- Start with mock data, then connect to the real API.
- Screens: home, video selection, questions, practice problem, results.

**Stage 4. Evaluation**
- Dataset of 20–30 videos (CSV).
- Comparison of Tutor vs. ChatGPT questions (blind rating on a 1–5 scale).
- Calculation of problem error rate.

**Stage 5. Stretch Goals** (time permitting)
- XP, streaks, achievements.
- Bilingual interface (RU/EN).

**Stage 6. Submission**
- Deployment or demo video.
- Final report and presentation.

## 5. Metrics

| Metric | How It Is Measured |
|---|---|
| Question Relevance | 1–5 blind rating, Tutor vs. ChatGPT |
| Question Depth | 1–5 rating on the same set of questions |
| Share of Questions with Errors | Manual check, `math_ok` (0/1) |
| Problem Error Rate | Discrepancy between LLM answer and SymPy ground truth |
| Transcript Coverage | Share of dataset videos with a successfully downloaded transcript |

## 6. Risks and Fallbacks

| Risk | Mitigation |
|---|---|
| Transcript unavailable | Pick another video; allow manual text input |
| YouTube blocks cloud servers | Run the demo locally or show a screen recording |
| Model makes math mistakes | SymPy verification; separate error metric for the report |
| Outdated model names | Store the model name in a single `MODEL` constant |
| Free API key rate limits | Cache responses; avoid redundant requests |
| Running out of time | Priority: MVP pipeline first, then evaluation, then stretch goals |

## 7. Deliverables
1. Working pipeline (live demo or link).
2. Code repository with a README.
3. Dataset and evaluation results.
4. Report: problem, architecture, metrics, identified errors, limitations.
5. Presentation.

## 8. MVP Definition of Done
The user enters a topic, sees a list of videos, receives 3 questions and one practice problem, submits an answer, and gets automated verification from the system.

## Final Status (Code Freeze)
- **MVP pipeline — Completed:** FastAPI backend (`main.py`) with 8 working endpoints (`/search`, `/context`, `/questions`, `/summary`, `/chips`, `/task`, `/check`, `/ask`), Gemini API integration, YouTube transcript extraction with caching/resumability, and SymPy math verification.
- **Frontend — Completed:** React/TypeScript UI built and hosted on Lovable (`https://pixel-perfect-replay-29247.lovable.app`) and mirrored inside `frontend/` (without `.env`, `node_modules`, or `.lovable`).
- **Evaluation — Completed:** 20 videos (10 RU, 10 EN), 120 blind-rated questions (`rating_sheet.csv`, `key.csv`, `results.txt`), and full error log (`errors.md`).
- **Known scope limitation:** Live AI mode connects the hosted Lovable UI to the locally running FastAPI server (`http://127.0.0.1:8000`); without the local backend running, the site falls back to Demo mode.
