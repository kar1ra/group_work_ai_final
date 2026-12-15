## Project
AI tutor that turns YouTube lectures (math/IT) into active learning.
Backend: FastAPI (Python). Frontend: Next.js + Tailwind. LLM: Gemini API.

## Rules for the AI assistant
1. Never put API keys in code. Read them from .env via python-dotenv.
   .env is in .gitignore.
2. The model name lives only in the constant MODEL in main.py.
3. Math answers must be computed with SymPy, never trusted from the LLM.
4. LLM responses that must be JSON are parsed with clean_json; handle failures.
5. Do not invent library APIs. If unsure, say so and point to the docs.
6. Explain changes briefly and say how to test them.
7. Keep functions small: one agent = one function/endpoint.
8. UI follows the BrainPath style (dark blue-grey buttons, light blue background,
   white rounded cards, EN/RU/KZ switcher).

## API contract
- POST /search    {topic, language}      -> videos
- POST /context   {video_id, language}   -> key_concepts, hard_moments
- POST /questions {video_id, language}   -> questions[{level, text}]
- POST /task      {video_id, language}   -> task_id, problem
- POST /check     {task_id, answer}      -> correct, right_answer, xp
