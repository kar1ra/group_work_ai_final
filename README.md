# BrainPath — AI Tutor for YouTube Lectures

BrainPath turns passive YouTube watching (math & IT lectures) into active learning. Given a topic and a video, it extracts key concepts, generates multi-level reflection questions, creates a concise summary and quick-answer chips, provides an interactive math tutor chat, and generates math tasks whose answers are verified by SymPy instead of an LLM.

- **Live frontend (Lovable):** https://pixel-perfect-replay-29247.lovable.app
- **Frontend source mirror:** `frontend/`
- **Backend:** FastAPI (Python) running locally on `http://127.0.0.1:8000`

## Setup (Clean Machine, Windows PowerShell)

1. Clone the repository and open PowerShell in its root folder.
2. Create and activate a virtual environment, then install dependencies:
   powershell
   python -m venv venv
   .\venv\Scripts\python.exe -m pip install -r requirements.txt
   
3. Copy `.env.example` to `.env` and add your Gemini API key:
   text
   GEMINI_API_KEY=your_key_here
   
4. Start the backend server:
   powershell
   .\venv\Scripts\python.exe -m uvicorn main:app --reload
   
   Keep this PowerShell window open while using the app.
5. Open https://pixel-perfect-replay-29247.lovable.app, turn **off** **Demo mode** in the top-right corner, and click **Allow** if the browser asks for Local Network Access to `127.0.0.1:8000`.

## Evaluation Pipeline
- `collect.py` — downloads transcripts for 20 dataset videos (10 RU, 10 EN) with caching, pauses, and resume support.
- `build_sheet.py` — shuffles Tutor Agent and plain ChatGPT questions into `rating_sheet.csv` and hides the source mapping in `key.csv`.
- `analyze.py` — computes relevance, depth, and math error rate (saved in `results.txt`).
- `errors.md` — full log of errors found in model output and in the AI assistant's advice.

## Key Libraries & Services
- `fastapi`, `uvicorn` — backend API server
- `google-genai` — Gemini API client
- `youtube-transcript-api` — YouTube subtitle extraction
- `sympy` — symbolic math verification for ground-truth answers
- `python-dotenv` — environment variable loading
- React / TypeScript (Lovable) — frontend UI

## Team and contributions

- **Rabina** built the FastAPI backend and the agents (context, tutor, assessment, chips, ask, summary, search, SymPy answer check), the evaluation scripts (collect.py, build_sheet.py, analyze.py), and most of the frontend (Lovable / React): screens, design, RU/EN/KZ interface, connection to the API. She also ran the backend/frontend integration and live testing.
- **Zhansulu** collected the video dataset (topics, video selection, subtitle check), built part of the frontend, and in the final stage completed and polished the website. She also updated AGENTS.md.
- **Karina** built the ChatGPT baseline (asked ChatGPT for questions on the same videos and collected them into a question dataset), rated the questions in the blind evaluation, wrote the final report (REFLECTION.md) and the presentation, tested the product, and checked the final repository.

All AI-assisted work was reviewed and tested by the team; see REFLECTION.md and errors.md.
## Results
Blind rating of 120 questions (60 Tutor, 60 ChatGPT): Tutor depth 4.02 vs 2.72, relevance 3.62 vs 3.35, math error 1.7% vs 0.0% (ChatGPT's math was barely tested). Limitations: one rater, 20 videos. Details in REFLECTION.md and results.txt.
