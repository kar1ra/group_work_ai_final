import os
import json
from functools import lru_cache
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai
from youtube_transcript_api import YouTubeTranscriptApi
import uuid
import sympy as sp

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
MODEL = "gemini-3.5-flash-lite"

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # потом ограничить адресом фронтенда
    allow_methods=["*"],
    allow_headers=["*"],
)


class VideoRequest(BaseModel):
    video_id: str
    language: str = "ru"

@lru_cache(maxsize=64)
def get_transcript(video_id: str) -> str:
    api = YouTubeTranscriptApi()
    transcript_list = api.list(video_id)
    try:
        transcript = transcript_list.find_transcript(["en", "ru"])
    except Exception:
        transcript = next(iter(transcript_list))
    fetched = transcript.fetch()
    return " ".join(s.text for s in fetched)


def ask_llm(prompt: str) -> str:
    response = client.models.generate_content(model=MODEL, contents=prompt)
    return response.text


def clean_json(text: str):
    text = text.strip()
    if text.startswith("```"):
        text = text.split("\n", 1)[1].rsplit("```", 1)[0]
    return json.loads(text)


@app.post("/context")
def context_agent(req: VideoRequest):
    try:
        text = get_transcript(req.video_id)
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Транскрипт недоступен: {e}")
    prompt = f"""Проанализируй транскрипт. Верни ТОЛЬКО JSON без пояснений:
{{"key_concepts": ["..."], "hard_moments": ["..."]}}
Язык ответа: {req.language}.

Транскрипт:
{text[:15000]}"""
    return clean_json(ask_llm(prompt))


@app.post("/questions")
def tutor_agent(req: VideoRequest):
    try:
        text = get_transcript(req.video_id)
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Транскрипт недоступен: {e}")
    prompt = f"""Ты репетитор по математике и IT. По транскрипту составь 3 вопроса.
Правила:
- Не спрашивай «что упоминается в тексте», вопросы должны проверять понимание, а не память.
- Вопрос 1 (базовый): объяснить понятие своими словами.
- Вопрос 2 (на применение): конкретная задача с числами, которая решается однозначно.
- Вопрос 3 (на неочевидный момент): почему что-то работает именно так или где типичная ошибка.
- Формулируй математически точно.
Верни ТОЛЬКО JSON:
{{"questions": [{{"level": "...", "text": "..."}}]}}
Язык ответа: {req.language}.

Транскрипт:
{text[:15000]}"""
    return clean_json(ask_llm(prompt))


TASKS = {}  # task_id -> правильный ответ (только в памяти, для MVP)


class CheckRequest(BaseModel):
    task_id: str
    answer: str


@app.post("/task")
def assessment_task(req: VideoRequest):
    try:
        text = get_transcript(req.video_id)
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Транскрипт недоступен: {e}")
    prompt = f"""Составь ОДНУ расчётную задачу по теме транскрипта с единственным числовым ответом.
Верни ТОЛЬКО JSON:
{{"problem": "условие задачи", "answer_expr": "выражение из чисел и операций для вычисления ответа"}}
Правила для answer_expr: только числа, + - * / ** и скобки, без слов, без переменных
(пример: "1*0.2+2*0.5+3*0.3"). Не вычисляй ответ сам.
Язык условия: {req.language}.

Транскрипт:
{text[:15000]}"""
    data = clean_json(ask_llm(prompt))
    try:
        correct = sp.nsimplify(sp.sympify(data["answer_expr"]))
    except Exception:
        raise HTTPException(status_code=500, detail="Не удалось вычислить эталонный ответ")
    task_id = str(uuid.uuid4())
    TASKS[task_id] = correct
    return {"task_id": task_id, "problem": data["problem"]}


@app.post("/check")
def check_answer(req: CheckRequest):
    correct = TASKS.get(req.task_id)
    if correct is None:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    try:
        user = sp.sympify(req.answer.replace(",", "."))
        ok = abs(float(correct - user)) < 1e-6
    except Exception:
        return {"correct": False, "error": "Не удалось разобрать ответ"}
    return {"correct": ok, "right_answer": str(correct), "xp": 10 if ok else 0}