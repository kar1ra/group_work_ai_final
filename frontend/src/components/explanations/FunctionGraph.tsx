import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { useApp } from "@/components/providers";
import { MathContent } from "@/components/MathContent";
import { cn } from "@/lib/utils";

type Kind = "linear" | "quadratic" | "sine";
export function FunctionGraph() {
  const { t } = useApp();
  const [kind, setKind] = useState<Kind>("quadratic");
  const [a, setA] = useState(1), [b, setB] = useState(0), [c, setC] = useState(0);
  const fn = (x: number) => kind === "linear" ? a * x + b : kind === "quadratic" ? a * x * x + b * x + c : Math.sin(a * x) + b;
  const formula = kind === "linear" ? `$y=${a}x${b >= 0 ? "+" : ""}${b}$` : kind === "quadratic" ? `$y=${a}x^2${b >= 0 ? "+" : ""}${b}x${c >= 0 ? "+" : ""}${c}$` : `$y=\\sin(${a}x)${b >= 0 ? "+" : ""}${b}$`;
  const path = useMemo(() => {
    const points: string[] = [];
    for (let i = 0; i <= 240; i += 1) {
      const x = -6 + i / 20, y = fn(x);
      const px = 40 + (x + 6) * 40, py = 160 - Math.max(-5, Math.min(5, y)) * 28;
      points.push(`${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return points.join(" ");
  }, [kind, a, b, c]);
  const controls = kind === "linear" ? [{ label: "a", value: a, set: setA, min: -3, max: 3, step: .25 }, { label: "b", value: b, set: setB, min: -5, max: 5, step: .5 }] : kind === "quadratic" ? [{ label: "a", value: a, set: setA, min: -2, max: 2, step: .25 }, { label: "b", value: b, set: setB, min: -4, max: 4, step: .5 }, { label: "c", value: c, set: setC, min: -4, max: 4, step: .5 }] : [{ label: "a", value: a, set: setA, min: .25, max: 4, step: .25 }, { label: "b", value: b, set: setB, min: -3, max: 3, step: .5 }];
  return <section className="surface-card p-6 lg:p-8"><div className="mb-6"><h2 className="text-2xl font-extrabold tracking-tight">{t("functionTitle")}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{t("functionText")}</p></div><div className="mb-5 flex flex-wrap gap-2">{(["linear", "quadratic", "sine"] as Kind[]).map((item) => <button key={item} onClick={() => { setKind(item); setA(1); setB(0); setC(0); }} className={cn("focus-ring rounded-xl px-4 py-2 text-sm font-bold", kind === item ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>{t(item)}</button>)}</div><div className="grid items-center gap-8 md:grid-cols-[1.3fr_0.7fr]"><div className="rounded-2xl bg-background p-2"><MathContent className="mb-2 px-3 pt-2 text-base font-bold">{formula}</MathContent><svg viewBox="0 0 520 320" className="w-full" role="img" aria-label={formula}>{Array.from({ length: 13 }, (_, i) => <line key={`v${i}`} x1={40 + i * 40} y1="20" x2={40 + i * 40} y2="300" className="stroke-border" />)}{Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1="40" y1={20 + i * 28} x2="520" y2={20 + i * 28} className="stroke-border" />)}<line x1="40" y1="160" x2="520" y2="160" className="stroke-muted-foreground" /><line x1="280" y1="20" x2="280" y2="300" className="stroke-muted-foreground" /><path d={path} fill="none" className="stroke-primary" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="space-y-6">{controls.map((control) => <div key={control.label}><div className="mb-3 flex justify-between text-sm font-extrabold"><span>{control.label}</span><span>{control.value}</span></div><Slider min={control.min} max={control.max} step={control.step} value={[control.value]} onValueChange={(value) => control.set(value[0] ?? 0)} /></div>)}</div></div></section>;
}
