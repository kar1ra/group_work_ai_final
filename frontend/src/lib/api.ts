import { MOCK_CHIPS, MOCK_CONTEXT, MOCK_QUESTIONS, MOCK_SUMMARY, MOCK_TASK, type VideoResult } from "./mock-data";
import type { ContentLanguage } from "./translations";
import { searchCatalog, catalogToVideo } from "./catalog";

export const API_URL = "http://127.0.0.1:8000";
const DEMO_TASK_ID = "9d676d84-9879-4837-a4f3-313d74ce11ad";

export interface ContextResponse { key_concepts: string[]; hard_moments: string[] }
export interface ReflectionQuestion { level: string; text: string }
export interface TaskResponse { task_id: string; problem: string }
export interface CheckResponse { correct: boolean; right_answer?: string; xp?: number; error?: string }
export interface Chip { button: string; answer: string }
export interface HistoryMessage { role: "user" | "assistant"; content: string }

export class ApiError extends Error {
  constructor(public code: "no_transcript" | "network" | "expired" | "unparsable" | "unknown") { super(code); }
}

const wait = (ms = 650) => new Promise((resolve) => setTimeout(resolve, ms));

async function post<T>(path: string, body: unknown, notFound: ApiError["code"] = "unknown"): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError("network");
  }
  if (!response.ok) {
    if (response.status === 404) throw new ApiError(notFound);
    throw new ApiError("unknown");
  }
  return response.json() as Promise<T>;
}

export async function searchVideos(topic: string, language: ContentLanguage, _demo?: boolean): Promise<VideoResult[]> {
  return searchCatalog(topic, language).videos.map(catalogToVideo);
}

export async function getContext(videoId: string, language: ContentLanguage, demo: boolean): Promise<ContextResponse> {
  if (demo) { await wait(); return MOCK_CONTEXT[language]; }
  return post<ContextResponse>("/context", { video_id: videoId, language }, "no_transcript");
}

export async function getQuestions(videoId: string, language: ContentLanguage, demo: boolean): Promise<ReflectionQuestion[]> {
  if (demo) { await wait(750); return MOCK_QUESTIONS[language]; }
  const result = await post<{ questions: ReflectionQuestion[] }>("/questions", { video_id: videoId, language }, "no_transcript");
  return result.questions;
}

export async function getSummary(videoId: string, language: ContentLanguage, demo: boolean): Promise<string> {
  if (demo) { await wait(800); return MOCK_SUMMARY[language]; }
  const result = await post<{ summary: string }>("/summary", { video_id: videoId, language });
  return result.summary;
}

export async function getChips(videoId: string, language: ContentLanguage, demo: boolean): Promise<Chip[]> {
  if (demo) { await wait(500); return MOCK_CHIPS[language]; }
  const result = await post<{ chips: Chip[] }>("/chips", { video_id: videoId, language });
  return result.chips;
}

export async function getTask(videoId: string, language: ContentLanguage, demo: boolean): Promise<TaskResponse> {
  if (demo) { await wait(750); return { task_id: DEMO_TASK_ID, problem: MOCK_TASK[language] }; }
  return post<TaskResponse>("/task", { video_id: videoId, language }, "no_transcript");
}

export async function checkAnswer(taskId: string, answer: string, demo: boolean): Promise<CheckResponse> {
  if (demo) {
    await wait(700);
    if (taskId !== DEMO_TASK_ID) throw new ApiError("expired");
    const normalized = answer.trim().replace(/\s/g, "");
    if (["3.5", "3,5", "7/2"].includes(normalized)) return { correct: true, right_answer: "7/2", xp: 10 };
    if (!normalized) return { correct: false, error: "Answer could not be parsed" };
    return { correct: false, right_answer: "7/2", xp: 0 };
  }
  try {
    return await post<CheckResponse>("/check", { task_id: taskId, answer }, "expired");
  } catch (error) {
    throw error;
  }
}

export async function askTutor(videoId: string | null, language: ContentLanguage, question: string, history: HistoryMessage[], demo: boolean): Promise<string> {
  if (demo) {
    await wait(900);
    return language === "ru"
      ? `Давайте разберём это по шагам.\n\n**Ключевая идея:** начните с определения и отметьте данные величины. Например, математическое ожидание вычисляется как $E(X)=\\sum x_i p_i$.\n\n1. Запишите все возможные значения.\n2. Укажите вероятность каждого значения.\n3. Перемножьте их и сложите результаты.\n\nДля честной кости получится $E(X)=\\frac{1+2+3+4+5+6}{6}=3{,}5$.`
      : `Let's work through this one step at a time.\n\n**Key idea:** start with the definition and list the given values. For example, expected value is $E(X)=\\sum x_i p_i$.\n\n1. List every possible value.\n2. Assign its probability.\n3. Multiply each pair and add the results.\n\nFor a fair die, this gives $E(X)=\\frac{1+2+3+4+5+6}{6}=3.5$.`;
  }
  const result = await post<{ answer: string }>("/ask", { video_id: videoId, language, question, history });
  return result.answer;
}
