## Project
BrainPath AI tutor that turns YouTube lectures (math/IT) into active learning.
- **Backend:** FastAPI (Python) running locally on `http://127.0.0.1:8000`
- **Frontend:** React/TypeScript (built and hosted on Lovable, source mirrored in `frontend/`)
- **LLM:** Gemini API (`google-genai`)

## Rules for the AI assistant
1. Never put API keys in code. Read them from `.env` via `python-dotenv`. `.env` is in `.gitignore`.
2. The model name lives only in the constant `MODEL` in `main.py`.
3. Math answers must be computed with SymPy, never trusted from the LLM.
4. LLM responses that must be JSON are parsed with `clean_json`; handle failures gracefully.
5. In `/ask` tutor responses, do NOT use `\begin{array}`, `\left(`, `\right)`, or block `$$...$$` for matrices — format matrices as plain lines (e.g., `[2, 1 | 5]`) and use simple inline `$...$` formulas so KaTeX does not break.
6. Do not invent library APIs. If unsure, say so and point to the docs.
7. Explain changes briefly and say how to test them.
8. Keep functions small: one agent = one function/endpoint.
9. UI follows the BrainPath style (dark blue-grey buttons, light blue background, white rounded cards, EN/RU/KZ switcher).

## API contract
- POST `/search`    `{topic, language}`                    -> `videos`
- POST `/context`   `{video_id, language}`                 -> `key_concepts, hard_moments`
- POST `/questions` `{video_id, language}`                 -> `questions[{level, text}]`
- POST `/summary`   `{video_id, language}`                 -> `summary`
- POST `/chips`     `{video_id, language}`                 -> `chips[{button, answer}]`
- POST `/task`      `{video_id, language}`                 -> `task_id, problem`
- POST `/check`     `{task_id, answer}`                    -> `correct, right_answer, xp`
- POST `/ask`       `{video_id, language, question, history}` -> `answer`
