import { useEffect, useState } from "react";
import { AlertTriangle, Check, KeyRound } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { MathContent } from "@/components/MathContent";
import { useApp } from "@/components/providers";
import { ErrorMessage, LoadingState } from "@/components/shared";
import { ApiError, getContext, getSummary, type ContextResponse } from "@/lib/api";
import { readLocal, writeLocal } from "@/lib/storage";

export function SummaryPanel({ videoId }: { videoId: string }) {
  const { t, contentLanguage, demoMode } = useApp();
  const [context, setContext] = useState<ContextResponse | null>(null);
  const [summary, setSummary] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { setNotes(readLocal(`brainpath-notes-${videoId}`)); }, [videoId]);
  useEffect(() => {
    let active = true;
    setLoading(true); setError("");
    Promise.all([getContext(videoId, contentLanguage, demoMode), getSummary(videoId, contentLanguage, demoMode)])
      .then(([contextValue, summaryValue]) => { if (active) { setContext(contextValue); setSummary(summaryValue); } })
      .catch((cause) => { if (active) setError(cause instanceof ApiError && cause.code === "no_transcript" ? t("noTranscript") : cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [videoId, contentLanguage, demoMode, t]);

  if (loading) return <LoadingState label={t("loadingNotes")} />;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;
  return (
    <div className="space-y-7">
      <section><h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold"><KeyRound className="size-4 text-primary" />{t("keyConcepts")}</h3><div className="flex flex-wrap gap-2">{context?.key_concepts.map((concept) => <span key={concept} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-secondary-foreground">{concept}</span>)}</div></section>
      <section className="rounded-2xl bg-warning-soft p-4"><h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-warning"><AlertTriangle className="size-4" />{t("trickyMoments")}</h3><ul className="space-y-2">{context?.hard_moments.map((moment) => <li key={moment} className="text-sm leading-6 text-foreground/85">{moment}</li>)}</ul></section>
      <MathContent className="text-foreground/85">{summary}</MathContent>
      <section><div className="mb-2 flex items-center justify-between"><label htmlFor="my-notes" className="text-sm font-extrabold">{t("myNotes")}</label><span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground"><Check className="size-3" />{t("savedLocally")}</span></div><Textarea id="my-notes" value={notes} onChange={(event) => { setNotes(event.target.value); writeLocal(`brainpath-notes-${videoId}`, event.target.value); }} placeholder={t("notesPlaceholder")} className="min-h-32 rounded-xl bg-background/60" /></section>
    </div>
  );
}
