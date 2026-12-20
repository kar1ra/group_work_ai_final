import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { Award, BarChart3, CheckCircle2, Flame, RotateCcw, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingState, PageHeading } from "@/components/shared";
import { useApp, useProgress } from "@/components/providers";
import { accuracyFor, currentStreak, lastSevenDays, totalXp } from "@/lib/progress";
import { TOPIC_LABELS } from "@/lib/mock-data";

export const Route = createFileRoute("/progress")({
  head: () => ({ meta: [
    { title: "My Learning Progress — BrainPath" },
    { name: "description", content: "Track XP, study streaks, accuracy, topic mastery, and weak spots in BrainPath." },
    { property: "og:title", content: "My Learning Progress — BrainPath" },
    { property: "og:description", content: "See your learning consistency and topic accuracy at a glance." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ProgressPage,
});
function ProgressPage() {
  const { t } = useApp();
  return <div className="page-container pb-16 pt-10 sm:pt-14"><PageHeading title={t("progressTitle")} description={t("progressText")} className="mb-9" /><ClientOnly fallback={<LoadingState label={t("loading")} />}><ProgressDashboard /></ClientOnly></div>;
}
function ProgressDashboard() {
  const { t, language } = useApp(); const { progress, resetProgress } = useProgress();
  const xp = totalXp(progress), streak = currentStreak(progress.activities), solved = progress.activities.reduce((sum, item) => sum + item.solved, 0), accuracy = accuracyFor(progress.activities), days = lastSevenDays(progress.activities);
  const topics = Array.from(new Set([...progress.studied.map((item) => item.topic), ...progress.activities.map((item) => item.topic)]));
  const topicStats = topics.map((topic) => { const activities = progress.activities.filter((item) => item.topic === topic); return { topic, accuracy: accuracyFor(activities), attempts: activities.reduce((sum, item) => sum + item.attempts, 0) }; });
  const weak = topicStats.filter((item) => item.attempts > 0 && item.accuracy < 60);
  const maxXp = Math.max(...days.map((day) => day.xp), 1);
  const metrics = [{ label: t("totalXp"), value: xp, icon: Award }, { label: t("dayStreak"), value: streak, icon: Flame }, { label: t("tasksSolved"), value: solved, icon: CheckCircle2 }, { label: t("accuracy"), value: `${accuracy}%`, icon: Target }];
  return <div className="space-y-6"><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{metrics.map((metric) => <div key={metric.label} className="surface-card p-5 sm:p-6"><span className="mb-5 grid size-11 place-items-center rounded-xl bg-secondary text-primary"><metric.icon className="size-5" /></span><p className="text-3xl font-extrabold tracking-tight sm:text-4xl">{metric.value}</p><p className="mt-1 text-xs font-bold text-muted-foreground">{metric.label}</p></div>)}</div><div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"><section className="surface-card p-6"><h2 className="flex items-center gap-2 text-lg font-extrabold"><TrendingUp className="size-5 text-primary" />{t("studiedTopics")}</h2><div className="mt-6 space-y-5">{progress.studied.length === 0 && topicStats.length === 0 ? <p className="py-6 text-center text-sm text-muted-foreground">{t("noStudied")}</p> : progress.studied.map((video) => { const stat = topicStats.find((item) => item.topic === video.topic); return <div key={video.videoId}><div className="mb-2 flex items-start justify-between gap-4"><div><p className="text-sm font-bold">{video.title}</p><p className="mt-1 text-xs text-muted-foreground">{TOPIC_LABELS[video.topic]?.[language] ?? video.topic}</p></div><span className="text-xs font-extrabold">{stat?.accuracy ?? 0}%</span></div><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${stat?.accuracy ?? 0}%` }} /></div></div>; })}{progress.studied.length === 0 && topicStats.map((stat) => <div key={stat.topic}><div className="mb-2 flex justify-between text-sm font-bold"><span>{TOPIC_LABELS[stat.topic]?.[language] ?? stat.topic}</span><span>{stat.accuracy}%</span></div><div className="h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${stat.accuracy}%` }} /></div></div>)}</div></section><section className="surface-card p-6"><h2 className="flex items-center gap-2 text-lg font-extrabold"><Target className="size-5 text-primary" />{t("weakSpots")}</h2>{weak.length ? <div className="mt-5 space-y-3">{weak.map((item) => <div key={item.topic} className="flex items-center justify-between rounded-xl bg-warning-soft p-4"><span className="text-sm font-bold">{TOPIC_LABELS[item.topic]?.[language] ?? item.topic}</span><span className="text-sm font-extrabold text-warning">{item.accuracy}%</span></div>)}</div> : <p className="mt-5 text-sm leading-6 text-muted-foreground">{t("noWeakSpots")}</p>}</section></div><section className="surface-card p-6"><h2 className="flex items-center gap-2 text-lg font-extrabold"><BarChart3 className="size-5 text-primary" />{t("xpLast7")}</h2>{xp === 0 ? <p className="mt-5 text-sm text-muted-foreground">{t("noXp")}</p> : <div className="mt-7 flex h-52 items-end gap-3 sm:gap-6">{days.map((day) => <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-extrabold">{day.xp || ""}</span><div className="w-full max-w-14 rounded-t-xl bg-primary/80" style={{ height: `${Math.max(day.xp ? 8 : 2, day.xp / maxXp * 140)}px` }} /><span className="text-[10px] font-bold uppercase text-muted-foreground">{new Intl.DateTimeFormat(language === "kz" ? "kk-KZ" : language === "ru" ? "ru-RU" : "en-US", { weekday: "short" }).format(new Date(`${day.date}T12:00:00`))}</span></div>)}</div>}</section><div className="flex justify-end"><Button variant="outline" onClick={() => { if (window.confirm(t("resetConfirm"))) resetProgress(); }} className="h-11 rounded-xl bg-card font-bold text-destructive"><RotateCcw />{t("resetProgress")}</Button></div></div>;
}
