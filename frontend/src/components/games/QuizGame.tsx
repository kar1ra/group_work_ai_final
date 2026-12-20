import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MathContent } from "@/components/MathContent";
import { useApp, useProgress } from "@/components/providers";
import { QUIZ_QUESTIONS, TOPIC_LABELS, type QuizQuestion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function QuizGame() {
  const { t, language } = useApp(); const { recordAttempt } = useProgress();
  const [round, setRound] = useState<QuizQuestion[]>([]); const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null); const [score, setScore] = useState(0); const [finished, setFinished] = useState(false);
  function start() { setRound([...QUIZ_QUESTIONS].sort(() => Math.random() - .5).slice(0, 5)); setIndex(0); setSelected(null); setScore(0); setFinished(false); }
  if (!round.length) return <StartPanel text={t("quizText")} button={t("startQuiz")} onStart={start} />;
  const question = round[index];
  if (finished || !question) return <ResultPanel title={t("quizComplete")} score={`${score} XP`} text={`${t("finalScore")}: ${score / 5}/5`} onRestart={start} />;
  function choose(option: number) {
    if (selected !== null || !question) return;
    const correct = option === question.correct;
    setSelected(option); if (correct) setScore((value) => value + 5);
    recordAttempt({ xp: correct ? 5 : 0, correct, topic: question.topic });
  }
  function next() { if (index === 4) setFinished(true); else { setIndex((value) => value + 1); setSelected(null); } }
  return <div><div className="mb-5 flex items-center justify-between gap-4 text-sm font-bold"><span>{t("question")} {index + 1} {t("of")} 5</span><span className="rounded-full bg-secondary px-3 py-1.5">{t("score")}: {score} XP</span></div><div className="mb-5 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(index + 1) * 20}%` }} /></div><span className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">{TOPIC_LABELS[question.topic]?.[language]}</span><MathContent className="my-5 text-xl font-bold">{question.question[language]}</MathContent><div className="grid gap-3 sm:grid-cols-2">{question.options[language].map((option, optionIndex) => <button key={option} onClick={() => choose(optionIndex)} disabled={selected !== null} className={cn("focus-ring flex min-h-14 items-center gap-3 rounded-xl border bg-background/60 p-4 text-left text-sm font-bold transition-colors", selected === null && "hover:border-primary hover:bg-secondary", selected !== null && optionIndex === question.correct && "border-success bg-success-soft text-success", selected === optionIndex && optionIndex !== question.correct && "border-destructive bg-destructive-soft text-destructive")}><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-xs">{String.fromCharCode(65 + optionIndex)}</span><MathContent>{option}</MathContent></button>)}</div>{selected !== null && <div className="mt-5 flex items-center justify-between gap-4"><p className={cn("flex items-center gap-2 text-sm font-extrabold", selected === question.correct ? "text-success" : "text-destructive")}>{selected === question.correct ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}{selected === question.correct ? `${t("correctAnswer")} +5 XP` : t("wrongAnswer")}</p><Button onClick={next} className="h-11 rounded-xl font-bold">{index === 4 ? t("finish") : t("next")}</Button></div>}</div>;
}

export function StartPanel({ text, button, onStart }: { text: string; button: string; onStart: () => void }) {
  return <div className="py-10 text-center"><p className="mx-auto max-w-md text-sm leading-6 text-muted-foreground">{text}</p><Button onClick={onStart} className="mt-6 h-12 rounded-xl px-7 font-bold">{button}</Button></div>;
}
export function ResultPanel({ title, score, text, onRestart }: { title: string; score: string; text: string; onRestart: () => void }) {
  const { t } = useApp();
  return <div className="py-8 text-center"><h3 className="text-2xl font-extrabold">{title}</h3><p className="mt-5 text-5xl font-extrabold tracking-tight text-primary">{score}</p><p className="mt-3 text-sm text-muted-foreground">{text}</p><Button onClick={onRestart} className="mt-7 h-11 rounded-xl font-bold"><RotateCcw />{t("playAgain")}</Button></div>;
}
