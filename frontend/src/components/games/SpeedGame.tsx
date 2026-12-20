import { useEffect, useRef, useState, type FormEvent } from "react";
import { Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MathContent } from "@/components/MathContent";
import { useApp, useProgress } from "@/components/providers";
import { ResultPanel, StartPanel } from "./QuizGame";

export interface SpeedQuestion { text: string; answer: number }
export function generateSpeedQuestion(random: () => number = Math.random): SpeedQuestion {
  const type = Math.floor(random() * 3);
  if (type === 0) { const a = Math.floor(random() * 40) + 5, b = Math.floor(random() * 30) + 2; return { text: `$${a}+${b}$`, answer: a + b }; }
  if (type === 1) { const a = Math.floor(random() * 25) + 10, b = Math.floor(random() * 9) + 1; return { text: `$${a}-${b}$`, answer: a - b }; }
  const x = Math.floor(random() * 9) + 1, a = Math.floor(random() * 5) + 2, b = Math.floor(random() * 8) + 1;
  return { text: `$${a}x+${b}=${a * x + b}$`, answer: x };
}

export function SpeedGame() {
  const { t } = useApp(); const { recordAttempt } = useProgress();
  const [running, setRunning] = useState(false); const [time, setTime] = useState(60); const [question, setQuestion] = useState<SpeedQuestion | null>(null);
  const [answer, setAnswer] = useState(""); const [correct, setCorrect] = useState(0); const [finished, setFinished] = useState(false); const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setTime((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [running]);
  useEffect(() => { if (running && time === 0) { setRunning(false); setFinished(true); } }, [time, running]);
  function start() { setTime(60); setCorrect(0); setFinished(false); setQuestion(generateSpeedQuestion()); setAnswer(""); setRunning(true); window.setTimeout(() => inputRef.current?.focus(), 0); }
  function submit(event: FormEvent) {
    event.preventDefault(); if (!question || !answer.trim() || !running) return;
    const isCorrect = Number(answer) === question.answer;
    if (isCorrect) setCorrect((value) => value + 1);
    recordAttempt({ xp: isCorrect ? 2 : 0, correct: isCorrect, topic: "algebra" });
    setQuestion(generateSpeedQuestion()); setAnswer(""); inputRef.current?.focus();
  }
  if (!running && !finished) return <StartPanel text={t("speedText")} button={t("startSpeed")} onStart={start} />;
  if (finished) return <ResultPanel title={t("speedComplete")} score={`${correct * 2} XP`} text={`${correct} ${t("correctCount")}`} onRestart={start} />;
  return <div className="py-3"><div className="mb-7 flex items-center justify-between"><span className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-extrabold"><Timer className="size-4" />{time}s</span><span className="text-sm font-extrabold">{t("score")}: {correct * 2} XP</span></div><p className="text-center text-xs font-bold uppercase tracking-wide text-muted-foreground">{t("timeLeft")}</p><MathContent className="my-7 text-center text-4xl font-extrabold">{question?.text ?? ""}</MathContent><form onSubmit={submit} className="mx-auto flex max-w-md gap-2"><Input ref={inputRef} type="number" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder={t("yourAnswer")} className="h-12 rounded-xl bg-background text-center text-lg font-bold" /><Button type="submit" disabled={!answer.trim()} className="h-12 rounded-xl px-5 font-bold">{t("submitAnswer")}</Button></form></div>;
}
