import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bot, LoaderCircle, Send, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MathContent } from "@/components/MathContent";
import { PageHeading, ErrorMessage } from "@/components/shared";
import { useApp } from "@/components/providers";
import { ApiError, askTutor, type HistoryMessage } from "@/lib/api";
import type { TranslationKey } from "@/lib/translations";

export const Route = createFileRoute("/tutor")({
  head: () => ({ meta: [
    { title: "AI Tutor for Math & IT — BrainPath" },
    { name: "description", content: "Ask BrainPath's AI tutor about formulas, mistakes, and math or IT concepts." },
    { property: "og:title", content: "AI Tutor — BrainPath" },
    { property: "og:description", content: "A patient AI tutor for formulas, examples, and difficult concepts." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: TutorPage,
});
function TutorPage() {
  const { t, contentLanguage, demoMode } = useApp();
  const [messages, setMessages] = useState<HistoryMessage[]>([]); const [input, setInput] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [messages, loading]);
  async function sendQuestion(question: string) {
    if (!question.trim() || loading) return;
    const content = question.trim(); const userMessage: HistoryMessage = { role: "user", content };
    setMessages((current) => [...current, userMessage]); setInput(""); setLoading(true); setError("");
    try { const answer = await askTutor(null, contentLanguage, content, messages, demoMode); setMessages((current) => [...current, { role: "assistant", content: answer }]); }
    catch (cause) { setError(cause instanceof ApiError && cause.code === "network" ? t("serverUnreachable") : t("genericError")); }
    finally { setLoading(false); }
  }
  function submit(event: FormEvent) { event.preventDefault(); void sendQuestion(input); }
  const suggestions: TranslationKey[] = ["explainFormula", "checkMistake", "giveExample"];
  return <div className="page-container pb-16 pt-10 sm:pt-14"><PageHeading title={t("tutorTitle")} description={t("tutorText")} className="mb-8" /><section className="surface-card mx-auto max-w-4xl overflow-hidden"><div className="min-h-[480px] max-h-[65vh] overflow-y-auto p-5 sm:p-7"><div className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Bot className="size-5" /></span><div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary p-4"><MathContent>{t("tutorGreeting")}</MathContent></div></div>{messages.length === 0 && <div className="ml-0 mt-6 flex flex-wrap gap-2 sm:ml-12">{suggestions.map((key) => <button key={key} onClick={() => void sendQuestion(t(key))} className="focus-ring inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-xs font-bold text-primary hover:bg-secondary"><Sparkles className="size-3.5" />{t(key)}</button>)}</div>}{messages.map((message, index) => <div key={index} className={`mt-6 flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}><span className={`grid size-9 shrink-0 place-items-center rounded-xl ${message.role === "user" ? "bg-secondary text-primary" : "bg-primary text-primary-foreground"}`}>{message.role === "user" ? <User className="size-5" /> : <Bot className="size-5" />}</span><div className={`max-w-[85%] rounded-2xl p-4 ${message.role === "user" ? "rounded-tr-sm bg-primary text-primary-foreground" : "rounded-tl-sm bg-secondary"}`}><MathContent>{message.content}</MathContent></div></div>)}{loading && <div className="mt-6 flex gap-3"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Bot className="size-5" /></span><div className="flex items-center gap-2 rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm font-semibold text-muted-foreground"><LoaderCircle className="size-4 animate-spin" />{t("thinking")}</div></div>}{error && <div className="mt-5"><ErrorMessage>{error}</ErrorMessage></div>}<div ref={bottomRef} /></div><div className="border-t bg-muted/35 p-4 sm:p-5"><form onSubmit={submit} className="flex gap-2"><Input value={input} onChange={(event) => setInput(event.target.value)} placeholder={t("tutorPlaceholder")} className="h-12 rounded-xl bg-card" /><Button type="submit" disabled={loading || !input.trim()} className="h-12 rounded-xl px-5 font-bold"><Send /><span className="hidden sm:inline">{t("send")}</span></Button></form><p className="mt-3 text-center text-[11px] text-muted-foreground">{t("tutorDisclaimer")}</p></div></section></div>;
}
