import { useState, type FormEvent } from "react";
import { CheckCircle2, Plus, RefreshCw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MathContent } from "@/components/MathContent";
import { useApp, useProgress } from "@/components/providers";
import { ErrorMessage } from "@/components/shared";
import { ApiError, checkAnswer, getTask, type CheckResponse, type TaskResponse } from "@/lib/api";
import type { VideoResult } from "@/lib/mock-data";

export function PracticePanel({ video }: { video: VideoResult }) {
  const { t, contentLanguage, demoMode } = useApp();
  const { recordAttempt } = useProgress();
  const [task, setTask] = useState<TaskResponse | null>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<CheckResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  async function newTask() {
    setLoading(true); setError(""); setTask(null); setResult(null); setAnswer("");
    try { setTask(await getTask(video.video_id, contentLanguage, demoMode)); }
    catch (cause) { setError(cause instanceof ApiError && cause.code === "no_transcript" ? t("noTranscript") : cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); }
    finally { setLoading(false); }
  }
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!task || !answer.trim()) return;
    setChecking(true); setError(""); setResult(null);
    try {
      const check = await checkAnswer(task.task_id, answer, demoMode);
      if (check.error) { setError(t("answerUnreadable")); return; }
      setResult(check);
      recordAttempt({ xp: check.xp ?? 0, correct: check.correct, solved: check.correct, topic: "practice", video: { videoId: video.video_id, title: video.title, topic: "practice" } });
    } catch (cause) { setError(cause instanceof ApiError && cause.code === "expired" ? t("taskExpired") : cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); }
    finally { setChecking(false); }
  }

  if (!task) return <div className="py-6 text-center"><span className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-secondary text-primary"><Plus className="size-7" /></span><p className="mx-auto mb-6 max-w-xs text-sm leading-6 text-muted-foreground">{error || t("practiceHint")}</p><Button onClick={newTask} disabled={loading} className="h-11 rounded-xl px-6 font-bold">{loading ? t("loadingTask") : t("getTask")}</Button></div>;
  return <div className="space-y-5"><MathContent className="rounded-2xl bg-muted/60 p-4 font-semibold leading-7">{task.problem}</MathContent><form onSubmit={submit}><label htmlFor="practice-answer" className="mb-2 block text-sm font-extrabold">{t("yourAnswer")}</label><div className="flex gap-2"><Input id="practice-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder={t("answerPlaceholder")} disabled={checking || result?.correct} className="h-11 rounded-xl bg-background/70" /><Button type="submit" disabled={checking || !answer.trim() || result?.correct} className="h-11 rounded-xl font-bold">{checking ? t("checking") : t("check")}</Button></div></form>{error && <ErrorMessage>{error}</ErrorMessage>}{result && <div className={`rounded-2xl p-4 ${result.correct ? "bg-success-soft text-success" : "bg-destructive-soft text-destructive"}`} role="status"><p className="flex items-center gap-2 font-extrabold">{result.correct ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}{result.correct ? t("correct") : t("wrong")}</p>{result.correct ? <p className="mt-1 text-sm font-bold">+{result.xp ?? 0} XP</p> : result.right_answer && <div className="mt-2 text-sm"><span className="font-semibold">{t("rightAnswer")}: </span><MathContent className="inline-flex">{result.right_answer}</MathContent></div>}</div>}<Button onClick={newTask} disabled={loading} variant="outline" className="h-11 rounded-xl bg-card font-bold"><RefreshCw />{loading ? t("loadingTask") : t("newTask")}</Button></div>;
}
