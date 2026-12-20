import { useState } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MathContent } from "@/components/MathContent";
import { useApp, useProgress } from "@/components/providers";
import { MISTAKE_PROBLEMS, TOPIC_LABELS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function MistakeGame() {
  const { t, language } = useApp(); const { recordAttempt } = useProgress();
  const [index, setIndex] = useState(0); const [selected, setSelected] = useState<number | null>(null); const [earned, setEarned] = useState(0);
  const problem = MISTAKE_PROBLEMS[index] ?? MISTAKE_PROBLEMS[0]!;
  function choose(line: number) { if (selected !== null) return; const correct = line === problem.wrongLine; setSelected(line); if (correct) setEarned((value) => value + 10); recordAttempt({ xp: correct ? 10 : 0, correct, topic: problem.topic }); }
  function next() { setIndex((value) => (value + 1) % MISTAKE_PROBLEMS.length); setSelected(null); }
  return <div><div className="mb-5 flex items-center justify-between gap-4"><div><span className="text-xs font-extrabold uppercase tracking-wide text-muted-foreground">{TOPIC_LABELS[problem.topic]?.[language]}</span><MathContent className="mt-2 text-lg font-bold">{problem.title[language]}</MathContent></div><span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold">{earned} XP</span></div><p className="mb-4 text-sm text-muted-foreground">{t("whichLine")}</p><div className="space-y-2">{problem.lines[language].map((line, lineIndex) => <button key={`${index}-${lineIndex}`} onClick={() => choose(lineIndex)} disabled={selected !== null} className={cn("focus-ring flex w-full items-center gap-4 rounded-xl border bg-background/60 p-4 text-left transition-colors", selected === null && "hover:border-primary hover:bg-secondary", selected !== null && lineIndex === problem.wrongLine && "border-success bg-success-soft", selected === lineIndex && lineIndex !== problem.wrongLine && "border-destructive bg-destructive-soft")}><span className="w-14 shrink-0 text-xs font-bold text-muted-foreground">{t("step")} {lineIndex + 1}</span><MathContent className="flex-1 font-semibold">{line}</MathContent>{selected !== null && lineIndex === problem.wrongLine && <CheckCircle2 className="size-5 shrink-0 text-success" />}{selected === lineIndex && lineIndex !== problem.wrongLine && <XCircle className="size-5 shrink-0 text-destructive" />}</button>)}</div>{selected !== null && <div className="mt-5 flex items-center justify-between gap-4"><p className={cn("text-sm font-extrabold", selected === problem.wrongLine ? "text-success" : "text-destructive")}>{selected === problem.wrongLine ? `${t("correctAnswer")} +10 XP` : t("wrongAnswer")}</p><Button onClick={next} className="h-11 rounded-xl font-bold">{t("nextProblem")}<ArrowRight /></Button></div>}</div>;
}
