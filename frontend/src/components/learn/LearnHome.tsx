import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Clock3, MessageCircleQuestion, Play, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp, useAuth } from "@/components/providers";
import { ErrorMessage, Logo } from "@/components/shared";
import { searchCatalog, catalogToVideo, SUBJECT_KEYS, type CatalogSearch, type Subject } from "@/lib/catalog";
import { SubjectCards } from "./SubjectCards";
import { GUEST_CAN_OPEN_VIDEO } from "@/lib/auth";
import { extractVideoId } from "@/lib/video";
import type { ContentLanguage } from "@/lib/translations";
import type { VideoResult } from "@/lib/mock-data";

export function LearnHome({ onOpen }: { onOpen: (video: VideoResult) => void }) {
  const { t, contentLanguage } = useApp();
  const { user, loading: authLoading } = useAuth();
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState<ContentLanguage>(contentLanguage);
  const [result, setResult] = useState<CatalogSearch | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { setLanguage(contentLanguage); }, [contentLanguage]);

  function runSearch(query: string) {
    const value = query.trim();
    setTopic(query);
    if (!value || value.length > 300) { setError(t("invalidVideo")); return; }
    setError("");
    const directId = extractVideoId(value);
    if (directId) {
      onOpen({ video_id: directId, title: t("customVideo"), channel: t("customChannel"), duration_min: 0, subject: "other" });
      return;
    }
    setResult(searchCatalog(value, language));
  }
  function submit(event: FormEvent) { event.preventDefault(); runSearch(topic); }
  const videos = (result?.kind === "none" ? result.related : result?.videos ?? []).map(catalogToVideo);
  const guestLocked = !user && !GUEST_CAN_OPEN_VIDEO;

  return (
    <div className="page-container pb-16 pt-10 sm:pt-16">
      <section className="relative py-4 sm:py-8 lg:py-12">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-primary shadow-soft">
              <Sparkles className="size-4" />{t("heroEyebrow")}
            </div>
            <h1 className="max-w-2xl text-balance text-4xl font-extrabold leading-[1.12] sm:text-5xl lg:text-6xl">
              {t("heroTitleA")}<br /><span className="text-primary-container">{t("heroTitleB")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">{t("heroText")}</p>

            <form onSubmit={submit} className="mt-8">
              <div className="flex flex-col gap-3 md:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">{t("topic")}</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                  <Input value={topic} onChange={(event) => setTopic(event.target.value)} maxLength={300} placeholder={t("topicPlaceholder")} className="h-13 rounded-xl border-0 bg-card pl-12 pr-4 text-sm shadow-none focus-visible:ring-2" />
                </label>
                <select aria-label={t("contentLanguage")} value={language} onChange={(event) => setLanguage(event.target.value as ContentLanguage)} className="focus-ring h-13 rounded-xl border bg-card px-4 text-sm font-bold text-foreground">
                  <option value="en">EN</option><option value="ru">RU</option>
                </select>
                <Button type="submit" disabled={false} className="h-13 rounded-xl px-6 font-bold shadow-soft">
                  {t("findVideos")}<ArrowRight />
                </Button>
              </div>
            </form>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-muted-foreground">
              <span>{t("searchHint")}</span>
              <Link to="/explanations" className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline">{t("explanations")}<ArrowRight className="size-3.5" /></Link>
            </div>
            {error && <div className="mt-4"><ErrorMessage>{error}</ErrorMessage></div>}
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative rounded-2xl bg-card p-6 shadow-lift sm:p-8">
              <div className="mb-8 flex items-center justify-between">
                <Logo compact />
                <span className="rounded-full bg-success-soft px-3 py-1.5 text-xs font-extrabold text-success">AI + YouTube</span>
              </div>
              <div className="space-y-3">
                {[
                  { icon: Play, title: "YouTube", text: t("lesson") },
                  { icon: MessageCircleQuestion, title: t("questionChips"), text: t("tutor") },
                  { icon: BookOpenCheck, title: t("practice"), text: "+10 XP" },
                ].map((item, index) => <div key={item.title} className="flex items-center gap-4 border-b border-border/60 py-4 last:border-0"><span className="grid size-11 place-items-center rounded-lg bg-secondary text-primary"><item.icon className="size-5" /></span><div className="flex-1"><p className="text-sm font-bold">{item.title}</p><p className="mt-1 text-xs text-muted-foreground">{item.text}</p></div><span className="text-xs font-bold text-muted-foreground">0{index + 1}</span></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {result && (
        <section className="mt-12" aria-live="polite" aria-labelledby="catalog-results-title">
          <h2 id="catalog-results-title" className="mb-5 text-2xl font-extrabold tracking-tight">{t(result.kind === "strong" ? "results" : result.kind === "partial" ? "closestTopics" : "topicUnavailable")}</h2>
          {result.kind === "none" && <div className="mb-5 rounded-lg border bg-secondary/40 p-5"><p className="font-semibold text-muted-foreground">{t("mayHelpNow")}</p></div>}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <article key={video.video_id} className="group surface-card overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img src={`https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground"><Clock3 className="size-3.5" />{video.duration_min} {t("minutes")}</span>
                </div>
                <div className="p-5"><div className="mb-3 flex flex-wrap gap-2"><span className="rounded-md bg-secondary px-2 py-1 text-[11px] font-bold uppercase text-secondary-foreground">{video.lang}</span><span className="rounded-md bg-muted px-2 py-1 text-[11px] font-bold text-muted-foreground">{t(video.level === "advanced" ? "catalogAdvanced" : video.level === "medium" ? "catalogMedium" : "basic")}</span></div><h3 className="min-h-12 text-base font-extrabold leading-6">{video.title}</h3><p className="mt-2 text-sm text-muted-foreground">{t(SUBJECT_KEYS[video.subject as Subject])}</p><Button onClick={() => onOpen(video)} disabled={authLoading} className="mt-5 h-11 w-full rounded-lg font-bold">{t(guestLocked ? "signInToOpen" : "open")}<ArrowRight /></Button></div>
              </article>
            ))}
          </div>
        </section>
      )}
      <SubjectCards onSearch={runSearch} />
    </div>
  );
}
