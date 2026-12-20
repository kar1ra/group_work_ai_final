import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { MathContent } from "@/components/MathContent";
import { useApp } from "@/components/providers";
import { ErrorMessage, LoadingState } from "@/components/shared";
import { ApiError, getQuestions, type ReflectionQuestion } from "@/lib/api";
import { readLocal, writeLocal } from "@/lib/storage";
import type { TranslationKey } from "@/lib/translations";

export function ReflectionPanel({ videoId }: { videoId: string }) {
  const { t, contentLanguage, demoMode } = useApp();
  const [questions, setQuestions] = useState<ReflectionQuestion[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    getQuestions(videoId, contentLanguage, demoMode).then((items) => {
      if (!active) return;
      setQuestions(items);
      setAnswers(items.map((_, index) => readLocal(`brainpath-reflection-${videoId}-${index}`)));
    }).catch((cause) => { if (active) setError(cause instanceof ApiError && cause.code === "no_transcript" ? t("noTranscript") : cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [videoId, contentLanguage, demoMode, t]);

  function levelKey(level: string): TranslationKey {
    const value = level.toLowerCase();
    if (value.includes("примен") || value.includes("applied")) return "applied";
    if (value.includes("неочевид") || value.includes("non")) return "nonObvious";
    return "basic";
  }
  if (loading) return <LoadingState label={t("loadingQuestions")} />;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  return <div className="space-y-5"><p className="text-sm leading-6 text-muted-foreground">{t("reflectionHint")}</p>{questions.map((question, index) => <article key={`${question.level}-${index}`} className="rounded-2xl border bg-background/55 p-4"><span className="mb-3 inline-flex rounded-full bg-secondary px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-secondary-foreground">{t(levelKey(question.level))}</span><MathContent className="font-semibold leading-6">{question.text}</MathContent><Textarea value={answers[index] ?? ""} onChange={(event) => { const value = event.target.value; setAnswers((current) => current.map((answer, answerIndex) => answerIndex === index ? value : answer)); writeLocal(`brainpath-reflection-${videoId}-${index}`, value); }} placeholder={t("reflectionPlaceholder")} className="mt-4 min-h-24 rounded-xl bg-card" /></article>)}</div>;
}
