import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, LoaderCircle, MessageCircleQuestion, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MathContent } from "@/components/MathContent";
import { useApp } from "@/components/providers";
import { ErrorMessage } from "@/components/shared";
import { ApiError, askTutor, getChips, type Chip, type HistoryMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

export function QuestionChips({ videoId }: { videoId: string }) {
  const { t, contentLanguage, demoMode } = useApp();
  const [chips, setChips] = useState<Chip[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [history, setHistory] = useState<HistoryMessage[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true); setSelected(null); setAnswer(""); setHistory([]); setError("");
    getChips(videoId, contentLanguage, demoMode).then((items) => { if (active) setChips(items); })
      .catch((cause) => { if (active) setError(cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [videoId, contentLanguage, demoMode, t]);

  async function askOwn(event: FormEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    const asked = question.trim(); setAsking(true); setError(""); setAnswer("");
    try {
      const response = await askTutor(videoId, contentLanguage, asked, history, demoMode);
      setHistory((current) => [...current, { role: "user", content: asked }, { role: "assistant", content: response }]);
      setAnswer(response); setQuestion(""); setSelected(null);
    } catch (cause) { setError(cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); }
    finally { setAsking(false); }
  }

  return <section className="mt-5 rounded-2xl border bg-card p-5 shadow-soft"><div className="mb-1 flex items-center gap-2"><MessageCircleQuestion className="size-5 text-primary" /><h2 className="font-extrabold">{t("questionChips")}</h2></div><p className="text-xs text-muted-foreground">{t("chipsHint")}</p>{loading ? <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />{t("loading")}</div> : <div className="mt-4 flex flex-wrap gap-2">{chips.map((chip, index) => <button key={chip.button} onClick={() => { setSelected(selected === index ? null : index); setAnswer(""); }} className={cn("focus-ring rounded-full border px-3.5 py-2 text-left text-xs font-bold transition-colors", selected === index ? "border-primary bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent")}>{chip.button}</button>)}</div>}{selected !== null && chips[selected] && <div className="mt-4 rounded-2xl bg-secondary/65 p-4"><div className="mb-2 flex items-center justify-between"><p className="text-xs font-extrabold">{chips[selected].button}</p><ChevronDown className="size-4 rotate-180" /></div><MathContent>{chips[selected].answer}</MathContent></div>}{answer && <div className="mt-4 rounded-2xl bg-secondary/65 p-4"><MathContent>{answer}</MathContent></div>}<form onSubmit={askOwn} className="mt-4 flex gap-2"><Input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t("askOwn")} className="h-11 rounded-xl bg-background/70" /><Button type="submit" disabled={asking || !question.trim()} className="h-11 rounded-xl px-4 font-bold">{asking ? <LoaderCircle className="animate-spin" /> : <Send />}<span className="hidden sm:inline">{asking ? t("thinking") : t("ask")}</span></Button></form>{error && <div className="mt-3"><ErrorMessage>{error}</ErrorMessage></div>}</section>;
}
