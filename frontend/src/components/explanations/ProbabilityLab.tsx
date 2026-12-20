import { useState } from "react";
import { Dices, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers";
import { cn } from "@/lib/utils";

type Mode = "dice" | "coin";
export function ProbabilityLab() {
  const { t } = useApp();
  const [mode, setMode] = useState<Mode>("dice");
  const [counts, setCounts] = useState<number[]>(Array(6).fill(0));
  const total = counts.reduce((sum, count) => sum + count, 0);
  const labels = mode === "dice" ? ["1", "2", "3", "4", "5", "6"] : [t("heads"), t("tails")];
  const expected = 100 / counts.length;
  function switchMode(value: Mode) { setMode(value); setCounts(Array(value === "dice" ? 6 : 2).fill(0)); }
  function run() {
    const next = [...counts];
    for (let i = 0; i < 100; i += 1) { const result = Math.floor(Math.random() * next.length); next[result] = (next[result] ?? 0) + 1; }
    setCounts(next);
  }
  return <section className="surface-card p-6 lg:p-8"><div className="mb-6"><h2 className="text-2xl font-extrabold tracking-tight">{t("probabilityTitle")}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{t("probabilityText")}</p></div><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex gap-2">{(["dice", "coin"] as Mode[]).map((item) => <button key={item} onClick={() => switchMode(item)} className={cn("focus-ring rounded-xl px-4 py-2 text-sm font-bold", mode === item ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>{t(item)}</button>)}</div><div className="flex gap-2"><Button onClick={run} className="h-11 rounded-xl font-bold"><Dices />{mode === "dice" ? t("roll100") : t("flip100")}</Button><Button variant="outline" size="icon" onClick={() => setCounts(Array(counts.length).fill(0))} className="size-11 rounded-xl bg-card" aria-label={t("resetProgress")}><RotateCcw /></Button></div></div><div className="mt-8 grid gap-8 md:grid-cols-[1fr_220px]"><div className="rounded-2xl bg-background p-5"><div className="flex h-64 items-end justify-around gap-3 border-b border-muted-foreground/40">{counts.map((count, index) => { const percent = total ? count / total * 100 : 0; return <div key={labels[index]} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-extrabold">{total ? `${percent.toFixed(0)}%` : "—"}</span><div className="w-full max-w-16 rounded-t-xl bg-primary transition-all duration-500" style={{ height: `${Math.max(2, percent / 100 * 190)}px` }} /><span className="pb-2 text-center text-xs font-bold">{labels[index]}</span></div>; })}</div></div><div className="flex flex-col justify-center gap-4"><div className="rounded-2xl bg-secondary p-5"><p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t("rolls")}</p><p className="mt-1 text-4xl font-extrabold tracking-tight">{total}</p></div><div className="rounded-2xl border p-5"><p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t("expected")}</p><p className="mt-1 text-2xl font-extrabold">{expected.toFixed(1)}%</p></div></div></div></section>;
}
